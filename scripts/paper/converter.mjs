// Converte a árvore capturada (capturar.mjs) em JSX para o Paper, usando os tokens do arquivo.
// Detalhes do método (quebras de linha fixas, parágrafos por linha, molduras): docs/identidade-visual.md.
import { existsSync, readFileSync } from 'node:fs';
import { ARQUIVO_ARVORE } from './configuracao.mjs';

export function carregarTelas() {
  if (!existsSync(ARQUIVO_ARVORE)) {
    throw new Error('Rode primeiro: node scripts/paper/paper.mjs capturar');
  }
  return JSON.parse(readFileSync(ARQUIVO_ARVORE, 'utf8'));
}

const PALETA = {
  'verde-limao': [185, 237, 87],
  'verde-claro': [23, 69, 45],
  'verde-escuro': [9, 22, 15],
  branco: [251, 252, 247],
  'cinza-100': [240, 241, 233],
  'cinza-300': [195, 207, 197],
  'cinza-600': [98, 103, 94],
};
export const avisos = new Set();

function parseCor(s) {
  let m = s.match(/^rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)$/);
  if (m) return [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]];
  m = s.match(/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)$/);
  if (m) return [m[1] * 255, m[2] * 255, m[3] * 255, m[4] === undefined ? 1 : +m[4]];
  return null;
}
export function cor(s) {
  const c = parseCor(s.trim());
  if (!c) return s;
  const [r, g, b, a] = c;
  if (a === 0) return 'transparent';
  let nome = null;
  for (const [n, [pr, pg, pb]] of Object.entries(PALETA)) {
    if (Math.abs(pr - r) < 2.5 && Math.abs(pg - g) < 2.5 && Math.abs(pb - b) < 2.5) nome = n;
  }
  if (!nome) {
    // Branco puro e preto puro aparecem em brilhos e sombras do CSS.
    const pct = Math.round(a * 100);
    if (r > 250 && g > 250 && b > 250) return `color-mix(in srgb, #ffffff ${pct}%, transparent)`;
    if (r < 3 && g < 3 && b < 3) return `color-mix(in srgb, #000000 ${pct}%, transparent)`;
    avisos.add(`cor fora da paleta: ${s}`);
    return s;
  }
  const pct = Math.round(a * 100);
  if (pct >= 100) return `var(--color-${nome})`;
  if (nome === 'verde-escuro' && pct === 94) return 'var(--transparencia-verde-escuro-94)';
  if (nome === 'branco' && pct === 15) return 'var(--transparencia-branco-15)';
  if (nome === 'verde-escuro' && pct === 15) return 'var(--transparencia-verde-escuro-15)';
  return `color-mix(in srgb, var(--color-${nome}) ${pct}%, transparent)`;
}
const RE_COR = /(rgba?\([^)]*\)|color\(srgb [^)]*\))/g;
const cores = (s) => s.replace(RE_COR, (m) => cor(m));

function raio(v) {
  const n = parseFloat(v);
  if (n > 900) return 'var(--radius-pilula)';
  const mapa = {
    6: 'suave',
    17.6: 'folha-botao',
    20: 'cabecalho',
    32: 'folha-card',
    48: 'folha-grande',
  };
  const k = Object.keys(mapa).find((x) => Math.abs(x - n) < 0.05);
  if (k) return `var(--radius-${mapa[k]})`;
  return v.includes('%') ? v : `${Math.round(n * 10) / 10}px`;
}
function fonte(f) {
  if (/Roboto Condensed/i.test(f.split(',')[0])) return 'var(--font-titulo)';
  if (/Roboto/i.test(f)) return 'var(--font-texto)';
  return f;
}
const arred = (n) => Math.round(n * 100) / 100;

function estiloCaixa(e = {}) {
  const o = {};
  for (const [k, v] of Object.entries(e)) {
    if (k.endsWith('Radius')) o[k] = raio(v);
    else if (
      ['backgroundColor', 'boxShadow', 'backgroundImage'].includes(k) ||
      k.startsWith('border')
    )
      o[k] = cores(v);
    else if (k === 'opacity') o[k] = +v;
    else o[k] = v;
  }
  if (o.backgroundImage) {
    for (const k of ['backgroundSize', 'backgroundPosition', 'backgroundRepeat']) {
      if (['auto', '0% 0%', 'repeat'].includes(o[k])) delete o[k];
    }
  }
  return o;
}
function estiloTexto(e = {}, base = {}) {
  const o = {};
  const fs = parseFloat(e.fontSize || base.fontSize);
  if (e.color) o.color = cor(e.color);
  if (e.fontFamily) o.fontFamily = fonte(e.fontFamily);
  if (e.fontSize) o.fontSize = arred(parseFloat(e.fontSize));
  if (e.fontWeight) o.fontWeight = +e.fontWeight;
  if (e.fontStyle && e.fontStyle !== 'normal') o.fontStyle = e.fontStyle;
  if (e.lineHeight)
    o.lineHeight = e.lineHeight === 'normal' ? 'normal' : `${arred(parseFloat(e.lineHeight))}px`;
  if (e.letterSpacing && e.letterSpacing !== 'normal' && parseFloat(e.letterSpacing) !== 0)
    o.letterSpacing = `${Math.round((parseFloat(e.letterSpacing) / fs) * 1000) / 1000}em`;
  if (e.textTransform && e.textTransform !== 'none') o.textTransform = e.textTransform;
  if (e.textAlign && !['start', 'left'].includes(e.textAlign)) o.textAlign = e.textAlign;
  if (e.textDecorationLine && e.textDecorationLine !== 'none')
    o.textDecorationLine = e.textDecorationLine;
  // O Paper não aceita token no contorno de texto: usa o valor literal da paleta.
  if (e.contorno)
    o.WebkitTextStroke = cores(e.contorno).replace(
      /var\(--color-([a-z0-9-]+)\)/g,
      (_, n) => '#' + PALETA[n].map((v) => v.toString(16).padStart(2, '0')).join(''),
    );
  return o;
}
const js = (o) => JSON.stringify(o);
const attr = (s) => JSON.stringify(s);

function posicao(n, modo) {
  if (modo === 'fluxo')
    return { position: 'relative', width: arred(n.w), height: arred(n.h), flexShrink: 0 };
  return {
    position: 'absolute',
    left: arred(n.x),
    top: arred(n.y),
    width: arred(n.w),
    height: arred(n.h),
  };
}

function textoJsx(n, modo) {
  const base = estiloTexto(n.estilo);
  const pos = posicao(n, modo);
  delete pos.height;
  pos.width = arred(n.w + 2);
  const estilo = { ...pos, ...base };
  // As quebras de linha vêm do navegador (<br />), então o texto não quebra sozinho no Paper.
  estilo.whiteSpace = 'nowrap';
  const partes = n.runs.map((r) => {
    if (r.texto === '\n') return '<br />';
    const dif = estiloTexto(r.estilo);
    for (const k of Object.keys(dif)) if (dif[k] === base[k]) delete dif[k];
    const t = `{${JSON.stringify(r.texto)}}`;
    return Object.keys(dif).length ? `<span style={${js(dif)}}>${t}</span>` : t;
  });
  const nomeAttr = /^([a-z0-9]+|texto|valor)$/.test(n.nome) ? '' : ` layer-name=${attr(n.nome)}`;
  // O Paper arredonda a altura da linha para pixel inteiro. Com altura fracionada e várias
  // linhas, cada linha vira uma camada na posição exata, dentro de um grupo.
  const lhNum = parseFloat(base.lineHeight);
  const nLinhas = partes.filter((x) => x === '<br />').length + 1;
  if (nLinhas > 1 && !isNaN(lhNum) && Math.abs(lhNum - Math.round(lhNum)) > 0.01) {
    const linhas = [[]];
    partes.forEach((x) => (x === '<br />' ? linhas.push([]) : linhas[linhas.length - 1].push(x)));
    const { position, left, top, width, ...resto } = estilo;
    const grupo = { position, left, top, width, height: arred(nLinhas * lhNum) };
    const ps = linhas.map(
      (l, i) =>
        `<p style={${js({ position: 'absolute', left: 0, top: arred(i * lhNum), width, ...resto })}}>${l.join('') || '{" "}'}</p>`,
    );
    const nomeGrupo = n.runs
      .map((r) => r.texto)
      .join(' ')
      .replace(/\s+/g, ' ')
      .slice(0, 40);
    return `<div layer-name=${attr(`Parágrafo · ${nomeGrupo}`)} style={${js(grupo)}}>${ps.join('')}</div>`;
  }
  return `<p${nomeAttr} style={${js(estilo)}}>${partes.join('')}</p>`;
}

const SVG_ATTR = {
  'stroke-width': 'strokeWidth',
  'stroke-linecap': 'strokeLinecap',
  'stroke-linejoin': 'strokeLinejoin',
  'fill-rule': 'fillRule',
  'clip-rule': 'clipRule',
  'stroke-miterlimit': 'strokeMiterlimit',
  'stop-color': 'stopColor',
  'stop-opacity': 'stopOpacity',
  'fill-opacity': 'fillOpacity',
  'stroke-opacity': 'strokeOpacity',
  'stroke-dasharray': 'strokeDasharray',
  'xmlns:xlink': null,
  'xlink:href': 'href',
  focusable: null,
  'aria-hidden': null,
  role: null,
};
function svgJsx(n, modo) {
  let m = n.markup;
  m = m.replace(/\s([a-z:-]+)="([^"]*)"/g, (_, k, v) => {
    if (k in SVG_ATTR) {
      if (SVG_ATTR[k] === null) return '';
      k = SVG_ATTR[k];
    }
    if (k === 'fill' || k === 'stroke' || k === 'stopColor') v = cores(v);
    return ` ${k}=${attr(v)}`;
  });
  const pos = posicao(n, modo);
  return m.replace(
    /^<svg/,
    `<svg layer-name=${attr(n.nome === 'svg' ? 'Ícone' : n.nome)} style={${js(pos)}}`,
  );
}

function imgJsx(n, modo, opcoes) {
  const e = estiloCaixa(n.estilo);
  const src = opcoes.semImagensLocais ? null : n.arquivo ? `paper-asset://${n.arquivo}` : n.src;
  if (!src) avisos.add(`imagem sem arquivo local: ${n.src}`);
  const nome = n.alt ? `Foto · ${n.alt.slice(0, 40)}` : 'Foto';
  const { objectFit, objectPosition, ...caixa } = e;
  // O Paper não aplica object-position: o recorte é feito com uma moldura e a imagem posicionada.
  if (n.natural && n.natural[0] && (objectFit === 'cover' || objectFit === 'contain')) {
    const [nw, nh] = n.natural;
    const esc = objectFit === 'cover' ? Math.max(n.w / nw, n.h / nh) : Math.min(n.w / nw, n.h / nh);
    const rw = nw * esc,
      rh = nh * esc;
    const [ox, oy] = (objectPosition || '50% 50%')
      .split(' ')
      .map((v, i) =>
        v.endsWith('%') ? (parseFloat(v) / 100) * (i ? n.h - rh : n.w - rw) : parseFloat(v),
      );
    const img = `<img layer-name=${attr(nome)} src=${attr(src || '')} alt=${attr(n.alt || '')} style={${js({ position: 'absolute', left: arred(ox), top: arred(oy), width: arred(rw), height: arred(rh) })}} />`;
    return `<div layer-name=${attr(`Moldura · ${nome}`)} style={${js({ ...posicao(n, modo), ...caixa, overflow: 'hidden' })}}>${img}</div>`;
  }
  return `<img layer-name=${attr(nome)} src=${attr(src || '')} alt=${attr(n.alt || '')} style={${js({ ...posicao(n, modo), ...e })}} />`;
}

const VARIANTES = {
  'var(--color-verde-limao)': 'primario',
  'var(--transparencia-branco-15)': 'secundario',
  'var(--color-verde-escuro)': 'escuro',
  'var(--color-branco)': 'claro',
};

export function noJsx(n, modo = 'abs', opcoes = {}) {
  if (n.t === 'texto') return textoJsx(n, modo);
  if (n.t === 'svg') return svgJsx(n, modo);
  if (n.t === 'img') return imgJsx(n, modo, opcoes);
  // Marca vira instância do componente
  if (opcoes.marca && n.nome === 'span · Manocchio Team Sports') {
    const svg = n.filhos.find((f) => f.t === 'svg');
    const tamanho = svg.w > 70 ? 'grande' : svg.w < 50 ? 'compacta' : 'normal';
    const pos = posicao(n, modo);
    delete pos.width;
    delete pos.height;
    return `<Marca tamanho=${attr(tamanho)} style={${js(pos)}} />`;
  }
  // Botão do padrão vira instância do componente
  const ehFolha =
    parseFloat(n.estilo?.borderTopLeftRadius) > 17 &&
    parseFloat(n.estilo?.borderTopLeftRadius) < 18 &&
    !n.estilo?.borderTopRightRadius;
  if (opcoes.botao && n.nome.startsWith('a.botao') && ehFolha) {
    const fundo = n.estilo.backgroundColor ? cor(n.estilo.backgroundColor) : null;
    const variante = VARIANTES[fundo];
    const texto = n.filhos.filter(
      (f) => f.t === 'texto' && !f.runs.every((r) => r.texto.trim() === '↗'),
    );
    if (variante && texto.length) {
      const rotulo = texto.map((f) => f.runs.map((r) => r.texto).join('')).join(' ');
      const pos = posicao(n, modo);
      const temSeta = JSON.stringify(n).includes('↗');
      return `<Botao rotulo=${attr(rotulo.trim())} variante=${attr(variante)}${temSeta ? '' : ' seta={false}'} style={${js(pos)}} />`;
    }
  }
  const filhos = (n.filhos || []).map((f) => noJsx(f, 'abs', opcoes)).join('\n');
  return `<div layer-name=${attr(n.nome)} style={${js({ ...posicao(n, modo), ...estiloCaixa(n.estilo) })}}>${filhos}</div>`;
}

export function tela(telas, nome, largura) {
  return telas.find((t) => t.nome === nome && t.largura === largura);
}

// Itens do topo da tela: fluxo (seções e rodapé) e sobrepostos (cabeçalho, WhatsApp).
export function partes(t) {
  const fluxo = [];
  const sobre = [];
  for (const c of t.raiz.filhos) {
    if (c.nome.startsWith('a.skip-link') || c.nome.startsWith('div.scroll-blur')) continue;
    if (c.nome.startsWith('header.site-header') || c.nome.includes('WhatsApp')) sobre.push(c);
    else if (c.nome.startsWith('main') && !Object.keys(c.estilo).length) fluxo.push(...c.filhos);
    else fluxo.push(c);
  }
  return { fluxo, sobre };
}
