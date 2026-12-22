import test, { defineConfig, devices, expect } from '@playwright/test';
export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  use: { baseURL: 'http://127.0.0.1:4173' },
  projects: [
  {
    name: 'chromium',
    use: {
      ...devices['Desktop Chrome'],
      channel: process.env.CI ? 'chromium' : 'msedge',
    },
  },
],
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: !process.env.CI,
  },
});
