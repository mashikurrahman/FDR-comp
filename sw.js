/**
 * Finance BD — Service Worker
 * Enables offline support and PWA installation
 */
const CACHE_NAME = 'financebd-v1';
const CORE_ASSETS = [
    '/',
    '/index.html',
    '/dps.html',
    '/savings-goal.html',
    '/net-worth.html',
    '/fdr-ladder.html',
    '/emi.html',
    '/tax.html',
    '/cards.html',
    '/budget.html',
    '/personal-loan.html',
    '/home-loan.html',
    '/car-loan.html',
    '/style.css',
    '/script.js',
    '/data.js',
    '/theme.js',
    '/lead-modal.js',
    '/tax.js',
    '/emi.js',
    '/manifest.json',
];

// Install — cache core assets
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(CORE_ASSETS);
        }).then(() => self.skipWaiting())
    );
});

// Activate — clear old caches
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
        ).then(() => self.clients.claim())
    );
});

// Fetch — cache-first for assets, network-first for data
self.addEventListener('fetch', (event) => {
    const url = new URL(event.request.url);

    // Skip cross-origin (CDN fonts, lucide, chart.js)
    if (url.origin !== location.origin) return;

    event.respondWith(
        caches.match(event.request).then(cached => {
            if (cached) return cached;
            return fetch(event.request).then(response => {
                if (response.ok) {
                    const clone = response.clone();
                    caches.open(CACHE_NAME).then(c => c.put(event.request, clone));
                }
                return response;
            }).catch(() => {
                // Offline fallback — return the main page
                if (event.request.destination === 'document') {
                    return caches.match('/index.html');
                }
            });
        })
    );
});
