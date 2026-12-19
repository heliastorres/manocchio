import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import prettier from 'eslint-config-prettier/flat';
import vitest from '@vitest/eslint-plugin';

const eslintConfig = defineConfig([
  ...nextVitals,
  // Regras do Vitest só nos testes do Vitest. Os `*.spec.ts` são do Playwright e
  // os `scripts/*.test.mjs` usam o test runner do Node: as regras não se aplicam a eles.
  {
    files: ['tests/**/*.test.ts'],
    plugins: { vitest },
    rules: vitest.configs.recommended.rules,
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
  ]),
]);

export default eslintConfig;
