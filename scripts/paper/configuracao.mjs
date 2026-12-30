// Configuração do espelho do site no Paper (arquivo "Manocchio · Identidade visual").
// Os IDs vêm do próprio Paper: confira com `node scripts/paper/paper.mjs info`.
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const PASTA_SAIDA = path.join(RAIZ, '.paper-captura');
export const ARQUIVO_ARVORE = path.join(PASTA_SAIDA, 'arvore.json');

export const ARQUIVO_PAPER = '01MB1SX4TGR4M62G0KDXQA4TP9';
export const PAGINAS = { fundamentos: 'Pa1', componentes: 'Pa2', paginas: 'Pa3' };
export const COMPONENTES = {
  Botao: 'Ca1',
  Marca: 'Ca2',
  WhatsappFlutuante: 'Ca3',
  Cabecalho: 'Ca4',
  Rodape: 'Ca5',
};

// Modelos de página espelhados em `03 · Páginas`. `ativo` é o item marcado no menu.
export const TELAS = {
  home: { nome: 'Home', caminho: '/', ativo: 'inicio' },
  corrida: { nome: 'Corrida', caminho: '/corrida', ativo: 'nenhum' },
  404: { nome: '404', caminho: '/pagina-que-nao-existe', ativo: 'nenhum' },
};
export const LARGURAS = [1440, 390];
export const alturaDaJanela = (largura) => (largura === 390 ? 844 : 900);
