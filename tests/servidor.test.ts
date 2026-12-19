import { describe, expect, it } from 'vitest';
import { urlBase } from './servidor-de-teste';

// O build e o `next start` ficam em tests/preparar-servidor.ts (globalSetup).

describe('servidor de produção', () => {
  it('a home retorna 200', async () => {
    const resposta = await fetch(`${urlBase}/`);
    expect(resposta.status).toBe(200);
  });

  it('um endereço que não existe retorna 404', async () => {
    const resposta = await fetch(`${urlBase}/pagina-que-nao-existe`);
    expect(resposta.status).toBe(404);
  });
});
