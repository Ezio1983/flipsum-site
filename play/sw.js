// FlipSum web demo: offline cache. Bump VERSION whenever play/index.html changes.
const VERSION = 'fs-play-6';
const FILES = ['./', './index.html', './manifest.webmanifest', '../img/icon-180.png', '../img/icon-512.png', '../img/favicon.png', '../img/badge-en.svg', '../img/badge-ja.svg', '../img/badge-zh.svg',
  '../img/monster_fire.png', '../img/monster_ice.png', '../img/monster_wind.png', '../img/monster_rock.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))));
  self.clients.claim();
});
// Network first (so updates show up), cache as offline fallback.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
