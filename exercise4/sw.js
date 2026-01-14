const CACHE_NAME = 'offline-notes';
const APP_SHELL = [
    './',
    './index.html',
    './offline.html',
    './style.css', 
    './main.js',
    './manifest.json',
    './assets/notes.png'
];

self.addEventListener('install', (event) => {
    console.log('service worker: installiere und cache App-shell');
    event.waituntil(
        caches.open(CACHE_NAME).then(cache =>{
            console.log('caching App-Shell Dateien');
            return cache.addAll(APP_SHELL);
        })
        .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    console.log('Service Worker: Aktiviert');
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cache => {
                    if (cache !== CACHE_NAME) {
                        console.log('Lösche alten Cache:', cache);
                        return caches.delete(cache);
                    }
                })
            );
        }).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    // Nur GET-Requests cachen
    if (event.request.method !== 'GET') return;

    const request = event.request;
    const url = new URL(request.url);

    // Für Seiten-Navigation (URL im Browser)
if (request.mode === 'navigate') {
    event.respondWith((async () => {
        try {
            // Versuche Netzwerk...
            const network = await fetch(request);
            return network;
        } catch {
            // Fallback: offline.html
            const cache = await caches.open(CACHE_NAME);
            const cached = await cache.match('./index.html');  // Erst normale App versuchen
            return cached || cache.match('./offline.html');    // Dann Fallback
        }
    })());
    return;
}

       if (url.origin === self.location.origin) {
        event.respondWith(
            caches.match(request)
                .then(cachedResponse => {
                    // Cache zuerst (schnell)
                    if (cachedResponse) {
                        return cachedResponse;
                    }
                    
                    // Dann Netzwerk (und cache für nächstes Mal)
                    return fetch(request)
                        .then(networkResponse => {
                            const responseClone = networkResponse.clone();
                            caches.open(CACHE_NAME)
                                .then(cache => cache.put(request, responseClone));
                            return networkResponse;
                        })
                        .catch(error => {
                            console.log('Fetch fehlgeschlagen:', error);
                            // Optional: Für Bilder/Assets könnte man hier Fallback-Icons liefern
                        });
                })
        );
    }
});