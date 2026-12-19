import type { NextConfig } from 'next';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const exportacaoEstatica = process.env.GITHUB_PAGES_BUILD === 'true';

const config: NextConfig = {
  basePath,
  // Arquivos `*.servidor.ts` (rotas de API com banco) só entram no servidor Node.
  // Na exportação estática do GitHub Pages eles ficam de fora, porque lá não há servidor nem banco.
  pageExtensions: exportacaoEstatica
    ? ['tsx', 'ts', 'jsx', 'js']
    : ['tsx', 'ts', 'jsx', 'js', 'servidor.ts'],
  ...(exportacaoEstatica && {
    output: 'export',
    trailingSlash: true,
    images: { unoptimized: true },
  }),
};
export default config;
