import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 1 : 2,
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    baseURL: 'https://www.saucedemo.com/',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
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
