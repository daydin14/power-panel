/// <reference types="vite-plugin-pwa/client" />
import { registerSW } from 'virtual:pwa-register';

/**
 * Service-worker updates (v0.3.1 polish).
 *
 * Returning users once saw a stale build until a manual refresh. Now:
 * - registerType 'autoUpdate' + workbox skipWaiting/clientsClaim (see
 *   vite.config.ts): a new service worker activates immediately instead
 *   of waiting for every tab to close.
 * - onNeedRefresh applies the update and reloads once, automatically —
 *   no prompt to dismiss, no stale UI. (In-progress quiz/checklist state
 *   that matters is persisted in localStorage, so a reload is safe.)
 * - We also poll for updates hourly and whenever the tab regains focus,
 *   so a long-lived installed PWA picks up new deploys on its own.
 */
export function registerPwa() {
  if (!('serviceWorker' in navigator)) return;
  const updateSW = registerSW({
    immediate: true,
    onNeedRefresh() {
      void updateSW(true);
    },
    onRegisteredSW(_swUrl, registration) {
      if (!registration) return;
      const check = () => {
        registration.update().catch(() => {
          /* offline or transient — next check will retry */
        });
      };
      setInterval(check, 60 * 60 * 1000);
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') check();
      });
    },
  });
}
