import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

const envFile = process.env.ENV_FILE || '.env';
dotenv.config({ path: path.resolve(__dirname, envFile), quiet: true });

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  fullyParallel: true,
  expect: {
    timeout: 5000,
  },
  reporter: [
    ['list'], 
    ['html', { outputFolder: 'playwright-report', open: 'never' }]
  ],
  retries: 1,
  workers: 2,
  use: {
    baseURL: process.env.FRONTEND_URL || 'https://www.imdb.com',
    screenshot: 'only-on-failure', 
    trace: 'on-first-retry',
  },
  projects: [
    // {
    //   name: 'chromium',
    //   use: { ...devices['Desktop Chrome'] },
    // },
    {
      name: 'Google Chrome',
      use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
