import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
    // Faz um único build e sobe um único servidor para todos os arquivos de teste.
    globalSetup: ['tests/preparar-servidor.ts'],
    // O build de produção demora; o limite padrão (5 s) não é suficiente.
    hookTimeout: 300_000,
    testTimeout: 30_000,
    // Falha o teste que termina sem nenhum expect() executado.
    expect: { requireAssertions: true },
  },
});
