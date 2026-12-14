// Execute com o servidor rodando: node scripts/verificar-paginas.mjs
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const paginas = JSON.parse(
  await readFile(new URL('../src/data/paginas.json', import.meta.url), 'utf8'),
);
const artigos = JSON.parse(
  await readFile(new URL('../src/data/artigos.json', import.meta.url), 'utf8'),
);
const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
const rotas = ['/', ...[...paginas, ...artigos].map((p) => '/' + p.slug)];
const conhecidas = new Set(rotas);
let links = 0;
for (const rota of rotas) {
  const response = await fetch(new URL(rota, base));
  assert.equal(response.status, 200, rota);
  const html = await response.text();
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `Título principal: ${rota}`);
  for (const [, href] of html.matchAll(/href="([^"<>]+)"/g)) {
    if (
      !href.startsWith('/') ||
      href.startsWith('//') ||
      href.startsWith('/_next/') ||
      /\.(ico|svg|png|jpg|webp)(\?|$)/.test(href)
    )
      continue;
    const url = new URL(href, base);
    assert.ok(conhecidas.has(url.pathname), `Link interno ausente: ${rota} → ${href}`);
    links++;
  }
}
const missing = await fetch(new URL('/pagina-inexistente-verificacao', base));
assert.equal(missing.status, 404);
console.log(`${rotas.length} páginas, ${links} links internos e resposta 404 verificados.`);
