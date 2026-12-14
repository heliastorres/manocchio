import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
    // O build de produção demora; o limite padrão (5 s) não é suficiente.
    hookTimeout: 300_000,
    testTimeout: 30_000,
  },
});
