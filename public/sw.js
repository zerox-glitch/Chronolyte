// Network-only service worker: never cache leads, CMS content, admin pages or assets.
// A navigation fallback explains that the installed website needs connectivity.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || request.mode !== 'navigate' || url.origin !== self.location.origin || url.pathname.startsWith('/admin') || url.pathname.startsWith('/api/')) return;
  event.respondWith(fetch(request, { cache: 'no-store' }).catch(() => new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#191d1a"><title>Offline | Chronolyte</title><body style="margin:0;background:#191d1a;color:#fff7ed;font:16px/1.6 system-ui,sans-serif;display:grid;min-height:100vh;place-items:center"><main style="padding:24px;max-width:30rem"><p style="color:#ff7944;font-weight:700">CHRONOLYTE</p><h1>You’re offline.</h1><p>Reconnect to the internet to browse Chronolyte and send a project request.</p><button onclick="location.reload()" style="background:#ff602a;color:#191d1a;border:0;padding:12px 18px;font-weight:700;cursor:pointer">Try again</button></main></body></html>`, {status: 503, headers: {'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store'}})));
});
