import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { configuracaoDoBanco, lerStatusDoBanco } from '../src/servidor/banco-de-dados';
import { carregarCredenciaisDoBanco } from './servidor-de-teste';

// Escolha da conexão (DATABASE_URL x POSTGRES_*) e SSL, com o PostgreSQL local real.
// O banco local não tem SSL: isso permite provar que o SSL é exigido de verdade.

const variaveis = [
  'DATABASE_URL',
  'POSTGRES_HOST',
  'POSTGRES_PORT',
  'POSTGRES_USER',
  'POSTGRES_DB',
  'POSTGRES_PASSWORD',
];
let original: Record<string, string | undefined>;

/** URL do banco local, montada a partir das credenciais separadas. */
function urlDoBancoLocal(parametros = ''): string {
  const { POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_DB } = process.env;
  const host = process.env.POSTGRES_HOST || '127.0.0.1';
  const porta = process.env.POSTGRES_PORT || '5433';
  return `postgresql://${encodeURIComponent(POSTGRES_USER!)}:${encodeURIComponent(POSTGRES_PASSWORD!)}@${host}:${porta}/${POSTGRES_DB}${parametros}`;
}

beforeEach(() => {
  carregarCredenciaisDoBanco();
  original = Object.fromEntries(variaveis.map((nome) => [nome, process.env[nome]]));
});

afterEach(() => {
  for (const nome of variaveis) {
    if (original[nome] === undefined) delete process.env[nome];
    else process.env[nome] = original[nome];
  }
});

describe('configuração do banco', () => {
  it('sem DATABASE_URL, usa as variáveis POSTGRES_* e não liga SSL', () => {
    delete process.env.DATABASE_URL;
    const config = configuracaoDoBanco();
    expect(config.connectionString).toBeUndefined();
    expect(config.user).toBe(process.env.POSTGRES_USER);
    expect(config.ssl).toBeUndefined();
  });

  it('com DATABASE_URL, ela tem prioridade sobre as variáveis POSTGRES_*', () => {
    process.env.DATABASE_URL = 'postgresql://usuario:senha@banco.exemplo/producao';
    const config = configuracaoDoBanco();
    expect(config.connectionString).toBe('postgresql://usuario:senha@banco.exemplo/producao');
    expect(config.database).toBe('producao');
    expect(config.user).toBeUndefined();
  });

  it('liga SSL com verificação do certificado mesmo sem sslmode na URL', () => {
    process.env.DATABASE_URL = 'postgresql://usuario:senha@banco.exemplo/producao';
    expect(configuracaoDoBanco().ssl).toEqual({ rejectUnauthorized: true });
  });

  it('com sslmode=require (formato do Neon), mantém o SSL verificado e tira o sslmode da URL', () => {
    process.env.DATABASE_URL =
      'postgresql://usuario:senha@banco.exemplo/producao?sslmode=require&channel_binding=require';
    const config = configuracaoDoBanco();
    expect(config.ssl).toEqual({ rejectUnauthorized: true });
    expect(config.connectionString).not.toContain('sslmode');
    expect(config.connectionString).toContain('channel_binding=require');
  });

  it('só desliga o SSL com sslmode=disable', () => {
    process.env.DATABASE_URL = 'postgresql://usuario:senha@localhost/banco?sslmode=disable';
    expect(configuracaoDoBanco().ssl).toBe(false);
  });
});

describe('conexão real com o banco local', () => {
  it('com DATABASE_URL e sslmode=disable, lê o status do banco local', async () => {
    process.env.DATABASE_URL = urlDoBancoLocal('?sslmode=disable');
    const status = await lerStatusDoBanco();
    expect(status.versao).toMatch(/^\d+\.\d+/);
    expect(status.conexoesAbertas).toBeGreaterThanOrEqual(1);
  });

  it('com DATABASE_URL sem sslmode, exige SSL e recusa o banco local sem SSL', async () => {
    process.env.DATABASE_URL = urlDoBancoLocal();
    await expect(lerStatusDoBanco()).rejects.toThrow(/SSL/i);
  });
});
