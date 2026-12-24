// Lets the app open without a connection. The network is tried first, so updates show up on the next visit.
const CACHE = 'wa-drive-v2';
const FILES = ['./', 'index.html', 'css/app.css', 'fonts/overpass.woff2', 'manifest.webmanifest',
  'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
  'js/app.js', 'js/store.js', 'js/signs.js', 'js/data/index.js', 'js/data/sources.js',
  ...['signs', 'signals', 'rightofway', 'lanes', 'speed', 'people', 'bigvehicles', 'parking', 'impaired',
    'attention', 'emergencies', 'vehicle', 'licensing'].map(n => `js/data/${n}.js`)];

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(keys => Promise.all(keys.filter(k => k.startsWith('wa-drive-') && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return res;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
