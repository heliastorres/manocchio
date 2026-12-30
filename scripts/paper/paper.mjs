// Espelho do site no Paper: consulta, captura, montagem e comparação das telas.
// Uso: node scripts/paper/paper.mjs <comando> [opções]   (ajuda: node scripts/paper/paper.mjs ajuda)
// Precisa do Paper Desktop aberto. Captura e comparação precisam do site rodando (npm run build && npm start).
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';
import { abrirPaper } from './cliente-mcp.mjs';
import { capturarTelas, rolarAteOFim } from './capturar.mjs';
import { avisos, carregarTelas, cor, noJsx, partes, tela } from './converter.mjs';
import {
  ARQUIVO_PAPER,
  COMPONENTES,
  LARGURAS,
  PAGINAS,
  PASTA_SAIDA,
  TELAS,
  alturaDaJanela,
} from './configuracao.mjs';

const AJUDA = `Comandos:
  info                         lista as telas (artboards) de 03 · Páginas
  tokens                       mostra os tokens do Paper no formato do @theme (Tailwind)
  ver <tela> <largura>         salva um PNG da tela do Paper em .paper-captura/
  capturar                     lê as 6 telas do site e grava .paper-captura/arvore.json
  montar <tela> <largura>      monta a tela no Paper a partir da captura (troca a anterior)
  montar-todas                 monta as 6 telas
  rodape                       regera o componente Rodape a partir da captura
  comparar <tela> <largura>    compara o Paper com o site, pixel a pixel
  comparar-todas               compara as 6 telas

Telas: ${Object.keys(TELAS).join(', ')} · larguras: ${LARGURAS.join(', ')}
Opção: --base <url> (padrão http://localhost:3000)`;

const args = process.argv.slice(2);
const iBase = args.indexOf('--base');
const BASE = iBase >= 0 ? args.splice(iBase, 2)[1] : 'http://localhost:3000';
const [comando, ...resto] = args;

const nomeDaTela = (chave, largura) => `${TELAS[chave].nome} · ${largura}`;
function lerTela(chave, largura) {
  if (!TELAS[chave] || !LARGURAS.includes(+largura)) {
    throw new Error(`Tela ou largura inválida. ${AJUDA}`);
  }
  return [chave, +largura];
}

async function artboards(paper) {
  const { json } = await paper.chamar('get_basic_info', {
    fileId: ARQUIVO_PAPER,
    pageId: PAGINAS.paginas,
  });
  return json.artboards;
}

// ---------- montar ----------

const IMPORTS = Object.entries(COMPONENTES).map(([nome, id]) => [
  nome,
  `import ${nome} from 'paper:components/${id}';`,
]);
const comImports = (jsx) =>
  IMPORTS.filter(([c]) => jsx.includes(`<${c} `))
    .map(([, i]) => i)
    .join('\n') +
  '\n' +
  jsx;

const NOMES_DE_SECAO = {
  'section#inicio': 'Chamada · Chamada.tsx',
  'section#treinos': 'Treinos · Treinos.tsx',
  'section#apresentacao': 'Apresentação · Apresentacao.tsx',
  'section#resultados': 'Resultados · Resultados.tsx',
  section: 'Manifesto · Manifesto.tsx',
  'section#planos': 'Planos · Planos.tsx',
  'section#anamnese': 'Anamnese · Anamnese.tsx',
  'section#comunicacao': 'Comunicação · Comunicacao.tsx',
  'section#inscricao': 'Inscrição · Inscricao.tsx',
  'section#parceiros': 'Parceiros · Parceiros.tsx',
  'section#locais': 'Locais · Locais.tsx',
  'section.inner-hero': 'Topo · PaginaInterna.tsx',
  'div.inner-body': 'Corpo · PaginaInterna.tsx',
  'section.inner-cta': 'Chamada final · PaginaInterna.tsx',
  'section.inner-next': 'Próximas páginas · PaginaInterna.tsx',
  'main#conteudo': 'Conteúdo',
};

async function montar(paper, telas, chave, largura) {
  const t = tela(telas, TELAS[chave].nome, largura);
  const { fluxo, sobre } = partes(t);
  const variante = largura === 390 ? 'celular' : 'desktop';
  const anteriores = (await artboards(paper)).filter((a) => a.name === nomeDaTela(chave, largura));
  const { json: ab } = await paper.chamar('create_artboard', {
    fileId: ARQUIVO_PAPER,
    pageId: PAGINAS.paginas,
    name: nomeDaTela(chave, largura),
    styles: {
      width: `${largura}px`,
      height: `${t.altura}px`,
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: cor(t.fundo),
      overflow: 'hidden',
    },
  });
  // Uma chamada para a tela inteira: seções em fluxo, depois cabeçalho e WhatsApp por cima.
  const blocos = fluxo.map((item) =>
    item.nome.startsWith('footer')
      ? `<Rodape variante="${variante}" />`
      : noJsx(item, 'fluxo', { botao: true, marca: true }).replace(
          /^<div layer-name="([^"]*)"/,
          (_, nm) => `<div layer-name=${JSON.stringify(NOMES_DE_SECAO[nm] || nm)}`,
        ),
  );
  for (const item of sobre) {
    const pos = JSON.stringify({
      position: 'absolute',
      left: Math.round(item.x * 100) / 100,
      top: Math.round(item.y * 100) / 100,
    });
    blocos.push(
      item.nome.startsWith('header')
        ? `<Cabecalho variante="${variante}" ativo="${TELAS[chave].ativo}" style={${pos}} />`
        : `<WhatsappFlutuante style={${pos}} />`,
    );
  }
  await paper.chamar('write_jsx', {
    fileId: ARQUIVO_PAPER,
    targetNodeId: ab.id,
    mode: 'insert-children',
    jsx: comImports(`<>${blocos.join('\n')}</>`),
  });
  if (anteriores.length) {
    // A tela nova nasce na posição padrão do Paper: herda o lugar da antiga na sua faixa.
    const { worldX, worldY } = anteriores[0];
    if (worldX != null && worldY != null) {
      await paper.chamar('update_styles', {
        fileId: ARQUIVO_PAPER,
        updates: [{ nodeIds: [ab.id], styles: { left: `${worldX}px`, top: `${worldY}px` } }],
      });
    }
    await paper.chamar('delete_nodes', {
      fileId: ARQUIVO_PAPER,
      nodeIds: anteriores.map((a) => a.id),
    });
  }
  await paper.chamar('finish_working_on_nodes', { fileId: ARQUIVO_PAPER, nodeIds: [ab.id] });
  console.log(`${nomeDaTela(chave, largura)}: montada (substituiu ${anteriores.length})`);
}

// ---------- rodapé ----------

async function regerarRodape(paper, telas) {
  const corpo = (largura) => {
    const f = tela(telas, 'Home', largura).raiz.filhos.find((c) => c.nome.startsWith('footer'));
    return noJsx({ ...f, x: 0, y: 0 }, 'abs', { marca: true, semImagensLocais: true })
      .replace(/^<div layer-name="footer · Rodapé" style=\{(\{[^}]*\})\}>/, (_, s) => {
        const o = JSON.parse(s);
        delete o.position;
        delete o.left;
        delete o.top;
        return `<div layer-name="Rodapé" style={{position: "relative", ...${JSON.stringify(o)}, ...style}}>`;
      })
      .replace(
        /<svg layer-name="Ícone"(?= style=\{\{"position":"absolute","left":\d+,"top":[\d.]+,"width":(?:1216|358),)/g,
        '<svg layer-name="Marca grande"',
      )
      .replace('layer-name="nav · Explorar o site"', 'layer-name="Explorar o site"');
  };
  const codigo = `import Marca from 'paper:components/${COMPONENTES.Marca}';

// Espelha src/components/Rodape.tsx. Gerado por scripts/paper/paper.mjs (comando "rodape").
export default function Rodape({
  variante = 'desktop',
  style,
}: {
  /**
   * @option desktop Desktop (1440 px)
   * @option celular Celular (390 px)
   */
  variante?: 'desktop' | 'celular';
  style?: React.CSSProperties;
}) {
  if (variante === 'celular') {
    return (
${corpo(390)}
    );
  }
  return (
${corpo(1440)}
  );
}
`;
  await paper.chamar('write_jsx_component', {
    fileId: ARQUIVO_PAPER,
    componentId: COMPONENTES.Rodape,
    jsx: codigo,
  });
  console.log('Componente Rodape atualizado.');
}

// ---------- ver e comparar ----------

const FAIXA = 1800;

// Imagens do Paper em faixas (cada faixa é uma chamada do MCP), na escala 0,5.
async function faixasDoPaper(paper, artboard, largura, altura) {
  const faixas = [];
  for (let y = 0; y < altura; y += FAIXA) {
    const h = Math.min(FAIXA, altura - y);
    const { imagem } = await paper.chamar('get_screenshot', {
      fileId: ARQUIVO_PAPER,
      nodeId: artboard,
      scale: 0.5,
      region: { x: 0, y, width: largura, height: h },
    });
    faixas.push({ y, h, dados: imagem });
  }
  return faixas;
}

async function acharArtboard(paper, chave, largura) {
  const ab = (await artboards(paper)).find((a) => a.name === nomeDaTela(chave, largura));
  if (!ab) throw new Error(`Não achei a tela "${nomeDaTela(chave, largura)}" no Paper.`);
  return ab;
}

async function ver(paper, chave, largura) {
  const ab = await acharArtboard(paper, chave, largura);
  const faixas = await faixasDoPaper(paper, ab.id, largura, ab.height);
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage();
  const png = await page.evaluate(juntarFaixas, { faixas, largura, altura: ab.height });
  await browser.close();
  mkdirSync(PASTA_SAIDA, { recursive: true });
  const arq = path.join(PASTA_SAIDA, `paper-${chave}-${largura}.png`);
  writeFileSync(arq, Buffer.from(png, 'base64'));
  console.log(`Salvo em ${path.relative(process.cwd(), arq)} (escala 0,5).`);
}

async function comparar(paper, chave, largura) {
  const ab = await acharArtboard(paper, chave, largura);
  const browser = await chromium.launch({ channel: 'chrome' });
  const ctx = await browser.newContext({
    viewport: { width: largura, height: alturaDaJanela(largura) },
    reducedMotion: 'reduce',
  });
  const page = await ctx.newPage();
  await page.goto(BASE + TELAS[chave].caminho, { waitUntil: 'networkidle' });
  await rolarAteOFim(page);
  // O Paper não desenha o desfoque fixo do pé da janela.
  await page.addStyleTag({ content: '.scroll-blur{display:none!important}' });
  const altura = await page.evaluate(() => document.documentElement.scrollHeight);
  const site = (await page.screenshot({ fullPage: true, scale: 'css' })).toString('base64');
  const faixas = await faixasDoPaper(paper, ab.id, largura, altura);
  const r = await (
    await ctx.newPage()
  ).evaluate(compararImagens, { site, faixas, largura, altura });
  await browser.close();
  mkdirSync(PASTA_SAIDA, { recursive: true });
  const arq = path.join(PASTA_SAIDA, `comparacao-${chave}-${largura}.png`);
  writeFileSync(arq, Buffer.from(r.png, 'base64'));
  const ruins = r.bandas.filter((b) => b.pct > 2);
  console.log(
    `${nomeDaTela(chave, largura)}: altura do site ${altura}px, do Paper ${ab.height}px; ` +
      `${ruins.length} faixas de 50 px com mais de 2% dos pixels diferentes.`,
  );
  console.log(
    `Imagem (site | Paper | diferenças em vermelho): ${path.relative(process.cwd(), arq)}`,
  );
  console.log('O contorno das letras sempre aparece em vermelho; procure blocos e deslocamentos.');
}

// Rodam no navegador (page.evaluate).
async function juntarFaixas({ faixas, largura, altura }) {
  const W = Math.round(largura / 2);
  const c = new OffscreenCanvas(W, Math.round(altura / 2));
  const g = c.getContext('2d');
  for (const f of faixas) {
    const i = new Image();
    i.src = 'data:image/jpeg;base64,' + f.dados;
    await i.decode();
    g.drawImage(i, 0, Math.round(f.y / 2), W, Math.round(f.h / 2));
  }
  const buf = new Uint8Array(await (await c.convertToBlob({ type: 'image/png' })).arrayBuffer());
  let bin = '';
  for (let i = 0; i < buf.length; i += 0x8000)
    bin += String.fromCharCode(...buf.subarray(i, i + 0x8000));
  return btoa(bin);
}

async function compararImagens({ site, faixas, largura, altura }) {
  const carregar = async (src) => {
    const i = new Image();
    i.src = src;
    await i.decode();
    return i;
  };
  const W = Math.round(largura / 2);
  const H = Math.round(altura / 2);
  const c1 = new OffscreenCanvas(W, H);
  const g1 = c1.getContext('2d');
  g1.drawImage(await carregar('data:image/png;base64,' + site), 0, 0, W, H);
  const c2 = new OffscreenCanvas(W, H);
  const g2 = c2.getContext('2d');
  for (const f of faixas) {
    g2.drawImage(
      await carregar('data:image/jpeg;base64,' + f.dados),
      0,
      Math.round(f.y / 2),
      W,
      Math.round(f.h / 2),
    );
  }
  const a = g1.getImageData(0, 0, W, H).data;
  const b = g2.getImageData(0, 0, W, H).data;
  const out = new OffscreenCanvas(W * 3, H);
  const go = out.getContext('2d');
  go.drawImage(c1, 0, 0);
  go.drawImage(c2, W, 0);
  const d = go.createImageData(W, H);
  const BANDA = 25;
  const bandas = [];
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      const diff =
        Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]);
      const ruim = diff > 90;
      d.data[i] = ruim ? 255 : a[i] * 0.3;
      d.data[i + 1] = ruim ? 0 : a[i + 1] * 0.3;
      d.data[i + 2] = ruim ? 0 : a[i + 2] * 0.3;
      d.data[i + 3] = 255;
      const k = Math.floor(y / BANDA);
      bandas[k] = (bandas[k] || 0) + (ruim ? 1 : 0);
    }
  }
  go.putImageData(d, W * 2, 0);
  const buf = new Uint8Array(await (await out.convertToBlob({ type: 'image/png' })).arrayBuffer());
  let bin = '';
  for (let i = 0; i < buf.length; i += 0x8000)
    bin += String.fromCharCode(...buf.subarray(i, i + 0x8000));
  return {
    png: btoa(bin),
    bandas: bandas.map((v, k) => ({
      y: k * BANDA * 2,
      pct: Math.round((v / (BANDA * W)) * 1000) / 10,
    })),
  };
}

// ---------- principal ----------

const todas = Object.keys(TELAS).flatMap((chave) => LARGURAS.map((l) => [chave, l]));

if (!comando || comando === 'ajuda') {
  console.log(AJUDA);
} else if (comando === 'capturar') {
  const r = await capturarTelas(BASE);
  console.log(r.map((t) => `${t.nome} · ${t.largura}: ${t.altura}px`).join('\n'));
} else {
  const paper = await abrirPaper();
  try {
    if (comando === 'info') {
      for (const a of await artboards(paper))
        console.log(`${a.name}  (${a.width}×${a.height}, id ${a.id})`);
    } else if (comando === 'tokens') {
      const { texto } = await paper.chamar('get_tokens', {
        fileId: ARQUIVO_PAPER,
        format: 'tailwind',
      });
      console.log(texto.split('\n').slice(1).join('\n'));
    } else if (comando === 'ver') {
      await ver(paper, ...lerTela(...resto));
    } else if (comando === 'montar') {
      await montar(paper, carregarTelas(), ...lerTela(...resto));
    } else if (comando === 'montar-todas') {
      const telas = carregarTelas();
      for (const [chave, l] of todas) await montar(paper, telas, chave, l);
    } else if (comando === 'rodape') {
      await regerarRodape(paper, carregarTelas());
    } else if (comando === 'comparar') {
      await comparar(paper, ...lerTela(...resto));
    } else if (comando === 'comparar-todas') {
      for (const [chave, l] of todas) await comparar(paper, chave, l);
    } else {
      console.log(AJUDA);
      process.exitCode = 1;
    }
  } finally {
    paper.fechar();
  }
  if (avisos.size) console.warn([...avisos].join('\n'));
}
