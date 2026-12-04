/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Holabao',
        short_name: 'Holabao',
        description: 'Học tiếng Tây Ban Nha và tiếng Trung',
        lang: 'vi',
        start_url: '/',
        display: 'standalone',
        background_color: '#FFF9F2',
        theme_color: '#FF8A65',
        icons: [
          { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Lưu sẵn vỏ app; font chữ Hán nhiều mảnh nên chỉ lưu khi dùng tới
        globPatterns: ['**/*.{js,css,html,svg,png}', '**/nunito-{latin,latin-ext,vietnamese}-*.woff2'],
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
  test: { environment: 'jsdom', include: ['src/**/*.test.{ts,tsx}', 'scripts/**/*.test.ts'] },
})
