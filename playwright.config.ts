import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30000,

  expect: {
    timeout: 5000,
  },

  fullyParallel: true,

  retries: 1,

  reporter: [
    ['list'],
    ['html', { open: 'never' }]
  ],

  use: {
    browserName: 'chromium',
    headless: true,

    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },
});