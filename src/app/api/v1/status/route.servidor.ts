// A extensão `.servidor.ts` faz esta rota existir só no servidor Node.
// O build estático do GitHub Pages a ignora (ver `pageExtensions` em next.config.ts).
import { lerStatusDoBanco } from '../../../../servidor/banco-de-dados';

// Consulta o banco a cada acesso; nunca gera uma resposta fixa no build.
export const dynamic = 'force-dynamic';

const semCache = { 'Cache-Control': 'no-store' };

export async function GET() {
  const atualizadoEm = new Date().toISOString();
  try {
    const banco = await lerStatusDoBanco();
    return Response.json(
      { atualizadoEm, dependencias: { bancoDeDados: banco } },
      { headers: semCache },
    );
  } catch (erro) {
    // O detalhe vai para o log do servidor; a resposta não expõe dados de conexão.
    console.error('GET /api/v1/status: falha ao consultar o banco de dados', erro);
    return Response.json(
      { atualizadoEm, erro: 'Banco de dados indisponível' },
      { status: 503, headers: semCache },
    );
  }
}
