import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import prettier from 'eslint-config-prettier/flat';

const eslintConfig = defineConfig([
  ...nextVitals,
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
