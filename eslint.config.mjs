import { defineConfig, globalIgnores } from 'eslint/config';
import js from '@eslint/js';
import nextVitals from 'eslint-config-next/core-web-vitals';
import prettier from 'eslint-config-prettier/flat';
import vitest from '@vitest/eslint-plugin';

// Métodos do `vi` que criam mocks, espiões ou stubs. O AGENTS.md exige testes
// contra o servidor e o banco de verdade, sem mocks.
const mensagemSemMocks =
  'Mocks são proibidos nos testes: teste contra o servidor e o banco de verdade (ver AGENTS.md).';
const metodosDeMock = [
  'mock',
  'doMock',
  'unmock',
  'doUnmock',
  'hoisted',
  'importMock',
  'mocked',
  'mockObject',
  'fn',
  'spyOn',
  'when',
  'stubGlobal',
  'stubEnv',
];

const eslintConfig = defineConfig([
  // Regras recomendadas do ESLint para JavaScript (e TypeScript), conforme a
  // documentação do `@eslint/js`.
  {
    name: 'manocchio/js-recomendado',
    files: ['**/*.{js,mjs,cjs,jsx,ts,tsx}'],
    plugins: { js },
    extends: ['js/recommended'],
  },
  ...nextVitals,
  // Em TypeScript, o próprio compilador já confere nomes não definidos e o
  // `no-unused-vars` do JavaScript não entende tipos. Segue a recomendação do
  // typescript-eslint: desliga as duas e usa a versão de TypeScript da segunda.
  {
    name: 'manocchio/ajustes-typescript',
    files: ['**/*.{ts,tsx,mts,cts}'],
    rules: {
      'no-undef': 'off',
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': 'error',
    },
  },
  // Regras do Vitest só nos testes do Vitest. Os `*.spec.ts` são do Playwright e
  // os `scripts/*.test.mjs` usam o test runner do Node: as regras não se aplicam a eles.
  {
    files: ['tests/**/*.test.ts'],
    plugins: { vitest },
    rules: {
      ...vitest.configs.recommended.rules,
      'vitest/no-restricted-vi-methods': [
        'error',
        Object.fromEntries(metodosDeMock.map((metodo) => [metodo, mensagemSemMocks])),
      ],
      'vitest/no-mocks-import': 'error',
    },
  },
  // Desliga regras de estilo do ESLint que brigam com o Prettier (deve ficar por último entre as regras).
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    // Gerados localmente (e ignorados pelo Git); lintar essa pasta deixa o `eslint .` travado.
    'test-results/**',
    'playwright-report/**',
    'coverage/**',
    '.paper-captura/**',
  ]),
]);

export default eslintConfig;
