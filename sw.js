// Lets the book open without the internet. It does nothing until a reader presses “Keep the book on this device” (download.js):
// only then is it installed, and only then does it answer. It knows one shelf of files, puts nothing on it by itself, and hands out what stands there.
// download.js fills the shelf, brings it up to date when there is internet, and takes it away.
const SHELF = 'patoq-book';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const home = self.registration.scope, address = e.request.url.split(/[?#]/)[0]; if (e.request.method !== 'GET' || !address.startsWith(home) || e.request.url.includes('?fresh')) return; // ?fresh: the shelf is being filled
  e.respondWith((async () => { const found = await (await caches.open(SHELF)).match(address.endsWith('/') ? address + 'index.html' : address); return found || fetch(e.request); })());
});
