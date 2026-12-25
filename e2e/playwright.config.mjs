import { defineConfig } from '@playwright/test';
// Own ports and an own throw-away database: your data and running servers are not touched. The rest comes from ../.env.example.
const env = { PORT: '4100', ADMIN_PORT: '5280', CORS_ORIGINS: 'http://localhost:5280', MFA_ROLES: 'SUPER_ADMIN' };
export default defineConfig({
  testDir: 'tests', workers: 1, timeout: 120_000, expect: { timeout: 15_000 }, reporter: 'list',
  use: { baseURL: 'http://localhost:5280', viewport: { width: 1360, height: 850 }, actionTimeout: 15_000, screenshot: 'only-on-failure', acceptDownloads: true, launchOptions: { executablePath: process.env.CHROMIUM_PATH || undefined } },
  webServer: [
    { command: 'node stack.mjs', url: 'http://localhost:4100/api/v1/health', timeout: 180_000, env, gracefulShutdown: { signal: 'SIGTERM', timeout: 5000 } },
    { command: 'node node_modules/vite/bin/vite.js', cwd: '../admin', url: 'http://localhost:5280', env },
    { command: 'npm run -s build && node dist/server.js', cwd: '../website', url: 'http://localhost:5290', env: { ...env, WEBSITE_PORT: '5290', WEBSITE_URL: 'http://localhost:5290' } },
  ],
});
