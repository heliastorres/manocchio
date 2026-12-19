import { Client } from 'pg';

// Só roda no servidor Node (npm run dev / npm start). O build estático do
// GitHub Pages não inclui as rotas que usam este módulo.

export type StatusDoBanco = {
  versao: string;
  maxConexoes: number;
  conexoesAbertas: number;
};

function configuracao() {
  const { POSTGRES_USER, POSTGRES_DB, POSTGRES_PASSWORD } = process.env;
  if (!POSTGRES_USER || !POSTGRES_DB || !POSTGRES_PASSWORD) {
    throw new Error('Defina POSTGRES_USER, POSTGRES_DB e POSTGRES_PASSWORD (veja .env.example).');
  }
  return {
    host: process.env.POSTGRES_HOST || '127.0.0.1',
    port: Number(process.env.POSTGRES_PORT || 5433),
    user: POSTGRES_USER,
    database: POSTGRES_DB,
    password: POSTGRES_PASSWORD,
    connectionTimeoutMillis: 5_000,
  };
}

/** Abre uma conexão, lê versão e conexões do PostgreSQL e fecha a conexão. */
export async function lerStatusDoBanco(): Promise<StatusDoBanco> {
  const config = configuracao();
  const cliente = new Client(config);
  await cliente.connect();
  try {
    const versao = await cliente.query<{ server_version: string }>('SHOW server_version;');
    const maximo = await cliente.query<{ max_connections: string }>('SHOW max_connections;');
    // Conta as conexões no banco do projeto, incluindo a desta consulta.
    const abertas = await cliente.query<{ total: number }>(
      'SELECT count(*)::int AS total FROM pg_stat_activity WHERE datname = $1;',
      [config.database],
    );
    return {
      // "19.0 (Debian 19.0-2.pgdg13+1)" vira "19.0".
      // ERRO PROPOSITAL (PR de demonstração): versão fixa e errada. Não mergear.
      versao: versao.rows[0].server_version ? '16.0' : '',
      maxConexoes: Number(maximo.rows[0].max_connections),
      conexoesAbertas: abertas.rows[0].total,
    };
  } finally {
    await cliente.end();
  }
}
