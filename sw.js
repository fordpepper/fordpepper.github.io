// Offline helper for the apps under fordpepper.github.io (registered by lob, scope "/").
// Each app's own service worker only covers "/app/", so typing "fordpepper.github.io/app"
// without the slash fails when offline. When such a page can't be fetched, send the browser
// to "/app/" instead, where the app's own worker serves its offline copy.
// Online nothing changes: every request goes straight to the network.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.mode !== 'navigate' || url.origin !== location.origin) return;
  const last = url.pathname.split('/').pop();
  if (!last || last.includes('.')) return;
  e.respondWith(fetch(e.request).catch(() => Response.redirect(url.origin + url.pathname + '/' + url.search, 302)));
});
