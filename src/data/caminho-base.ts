const caminhoBase = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Prefixa caminhos internos usados em links nativos e arquivos da pasta public. */
export function comCaminhoBase(caminho: string) {
  if (!caminho.startsWith('/') || caminho.startsWith('//')) return caminho;
  return `${caminhoBase}${caminho}`;
}
