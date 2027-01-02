// For a day the website could be installed from the browser, and kept a copy of itself to do that. This takes the copy away again and then itself.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('gramarye-')) await caches.delete(k); await self.registration.unregister(); })()));
