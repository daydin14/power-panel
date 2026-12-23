import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

// GitHub Pages project site: https://daydin14.github.io/power-panel/
// Routing uses HashRouter (see src/main.tsx) so deep links and refreshes
// work on static hosting without a 404.html rewrite dance.
export default defineConfig({
  base: '/power-panel/',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'prompt',
      // Registration is manual in src/pwa.ts (prompt-to-reload on update +
      // hourly/focus update checks) — don't also inject a register script.
      injectRegister: false,
      includeAssets: ['favicon.svg', 'icons/*.png'],
      manifest: {
        name: "Dave's Power Panel",
        short_name: 'Power Panel',
        description:
          'Handbook, field tools, and learning platform for electricians. Works offline.',
        theme_color: '#171a21',
        background_color: '#171a21',
        display: 'standalone',
        scope: '/power-panel/',
        start_url: '/power-panel/',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          {
            src: 'icons/icon-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        // Precache the whole app + content so it works with no signal.
        globPatterns: ['**/*.{js,css,html,svg,png,ico}'],
        // New deploys wait until the user taps "Reload to update"
        // (src/pwa.ts). skipWaiting stays off so an in-progress quiz
        // or game is not wiped by a surprise reload.
        skipWaiting: false,
        clientsClaim: true,
        cleanupOutdatedCaches: true,
      },
    }),
  ],
});
