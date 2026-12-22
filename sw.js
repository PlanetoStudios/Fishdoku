const CACHE = 'fishdoku-v3';
const ARQUIVOS = ['./', 'index.html', 'manifest.json', 'grandstander-600.woff2', 'grandstander-800.woff2', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('fishdoku-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') { // página: tenta a versão nova, sem internet usa a guardada
    e.respondWith(fetch(e.request).catch(() => caches.match('index.html'))); return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
