// Школа переехала: убираем её старую копию из памяти устройства и открываем страницу заново. Чужие кеши на этом адресе не трогаем.
self.addEventListener('install', e => e.waitUntil(self.skipWaiting()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('shkola-')) await caches.delete(k);
  await self.clients.claim(); const open = await self.clients.matchAll({ type: 'window' }); await self.registration.unregister();
  for (const c of open) if (c.url.startsWith(self.registration.scope)) await c.navigate(c.url).catch(() => {});
})()));
