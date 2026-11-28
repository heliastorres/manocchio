"""Confere os arquivos gerados por next build antes de publicar no GitHub Pages."""

import json
import os
import re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit


class Pagina(HTMLParser):
    def __init__(self):
        super().__init__()
        self.titulos = 0
        self.referencias = set()

    def handle_starttag(self, tag, attrs):
        if tag == "link" and dict(attrs).get("rel") in ("preconnect", "dns-prefetch"):
            return
        if tag == "h1":
            self.titulos += 1
        for nome, valor in attrs:
            if not valor:
                continue
            if nome in ("href", "src"):
                self.referencias.add(valor)
            elif nome in ("srcset", "imagesrcset"):
                # Cada candidato tem uma URL, seguida opcionalmente de largura/densidade.
                candidatos = re.finditer(r"(data:\S+|[^,\s]+)(?:\s+[^,]+)?", valor)
                self.referencias.update(candidato[1].rstrip(",") for candidato in candidatos)


def verificar():
    raiz = Path(__file__).resolve().parent.parent
    exportacao = raiz / "out"
    base = os.environ.get("NEXT_PUBLIC_BASE_PATH", "").rstrip("/")
    site = urlsplit(os.environ.get("NEXT_PUBLIC_SITE_URL", "https://pages.example"))
    origem = f"{site.scheme}://{site.netloc}"
    rotas = {"/": "index.html", "/404.html": "404.html"}
    for colecao in ("paginas", "artigos"):
        dados = json.loads((raiz / "src" / "data" / f"{colecao}.json").read_text())
        for item in dados:
            slug = item["slug"]
            rotas[f"/{slug}/"] = f"{slug}/index.html"

    erros = []
    total = 0
    destinos = set()
    for rota, arquivo in rotas.items():
        pagina_exportada = exportacao / arquivo
        if not pagina_exportada.is_file():
            erros.append(f"{rota}: arquivo ausente ({arquivo})")
            continue
        pagina = Pagina()
        pagina.feed(pagina_exportada.read_text(encoding="utf-8"))
        pagina.close()
        if pagina.titulos != 1:
            erros.append(f"{rota}: esperado um h1, encontrados {pagina.titulos}")

        for referencia in sorted(pagina.referencias):
            if referencia.startswith("#"):
                continue
            url = urlsplit(urljoin(f"{origem}{base}{rota}", referencia))
            if (url.scheme, url.netloc) != (site.scheme, site.netloc):
                continue
            caminho = unquote(url.path)
            if base and caminho != base and not caminho.startswith(f"{base}/"):
                erros.append(f"{rota}: URL fora de {base} ({referencia})")
                continue
            local = caminho[len(base):].lstrip("/")
            destinos.add(local)
            total += 1
            destino = exportacao / local
            if not destino.is_file() and not (destino / "index.html").is_file():
                erros.append(f"{rota}: destino ausente ({referencia})")

    if erros:
        raise SystemExit("\n".join(erros[:30]) + f"\nTotal de erros: {len(erros)}")
    print(f"{len(rotas) - 1} páginas, 404.html e {total} referências locais válidas "
          f"({len(destinos)} destinos).")


if __name__ == "__main__":
    verificar()
