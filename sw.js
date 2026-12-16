// My Karaoke — service worker: keeps the app itself available offline, and always opens the newest version when online.
const CACHE = 'karaoke-v26.12.16-1056';
const SHELL = ['./', './index.html', './manifest.json', './icon-180-9f31f33f.png', './icon-192-9f31f33f.png', './icon-512-9f31f33f.png', './logo-256-9f31f33f.png', './favicon-64-9f31f33f.png', './soundtouch.js', './lame.min.js', './fonts/bricolage.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const save = res => { if (res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return res; };
  // The page itself: always the newest from the internet (never an old browser copy); the saved copy only when offline.
  if (e.request.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/')) {
    e.respondWith(fetch(e.request, { cache: 'no-store' }).then(save).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
    return;
  }
  // Everything else: saved copy right away, refreshed in the background.
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => {
    const net = fetch(e.request).then(save).catch(() => hit);
    return hit || net;
  }));
});
