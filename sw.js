// Guarda o app no aparelho para abrir rápido e funcionar sem internet.
const CACHE = 'vinco-v9';
const SHELL = ['./', './index.html', './firebase-config.js', './manifest.webmanifest', './capas/westworld.jpg', './capas/natal.jpg', './capas/westworld-faixa.jpg', './capas/corpo-frente.webp', './capas/corpo-costas.webp', './capas/vinco.jpg', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png', './icons/favicon.png', './icons/vinco-branco.png', './unisef/', './unisef/index.html', './unisef/brasao.png', './unisef/brasao-p.png', './unisef/capa-nutricao.jpg', './unisef/capa-nutricao-p.jpg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // Busca a versão nova na internet; se estiver sem conexão, usa a guardada.
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
