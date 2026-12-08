/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import tokens from './brand/tokens.json' with { type: 'json' }
import { splitUnit } from './src/content/split'

/** Giáo trình là JSON lớn: nhúng dạng JSON.parse('…') thì trình duyệt đọc nhanh hơn object literal nhiều lần */
/** `?core` / `?detail` tách Unit thành phần nhẹ (tải ngay) và phần nặng (tải sau, theo cấp): xem src/content/split.ts */
const fastJson = (): Plugin => ({
  name: 'holabao-fast-json',
  enforce: 'pre',
  load(id) {
    const m = /^(.*\/content\/(?:es|zh)\/.+\.json)(?:\?(core|detail))?$/.exec(id)
    if (!m) return null
    const unit = JSON.parse(readFileSync(m[1], 'utf8'))
    const part = m[2] ? splitUnit(unit)[m[2] as 'core' | 'detail'] : unit
    return { code: `export default JSON.parse(${JSON.stringify(JSON.stringify(part))})`, map: null, moduleType: 'js' }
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
          const m = id.match(/\/content\/(es|zh)\/([^/]+)\/[^?]+\?(core|detail)/)
          if (!m) return undefined
          // Phần nhẹ của mọi cấp gộp một gói tải ngay; phần nặng mỗi cấp một gói
          return m[3] === 'core' ? `content-core-${m[1]}` : `content-${m[1]}-${m[2]}`
        },
      },
    },
  },
  test: { environment: 'jsdom', setupFiles: ['src/test/loadContent.ts'], include: ['src/**/*.test.{ts,tsx}', 'scripts/**/*.test.ts'] },
})
