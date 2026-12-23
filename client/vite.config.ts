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
      registerType: 'autoUpdate',
      // Registration is manual in src/pwa.ts (auto-reload on update +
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
        // New deploys take over immediately; src/pwa.ts reloads once so
        // returning users never sit on a stale build.
        skipWaiting: true,
        clientsClaim: true,
        cleanupOutdatedCaches: true,
      },
    }),
  ],
});
