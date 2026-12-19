import { existsSync } from 'node:fs';
import { Client } from 'pg';

// Porta própria para não esbarrar no `npm run dev` (3000) nem no Playwright (3200).
export const PORTA = 3100;
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const urlBase = `http://localhost:${PORTA}${basePath}`;

/**
 * Carrega as credenciais do banco local. No CI elas já vêm do workflow,
 * e o arquivo não existe; variáveis já definidas não são sobrescritas.
 */
export function carregarCredenciaisDoBanco(): void {
  if (existsSync('.env.development')) process.loadEnvFile('.env.development');
}

/** Conexão direta com o banco real, para conferir o que a API respondeu. */
export async function conectarAoBanco(): Promise<Client> {
  carregarCredenciaisDoBanco();
  const cliente = new Client({
    host: process.env.POSTGRES_HOST || '127.0.0.1',
    port: Number(process.env.POSTGRES_PORT || 5433),
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
  });
  await cliente.connect();
  return cliente;
}
