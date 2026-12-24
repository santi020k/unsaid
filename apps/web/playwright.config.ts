import { defineConfig, devices } from '@playwright/test'

const isCi = Boolean(process.env.CI)

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: isCi,
  retries: isCi ? 2 : 0,
  workers: isCi ? 1 : '50%',
  reporter: isCi ? [['github'], ['line']] : 'html',
  use: {
    trace: 'on-first-retry'
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    },
    {
      name: 'mobile-chromium',
      use: { ...devices['Pixel 7'] }
    }
  ],
  webServer: {
    // Serves the built site the way Cloudflare does, with its headers, redirects and 404 pages. Run a build first.
    // Port 0 lets the OS select a free port even when another checkout is running.
    command: 'pnpm exec wrangler dev --ip 127.0.0.1 --port 0 --inspector-port 0',
    wait: { stdout: /Ready on (?<PLAYWRIGHT_TEST_BASE_URL>http:\/\/127\.0\.0\.1:\d+)/u },
    env: { ...process.env, WRANGLER_SEND_METRICS: 'false' },
    timeout: 120_000
  }
})
