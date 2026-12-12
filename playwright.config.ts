import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  retries: 1,
  workers: 2,
  reporter: [['html', { open: 'never' }]],

  use: {
    baseURL: 'https://www.saucedemo.com/',
    trace: 'on-first-retry',
  },

  projects: [
  // 1. Authentication setup
  {
    name: 'setup',
    testMatch: /auth\.setup\.ts/,
    use: { ...devices['Desktop Chrome'] },
  },

  // 2. Login tests - always start unauthenticated
  {
    name: 'login',
    testMatch: /login\.spec\.ts/,
    use: {
      ...devices['Desktop Chrome'],
      storageState: { cookies: [], origins: [] },
    },
  },

  // 3. Application tests - reuse authenticated session
  {
    name: 'chromium',
    testIgnore: [/login\.spec\.ts/, /auth\.setup\.ts/],
    use: {
      ...devices['Desktop Chrome'],
      storageState: 'playwright/.auth/user.json',
    },
    dependencies: ['setup'],
  },
],

});
