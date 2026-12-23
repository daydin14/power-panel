/// <reference types="vite-plugin-pwa/client" />
import { registerSW } from 'virtual:pwa-register';

/**
 * Service-worker updates (v0.3.3 polish).
 *
 * A new deploy used to reload the page as soon as the service worker
 * activated, which wiped in-progress quizzes and games held only in
 * React state. Now:
 * - registerType 'prompt' (see vite.config.ts): a waiting worker does
 *   not take over until the user chooses to reload.
 * - onNeedRefresh notifies the UI; Shell shows a toast with
 *   "Reload to update" so the user applies the new build when ready.
 * - We still poll for updates hourly and whenever the tab regains
 *   focus, so a long-lived installed PWA notices new deploys on its own.
 */

type UpdateListener = (ready: boolean) => void;

let updateSW: ((reloadPage?: boolean) => Promise<void>) | undefined;
let updateReady = false;
const listeners = new Set<UpdateListener>();

function notify() {
  for (const listener of listeners) listener(updateReady);
}

export function subscribePwaUpdate(listener: UpdateListener): () => void {
  listeners.add(listener);
  listener(updateReady);
  return () => {
    listeners.delete(listener);
  };
}

export function applyPwaUpdate(): void {
  void updateSW?.(true);
}

export function registerPwa() {
  if (!('serviceWorker' in navigator)) return;
  updateSW = registerSW({
    immediate: true,
    onNeedRefresh() {
      updateReady = true;
      notify();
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
