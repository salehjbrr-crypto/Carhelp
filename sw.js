const CACHE_NAME = 'automine-shell-v3';
const APP_SHELL = [
  './', './index.html', './tow.html', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './automine-original-mark.png'
];
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith('automine-shell-') && key !== CACHE_NAME).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const path = url.pathname.endsWith('/tow.html') ? './tow.html' : './index.html';
      try {
        const response = await fetch(request);
        if (response && response.ok) (await caches.open(CACHE_NAME)).put(path, response.clone());
        return response;
      } catch (error) {
        return (await caches.match(path)) || (await caches.match('./index.html')) || Response.error();
      }
    })());
    return;
  }
  if (url.pathname.includes('/manifest.webmanifest') || /\/icon-(192|512)\.png$/.test(url.pathname) || url.pathname.endsWith('/automine-original-mark.png')) {
    event.respondWith((async () => {
      const cached = await caches.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response && response.ok) (await caches.open(CACHE_NAME)).put(request, response.clone());
      return response;
    })());
  }
});
