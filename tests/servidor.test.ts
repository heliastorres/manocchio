import { spawn, type ChildProcess } from 'node:child_process';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

// Porta própria para não esbarrar no `npm run dev` (3000).
const PORTA = 3100;
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const urlBase = `http://localhost:${PORTA}${basePath}`;

let servidor: ChildProcess | undefined;

function executar(comando: string, args: string[]): Promise<void> {
  return new Promise((resolve, reject) => {
    const processo = spawn(comando, args, { stdio: 'inherit' });
    processo.on('error', reject);
    processo.on('exit', (codigo) =>
      codigo === 0
        ? resolve()
        : reject(new Error(`${comando} ${args.join(' ')} saiu com código ${codigo}`)),
    );
  });
}

async function esperarServidor(limiteMs = 30_000): Promise<void> {
  const inicio = Date.now();
  while (Date.now() - inicio < limiteMs) {
    try {
      await fetch(`${urlBase}/`);
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 300));
    }
  }
  throw new Error(`Servidor não respondeu em ${limiteMs / 1000}s`);
}

function desligarServidor(): Promise<void> {
  return new Promise((resolve) => {
    if (!servidor || servidor.exitCode !== null) return resolve();
    servidor.once('exit', () => resolve());
    // Sinal para o grupo inteiro (-pid), caso o Next crie processos filhos.
    try {
      process.kill(-servidor.pid!, 'SIGTERM');
    } catch {
      servidor.kill('SIGTERM');
    }
  });
}

describe('servidor de produção', () => {
  beforeAll(async () => {
    await executar('npm', ['run', 'build']);
    servidor = spawn('npx', ['next', 'start', '-p', String(PORTA)], {
      stdio: 'inherit',
      detached: true,
    });
    await esperarServidor();
  });

  afterAll(async () => {
    await desligarServidor();
  });

  it('a home retorna 200', async () => {
    const resposta = await fetch(`${urlBase}/`);
    expect(resposta.status).toBe(200);
  });

  it('um endereço que não existe retorna 404', async () => {
    const resposta = await fetch(`${urlBase}/pagina-que-nao-existe`);
    expect(resposta.status).toBe(404);
  });
});
