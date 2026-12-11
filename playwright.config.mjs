import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  testMatch: '*.spec.mjs',
  fullyParallel: true,
  workers: process.env.CI ? 2 : 6,
  timeout: 90_000,
  reporter: [['list'], ['html', { open: 'never' }]],
  globalSetup: './tests/support/global-setup.mjs',
  use: {
    browserName: 'chromium',
    deviceScaleFactor: 1,
  },
  webServer: [
    {
      command: 'node tests/support/static-server.mjs scraped/pages 8081',
      port: 8081,
      reuseExistingServer: !process.env.CI,
    },
    {
      command: 'node tests/support/static-server.mjs _site 8080',
      port: 8080,
      reuseExistingServer: !process.env.CI,
    },
  ],
});
