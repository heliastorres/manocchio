import type { Client } from 'pg';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { conectarAoBanco, urlBase } from './servidor-de-teste';

// E2E: servidor de produção de verdade + PostgreSQL de verdade, sem mocks.

const url = `${urlBase}/api/v1/status`;

type RespostaStatus = {
  atualizadoEm: string;
  dependencias: {
    bancoDeDados: { versao: string; maxConexoes: number; conexoesAbertas: number };
  };
};

let banco: Client;

beforeAll(async () => {
  banco = await conectarAoBanco();
});

afterAll(async () => {
  await banco?.end();
});

describe('GET /api/v1/status', () => {
  it('responde 200 em JSON e sem cache', async () => {
    const resposta = await fetch(url);
    expect(resposta.status).toBe(200);
    expect(resposta.headers.get('content-type')).toContain('application/json');
    expect(resposta.headers.get('cache-control')).toBe('no-store');
  });

  it('retorna a data e hora atual em ISO 8601, a cada acesso', async () => {
    const antes = Date.now();
    const primeira: RespostaStatus = await (await fetch(url)).json();
    expect(primeira.atualizadoEm).toBe(new Date(primeira.atualizadoEm).toISOString());
    expect(Math.abs(Date.parse(primeira.atualizadoEm) - antes)).toBeLessThan(60_000);

    await new Promise((r) => setTimeout(r, 20));
    const segunda: RespostaStatus = await (await fetch(url)).json();
    expect(Date.parse(segunda.atualizadoEm)).toBeGreaterThan(Date.parse(primeira.atualizadoEm));
  });

  it('a versão e o máximo de conexões batem com o banco real', async () => {
    const { bancoDeDados } = ((await (await fetch(url)).json()) as RespostaStatus).dependencias;
    const versao = await banco.query<{ server_version: string }>('SHOW server_version;');
    const maximo = await banco.query<{ max_connections: string }>('SHOW max_connections;');

    expect(bancoDeDados.versao).toBe(versao.rows[0].server_version.split(' ')[0]);
    expect(bancoDeDados.maxConexoes).toBe(Number(maximo.rows[0].max_connections));
  });

  it('conta as conexões abertas no banco real', async () => {
    // A conexão do teste (aberta no beforeAll) mais a da própria rota: no mínimo 2.
    const { bancoDeDados } = ((await (await fetch(url)).json()) as RespostaStatus).dependencias;
    expect(Number.isInteger(bancoDeDados.conexoesAbertas)).toBe(true);
    expect(bancoDeDados.conexoesAbertas).toBeGreaterThanOrEqual(2);
    expect(bancoDeDados.conexoesAbertas).toBeLessThanOrEqual(bancoDeDados.maxConexoes);
  });

  // ERRO PROPOSITAL (PR de demonstração): teste sem expect. Não mergear.
  it('acessa a rota (sem conferir nada)', async () => {
    await fetch(url);
  });

  it('recusa métodos que não sejam GET (405)', async () => {
    const resposta = await fetch(url, { method: 'POST' });
    expect(resposta.status).toBe(405);
  });
});
