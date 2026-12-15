import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:3200';

export default defineConfig({
  testDir: './tests',
  outputDir: 'test-results/playwright',
  testMatch: '**/*.spec.ts',
  webServer: { command: 'next start -H 127.0.0.1 -p 3200', url: baseURL },
  use: { baseURL, channel: 'chrome' },
  projects: [390, 1440].map((width) => ({
    name: String(width),
    use: { viewport: { width, height: 900 } },
  })),
});
