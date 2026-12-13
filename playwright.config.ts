import { defineConfig } from '@playwright/test'

// Kiểm tra bố cục ở mọi cỡ màn hình: `npm run test:responsive` (tự bật máy chủ dev nếu chưa chạy)
export default defineConfig({
  testDir: 'e2e',
  timeout: 10 * 60_000,
  workers: 4,
  reporter: 'list',
  use: { baseURL: 'http://localhost:5173', serviceWorkers: 'block', reducedMotion: 'reduce' },
  webServer: { command: 'npm run dev', url: 'http://localhost:5173', reuseExistingServer: true, timeout: 120_000 },
})
