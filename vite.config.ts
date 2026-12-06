/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import tokens from './brand/tokens.json' with { type: 'json' }

export default defineConfig({
  // Giờ build, hiện trong Cài đặt để biết máy đang chạy bản nào
  define: { __BUILD__: JSON.stringify(new Date().toISOString()) },
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      // Có bản mới thì hỏi người dùng (components/UpdatePrompt.tsx), không tự tải lại giữa bài học
      registerType: 'prompt',
      manifest: {
        name: 'Holabao',
        short_name: 'Holabao',
        description: 'Học tiếng Tây Ban Nha và tiếng Trung',
        lang: 'vi',
        start_url: '/',
        display: 'standalone',
        background_color: tokens.color.bg.light,
        theme_color: tokens.color.primary,
        icons: [
          { src: 'brand/logo/app-icon.svg', sizes: 'any', type: 'image/svg+xml' },
          { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        cleanupOutdatedCaches: true,
        // Bản mới tự kích hoạt ngay: bản cũ (không có nút cập nhật) từng làm máy kẹt ở bản cũ mãi
        skipWaiting: true,
        clientsClaim: true,
        // Lưu sẵn vỏ app; font chữ Hán nhiều mảnh nên chỉ lưu khi dùng tới
        globIgnores: ['brand/{icons,mascots,scenes}/**'],
        globPatterns: ['**/*.{js,css,html,svg,png}', 'hanzi/*.json', '**/nunito-{latin,latin-ext,vietnamese}-*.woff2', '**/fredoka-latin*.woff2'],
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.destination === 'font',
            handler: 'CacheFirst',
            options: { cacheName: 'fonts', expiration: { maxEntries: 400 } },
          },
        ],
      },
    }),
  ],
  build: {
    rollupOptions: {
      output: {
        // Mỗi cấp một gói riêng: giáo trình lớn dần, gói quá 2 MB sẽ không được lưu để học ngoại tuyến
        manualChunks: (id: string) => {
          const m = id.match(/\/content\/(es|zh)\/([^/]+)\//)
          return m ? `content-${m[1]}-${m[2]}` : undefined
        },
      },
    },
  },
  test: { environment: 'jsdom', include: ['src/**/*.test.{ts,tsx}', 'scripts/**/*.test.ts'] },
})
