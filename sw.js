// Servis worker geçici olarak devre dışı (fetch sorunlarını önlemek için)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', () => self.clients.claim());
self.addEventListener('fetch', (e) => {
  // Doğrudan network'e bırak
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
