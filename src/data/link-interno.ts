import paginas from './paginas.json';
const caminhos = new Set(paginas.map((p) => '/' + p.slug));
/** Preserva canais externos de inscrição; navega localmente nas páginas migradas. */
export function linkInterno(href: string) {
  if (href === 'https://bit.ly/MTTNAT23') return '/natacao';
  try {
    const url = new URL(href);
    const path = url.pathname.replace(/\/$/, '');
    if (url.hostname === 'manocchiosports.com' && caminhos.has(path)) return path;
  } catch {
    // Não é uma URL absoluta (ex.: caminho relativo): mantém o href como veio.
  }
  return href;
}
