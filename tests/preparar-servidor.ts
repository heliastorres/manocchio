import { spawn, type ChildProcess } from 'node:child_process';
import { carregarCredenciaisDoBanco, PORTA, urlBase } from './servidor-de-teste';

// Roda uma vez antes de todos os arquivos de teste: faz o build de produção
// e sobe `next start` com as credenciais do banco real. Assim os arquivos
// não disputam o mesmo `.next/` com builds em paralelo.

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

export async function setup(): Promise<void> {
  carregarCredenciaisDoBanco();
  await executar('npm', ['run', 'build']);
  servidor = spawn('npx', ['next', 'start', '-p', String(PORTA)], {
    stdio: 'inherit',
    detached: true,
    env: process.env,
  });
  await esperarServidor();
}

export async function teardown(): Promise<void> {
  await desligarServidor();
}
