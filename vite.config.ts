/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import tokens from './brand/tokens.json' with { type: 'json' }

/** Giáo trình là JSON lớn: nhúng dạng JSON.parse('…') thì trình duyệt đọc nhanh hơn object literal nhiều lần */
const fastJson = (): Plugin => ({
  name: 'holabao-fast-json',
  enforce: 'pre',
  load(id) {
    if (!/\/content\/(es|zh)\/.+\.json$/.test(id)) return null
    const text = JSON.stringify(JSON.parse(readFileSync(id, 'utf8')))
    return { code: `export default JSON.parse(${JSON.stringify(text)})`, map: null, moduleType: 'js' }
  },
})

export default defineConfig({
  // Giờ build, hiện trong Cài đặt để biết máy đang chạy bản nào
  define: { __BUILD__: JSON.stringify(new Date().toISOString()) },
  plugins: [
    fastJson(),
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
        globPatterns: ['**/*.{js,css,html,svg,png}', '**/nunito-{latin,latin-ext,vietnamese}-*.woff2', '**/fredoka-latin*.woff2'],
        runtimeCaching: [
          {
            // Nét viết chữ Hán (~1900 tệp, 8 MB): chỉ tải khi mở chữ đó, rồi giữ lại để dùng ngoại tuyến
            urlPattern: ({ url }) => url.pathname.startsWith('/hanzi/'),
            handler: 'CacheFirst',
            options: { cacheName: 'hanzi', expiration: { maxEntries: 2500 } },
          },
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
