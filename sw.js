// The demo has moved to https://mala.heretogether.in/. This worker retires the old one: it clears the demo's
// cached copy, unregisters itself, and sends any open window to the real app, so an installed demo does not
// keep showing the old version offline.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) {
    try { await c.navigate('https://mala.heretogether.in/'); } catch {}
  }
})()));
