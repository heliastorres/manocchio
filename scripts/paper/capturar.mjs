// Captura as telas do site (rodando localmente) com posições e estilos calculados pelo navegador.
// O resultado (arvore.json) alimenta o conversor que monta as telas no Paper.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';
import {
  ARQUIVO_ARVORE,
  LARGURAS,
  PASTA_SAIDA,
  RAIZ,
  TELAS,
  alturaDaJanela,
} from './configuracao.mjs';

export async function capturarTelas(base) {
  const browser = await chromium.launch({ channel: 'chrome' });
  const resultado = [];
  for (const tela of Object.values(TELAS)) {
    for (const largura of LARGURAS) {
      // Movimento reduzido: as animações ficam no estado final, como o Paper mostra.
      const ctx = await browser.newContext({
        viewport: { width: largura, height: alturaDaJanela(largura) },
        reducedMotion: 'reduce',
        deviceScaleFactor: 1,
      });
      const page = await ctx.newPage();
      await page.goto(base + tela.caminho, { waitUntil: 'networkidle' });
      await rolarAteOFim(page);
      await page.waitForLoadState('networkidle');
      const arvore = await page.evaluate(serializar);
      resultado.push({ nome: tela.nome, caminho: tela.caminho, largura, ...arvore });
      await ctx.close();
    }
  }
  await browser.close();
  resultado.forEach((r) => trocarImagens(r.raiz));
  mkdirSync(PASTA_SAIDA, { recursive: true });
  writeFileSync(ARQUIVO_ARVORE, JSON.stringify(resultado));
  return resultado;
}

// Rola até o fim para carregar as imagens preguiçosas e volta ao topo.
export async function rolarAteOFim(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 300));
    await document.fonts.ready;
  });
}

// Troca os endereços das imagens pelos arquivos originais do repositório
// (o Paper envia a cópia para o servidor dele ao criar a camada).
function caminhoLocal(url) {
  try {
    const u = new URL(url);
    let p = u.pathname;
    if (p === '/_next/image') p = u.searchParams.get('url');
    if (p.startsWith('/_next/static/media/')) {
      const arquivo = path.basename(p);
      const m = arquivo.match(/^([^.]+)\..*\.(\w+)$/) || arquivo.match(/^(.*)\.(\w+)$/);
      const original = path.join(RAIZ, 'src/assets/fotos', `${m[1]}.${m[2]}`);
      if (existsSync(original)) return original;
      return path.join(RAIZ, '.next/static/media', arquivo);
    }
    const pub = path.join(RAIZ, 'public', decodeURIComponent(p));
    if (existsSync(pub)) return pub;
  } catch {
    return null;
  }
  return null;
}
function trocarImagens(no) {
  if (no.t === 'img') no.arquivo = caminhoLocal(no.src);
  if (no.estilo?.backgroundImage?.includes('url(')) {
    no.estilo.backgroundImage = no.estilo.backgroundImage.replace(
      /url\("?([^")]+)"?\)/g,
      (_, u) => {
        const local = caminhoLocal(u);
        return local ? `url("paper-asset://${local}")` : 'none';
      },
    );
  }
  no.filhos?.forEach(trocarImagens);
}

// ---- Roda dentro do navegador (page.evaluate): lê posições e estilos calculados. ----
function serializar() {
  let contagem = 0;
  const INLINE = new Set(['inline']);
  const SEM_FILHOS = new Set([
    'IMG',
    'SVG',
    'INPUT',
    'TEXTAREA',
    'SELECT',
    'VIDEO',
    'PICTURE',
    'IFRAME',
    'svg',
  ]);

  const pick = (cs, props) => {
    const o = {};
    for (const p of props) o[p] = cs[p];
    return o;
  };
  const visivel = (el, cs) =>
    cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity) > 0.01;

  const estiloCaixa = (cs) => {
    const e = {};
    if (cs.backgroundColor !== 'rgba(0, 0, 0, 0)') e.backgroundColor = cs.backgroundColor;
    if (cs.backgroundImage !== 'none') {
      e.backgroundImage = cs.backgroundImage;
      e.backgroundSize = cs.backgroundSize;
      e.backgroundPosition = cs.backgroundPosition;
      e.backgroundRepeat = cs.backgroundRepeat;
    }
    for (const lado of ['Top', 'Right', 'Bottom', 'Left']) {
      const w = parseFloat(cs[`border${lado}Width`]);
      if (w > 0 && cs[`border${lado}Style`] !== 'none')
        e[`border${lado}`] = `${w}px ${cs[`border${lado}Style`]} ${cs[`border${lado}Color`]}`;
    }
    const raios = ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'].map(
      (c) => cs[`border${c}Radius`],
    );
    if (raios.some((r) => r !== '0px')) {
      raios.forEach((r, i) => {
        if (r !== '0px')
          e[`border${['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'][i]}Radius`] = r;
      });
    }
    if (cs.boxShadow !== 'none') e.boxShadow = cs.boxShadow;
    if (parseFloat(cs.opacity) < 1) e.opacity = cs.opacity;
    if (cs.backdropFilter && cs.backdropFilter !== 'none') e.backdropFilter = cs.backdropFilter;
    if (cs.mixBlendMode !== 'normal') e.mixBlendMode = cs.mixBlendMode;
    if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible') e.overflow = 'hidden';
    if (cs.clipPath !== 'none') e.clipPath = cs.clipPath;
    return e;
  };
  const estiloTexto = (cs) => {
    const o = pick(cs, [
      'color',
      'fontFamily',
      'fontSize',
      'fontWeight',
      'fontStyle',
      'lineHeight',
      'letterSpacing',
      'textTransform',
      'textAlign',
      'textDecorationLine',
    ]);
    if (parseFloat(cs.webkitTextStrokeWidth) > 0)
      o.contorno = `${cs.webkitTextStrokeWidth} ${cs.webkitTextStrokeColor}`;
    return o;
  };

  const ehFolhaDeTexto = (el) => {
    let temTexto = false;
    for (const n of el.childNodes) {
      if (n.nodeType === 3) {
        if (n.textContent.trim()) temTexto = true;
      } else if (n.nodeType === 1) {
        const cs = getComputedStyle(n);
        if (cs.display === 'none') continue;
        if (n.tagName === 'BR') continue;
        if (
          !INLINE.has(cs.display) ||
          SEM_FILHOS.has(n.tagName) ||
          n.querySelector('img,svg,input')
        )
          return false;
        if (!ehFolhaDeTexto(n) && n.textContent.trim()) {
          // inline com filhos inline também conta
          for (const d of n.querySelectorAll('*'))
            if (!INLINE.has(getComputedStyle(d).display) && d.tagName !== 'BR') return false;
        }
        if (n.textContent.trim()) temTexto = true;
      }
    }
    return temTexto;
  };

  // Divide um nó de texto nas linhas que o navegador desenhou (estado em "linha").
  const dividirEmLinhas = (n, base, out, linha) => {
    const t = n.textContent;
    const range = document.createRange();
    let atual = '';
    for (let i = 0; i < t.length; i++) {
      const c = t[i];
      if (!/\s/.test(c)) {
        range.setStart(n, i);
        range.setEnd(n, i + 1);
        const rects = range.getClientRects();
        if (rects.length) {
          const topo = rects[0].top;
          if (linha.topo !== null && topo > linha.topo + linha.altura / 2) {
            out.push({ texto: atual, estilo: base });
            out.push({ texto: '\n', estilo: base, br: true });
            atual = '';
          }
          if (linha.topo === null || topo > linha.topo + linha.altura / 2) linha.topo = topo;
        }
      }
      atual += c;
    }
    out.push({ texto: atual, estilo: base });
  };
  const runs = (el, base, linha) => {
    if (!linha) {
      const lh =
        parseFloat(getComputedStyle(el).lineHeight) ||
        parseFloat(getComputedStyle(el).fontSize) * 1.2;
      linha = { topo: null, altura: lh };
    }
    const out = [];
    for (const n of el.childNodes) {
      if (n.nodeType === 3) dividirEmLinhas(n, base, out, linha);
      else if (n.nodeType === 1) {
        const cs = getComputedStyle(n);
        if (cs.display === 'none') continue;
        if (n.tagName === 'BR') {
          out.push({ texto: '\n', estilo: base, br: true });
          linha.topo = null;
        } else out.push(...runs(n, estiloTexto(cs), linha));
      }
    }
    return out;
  };
  // Topo da caixa da linha (o range mede só a área das letras).
  const topoDaLinha = (range, cs) => {
    const rects = range.getClientRects();
    const r0 = rects[0] || range.getBoundingClientRect();
    const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2;
    return r0.top - (lh - r0.height) / 2;
  };
  // Texto gerado pelo CSS (ex.: contador "01" antes de cada passo).
  const textoDoPseudo = (el, tipo) => {
    const ps = getComputedStyle(el, tipo);
    if (!ps || ps.display === 'none') return null;
    const c = ps.content;
    const m = c.match(/^"(.+)"$/);
    if (m) return m[1];
    if (/^counter\(/.test(c) || c.includes('counter(')) {
      const irmaos = [...el.parentElement.children].filter((x) => x.tagName === el.tagName);
      const n = irmaos.indexOf(el) + 1;
      return c.includes('decimal-leading-zero') ? String(n).padStart(2, '0') : String(n);
    }
    return null;
  };
  const pseudoComTexto = (el, tipo) => !!textoDoPseudo(el, tipo);
  // Pseudo-elemento que ocupa espaço no fluxo (ex.: filete antes do rótulo).
  const pseudoNoFluxo = (el, tipo) => {
    const ps = getComputedStyle(el, tipo);
    if (!ps || ps.content === 'none' || ps.content === 'normal' || ps.display === 'none')
      return false;
    if (ps.position === 'absolute' || ps.position === 'fixed') return false;
    const temVisual =
      ps.backgroundColor !== 'rgba(0, 0, 0, 0)' ||
      ps.backgroundImage !== 'none' ||
      parseFloat(ps.borderTopWidth) > 0;
    return temVisual && parseFloat(ps.width) > 0 && parseFloat(ps.height) > 0;
  };
  const normalizar = (lista) => {
    const txt = lista.map((r) => (r.br ? r : { ...r, texto: r.texto.replace(/\s+/g, ' ') }));
    // Espaços colados a uma quebra de linha somem.
    for (let i = 0; i < txt.length; i++) {
      if (!txt[i].br) continue;
      if (i > 0 && !txt[i - 1].br)
        txt[i - 1] = { ...txt[i - 1], texto: txt[i - 1].texto.replace(/ +$/, '') };
      if (i + 1 < txt.length && !txt[i + 1].br)
        txt[i + 1] = { ...txt[i + 1], texto: txt[i + 1].texto.replace(/^ +/, '') };
    }
    if (txt.length) {
      txt[0].texto = txt[0].texto.replace(/^ +/, '');
      txt[txt.length - 1].texto = txt[txt.length - 1].texto.replace(/ +$/, '');
    }
    return txt.filter((r) => r.br || r.texto.length);
  };

  const nomeDe = (el) => {
    const rotulo = el.getAttribute('aria-label');
    if (rotulo) return `${el.tagName.toLowerCase()} · ${rotulo}`.slice(0, 60);
    if (el.id) return `${el.tagName.toLowerCase()}#${el.id}`;
    const cls =
      typeof el.className === 'string'
        ? el.className
            .split(/\s+/)
            .find(
              (c) =>
                c &&
                !c.includes(':') &&
                !c.includes('[') &&
                !/^(flex|grid|items|justify|gap|p[xytrbl]?|m[xytrbl]?|w|h|min|max|text|bg|font|rounded|relative|absolute|block|hidden|z|inset|top|left|right|bottom|overflow|border|col|row|order|self|leading|tracking|uppercase|transition|duration|ease|anel|sr)-?/.test(
                  c,
                ),
            )
        : '';
    return cls ? `${el.tagName.toLowerCase()}.${cls}` : el.tagName.toLowerCase();
  };

  const LARG = document.documentElement.clientWidth;

  function caixa(el, px, py, decoHerdada = 'none') {
    const cs = getComputedStyle(el);
    // Sublinhado do link passa para os filhos (menos inline-block e posicionados).
    const atomico =
      ['inline-block', 'inline-table', 'inline-grid'].includes(cs.display) ||
      cs.position === 'absolute' ||
      cs.position === 'fixed';
    const deco =
      cs.textDecorationLine !== 'none' ? cs.textDecorationLine : atomico ? 'none' : decoHerdada;
    const comDeco = (e) =>
      e.textDecorationLine === 'none' && deco !== 'none' ? { ...e, textDecorationLine: deco } : e;
    if (!visivel(el, cs)) return null;
    if (
      el.classList.contains('sr-only') ||
      (cs.position === 'absolute' && cs.clip === 'rect(0px, 0px, 0px, 0px)')
    )
      return null;
    const r = el.getBoundingClientRect();
    const sx = window.scrollX,
      sy = window.scrollY;
    const ax = r.left + sx,
      ay = r.top + sy;
    if (r.width < 0.5 && r.height < 0.5 && cs.overflow === 'visible' && !el.children.length)
      return null;
    if (r.right <= 0 || r.left >= LARG) return null;
    contagem++;
    const base = { nome: nomeDe(el), x: ax - px, y: ay - py, w: r.width, h: r.height };

    if (el.tagName === 'IMG') {
      return {
        t: 'img',
        ...base,
        src: el.currentSrc || el.src,
        alt: el.alt,
        natural: [el.naturalWidth, el.naturalHeight],
        estilo: { ...estiloCaixa(cs), objectFit: cs.objectFit, objectPosition: cs.objectPosition },
      };
    }
    if (el.tagName.toLowerCase() === 'svg') {
      const clone = el.cloneNode(true);
      const cor = cs.color;
      // Resolve fill/stroke calculados de cada forma.
      const orig = el.querySelectorAll('*');
      clone.querySelectorAll('*').forEach((n, i) => {
        const ocs = getComputedStyle(orig[i]);
        if (
          ['path', 'circle', 'rect', 'line', 'polyline', 'polygon', 'ellipse'].includes(n.tagName)
        ) {
          n.setAttribute('fill', ocs.fill);
          n.setAttribute('stroke', ocs.stroke);
          if (ocs.stroke !== 'none') n.setAttribute('stroke-width', ocs.strokeWidth);
          if (ocs.strokeLinecap !== 'butt') n.setAttribute('stroke-linecap', ocs.strokeLinecap);
          if (ocs.strokeLinejoin !== 'miter') n.setAttribute('stroke-linejoin', ocs.strokeLinejoin);
        }
        n.removeAttribute('class');
        n.removeAttribute('style');
      });
      clone.removeAttribute('class');
      clone.removeAttribute('style');
      clone.removeAttribute('aria-hidden');
      clone.setAttribute('width', r.width);
      clone.setAttribute('height', r.height);
      const svgCs = getComputedStyle(el);
      if (!clone.getAttribute('viewBox'))
        clone.setAttribute('viewBox', `0 0 ${r.width} ${r.height}`);
      return {
        t: 'svg',
        ...base,
        markup: clone.outerHTML.replace(/currentColor/g, cor),
        estilo: { opacity: svgCs.opacity },
      };
    }
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName)) {
      const texto =
        el.value ||
        el.placeholder ||
        (el.tagName === 'SELECT' ? el.options[el.selectedIndex]?.text : '') ||
        '';
      const pl = parseFloat(cs.paddingLeft),
        pt = parseFloat(cs.paddingTop);
      const filhos = texto
        ? [
            {
              t: 'texto',
              nome: 'valor',
              x: pl,
              y: pt,
              w: r.width - pl * 2,
              h: r.height - pt * 2,
              estilo: {
                ...estiloTexto(cs),
                color: el.value ? cs.color : getComputedStyle(el, '::placeholder').color,
              },
              runs: [{ texto, estilo: {} }],
            },
          ]
        : [];
      return { t: 'caixa', ...base, estilo: estiloCaixa(cs), filhos };
    }

    if (
      ehFolhaDeTexto(el) &&
      !pseudoNoFluxo(el, '::before') &&
      !pseudoNoFluxo(el, '::after') &&
      !pseudoComTexto(el, '::before') &&
      !pseudoComTexto(el, '::after')
    ) {
      const e = estiloCaixa(cs);
      const temCaixa =
        Object.keys(e).length > 0 ||
        parseFloat(cs.paddingLeft) > 0 ||
        parseFloat(cs.paddingTop) > 0;
      const t = normalizar(runs(el, {}));
      // Para texto inline (ex.: link), mede o próprio texto.
      const range = document.createRange();
      range.selectNodeContents(el);
      const tr = range.getBoundingClientRect();
      const alinhado = ['center', 'right', 'end', 'justify'].includes(cs.textAlign);
      const texto = {
        t: 'texto',
        nome: temCaixa ? 'texto' : base.nome,
        x: temCaixa || !alinhado ? tr.left - r.left : 0,
        y: topoDaLinha(range, cs) - r.top,
        w: temCaixa || !alinhado ? tr.width : r.width,
        h: tr.height,
        estilo: comDeco(estiloTexto(cs)),
        runs: t,
        nowrap:
          cs.whiteSpace === 'nowrap' || r.height < parseFloat(cs.lineHeight || cs.fontSize) * 1.6,
      };
      if (!temCaixa) return { ...texto, x: base.x + texto.x, y: base.y + texto.y, nome: base.nome };
      return { t: 'caixa', ...base, estilo: e, filhos: [texto] };
    }

    const filhos = [];
    const pseudo = (tipo) => {
      const ps = getComputedStyle(el, tipo);
      const txt = textoDoPseudo(el, tipo);
      if (txt && (ps.position === 'absolute' || ps.position === 'fixed')) {
        const lh = parseFloat(ps.lineHeight) || parseFloat(ps.fontSize) * 1.2;
        const x = isNaN(parseFloat(ps.left)) ? 0 : parseFloat(ps.left);
        const y = isNaN(parseFloat(ps.top)) ? 0 : parseFloat(ps.top);
        filhos.push({
          t: 'texto',
          nome: `${base.nome}${tipo}`,
          x,
          y,
          w: parseFloat(ps.width) || txt.length * parseFloat(ps.fontSize),
          h: lh,
          estilo: estiloTexto(ps),
          runs: [{ texto: txt, estilo: {} }],
          nowrap: true,
        });
        return;
      }
      if (!ps || ps.content === 'none' || ps.content === 'normal' || ps.display === 'none') return;
      const e = estiloCaixa(ps);
      if (!Object.keys(e).length) return;
      let w = parseFloat(ps.width),
        h = parseFloat(ps.height);
      let x = parseFloat(ps.left),
        y = parseFloat(ps.top);
      const dir = parseFloat(ps.right),
        inf = parseFloat(ps.bottom);
      if (isNaN(w)) w = r.width - (x || 0) - (dir || 0);
      if (isNaN(h)) h = r.height - (y || 0) - (inf || 0);
      if (isNaN(x)) x = isNaN(dir) ? 0 : r.width - w - dir;
      if (isNaN(y)) y = isNaN(inf) ? 0 : r.height - h - inf;
      if (ps.position !== 'absolute' && ps.position !== 'fixed') {
        if (!pseudoNoFluxo(el, tipo) || !cs.display.includes('flex')) return;
        // Item de flex no começo (::before) ou no fim (::after), centralizado na vertical.
        w = parseFloat(ps.width);
        h = parseFloat(ps.height);
        const bl = parseFloat(cs.borderLeftWidth) + parseFloat(cs.paddingLeft);
        const brr = parseFloat(cs.borderRightWidth) + parseFloat(cs.paddingRight);
        const bt = parseFloat(cs.borderTopWidth) + parseFloat(cs.paddingTop);
        const bb = parseFloat(cs.borderBottomWidth) + parseFloat(cs.paddingBottom);
        x = tipo === '::before' ? bl : r.width - brr - w;
        const alto = r.height - bt - bb;
        y =
          cs.alignItems === 'flex-start' || cs.alignItems === 'start'
            ? bt
            : cs.alignItems === 'flex-end' || cs.alignItems === 'end'
              ? bt + alto - h
              : bt + (alto - h) / 2;
      }
      if (w <= 0 || h <= 0) return;
      filhos.push({ t: 'caixa', nome: `${base.nome}${tipo}`, x, y, w, h, estilo: e, filhos: [] });
    };
    pseudo('::before');
    for (const n of el.childNodes) {
      if (n.nodeType === 3 && n.textContent.trim()) {
        const range = document.createRange();
        // Começa no primeiro caractere visível, para o espaço inicial não deslocar o texto.
        const ini = n.textContent.search(/\S/);
        range.setStart(n, ini);
        range.setEnd(n, n.textContent.length);
        const tr = range.getBoundingClientRect();
        if (tr.width > 0) {
          const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2;
          const partes = [];
          dividirEmLinhas(n, {}, partes, { topo: null, altura: lh });
          filhos.push({
            t: 'texto',
            nome: 'texto',
            x: tr.left + sx - ax,
            y: topoDaLinha(range, cs) + sy - ay,
            w: tr.width,
            h: tr.height,
            estilo: comDeco(estiloTexto(cs)),
            runs: normalizar(partes),
            nowrap: true,
          });
        }
      } else if (n.nodeType === 1) {
        const c = caixa(n, ax, ay, deco);
        if (c) filhos.push(c);
      }
    }
    pseudo('::after');
    return { t: 'caixa', ...base, estilo: estiloCaixa(cs), filhos };
  }

  const raiz = caixa(document.body, 0, 0);
  const bodyCs = getComputedStyle(document.body);
  return {
    raiz,
    altura: Math.ceil(document.documentElement.scrollHeight),
    contagem,
    fundo: bodyCs.backgroundColor,
  };
}
