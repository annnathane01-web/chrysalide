/* Mon bilan et ma vision — service worker
   Pour publier une mise à jour : incrémenter VERSION ci-dessous.
   Les données (IndexedDB) ne sont jamais touchées par ce fichier. */
const VERSION = 'v32';
const APP_CACHE = 'eveil2027-app-' + VERSION;
const FONT_CACHE = 'eveil2027-polices'; // gardé d'une version à l'autre

const FONT_CSS = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Montserrat:wght@400;500;600&display=swap';

const APP_FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  './icons/chrysalide.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(APP_CACHE)
      .then((cache) => cache.addAll(APP_FILES.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => cacheFonts().catch(() => {}))
      .then(() => cacheLibs().catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

// Lecteurs PDF et Word (pour importer un bilan) : mis en cache sans bloquer l'installation
const LIB_FILES = ['./lib/pdf.min.js', './lib/pdf.worker.min.js', './lib/mammoth.browser.min.js'];
async function cacheLibs() {
  const cache = await caches.open(APP_CACHE);
  await Promise.all(LIB_FILES.map((u) => cache.match(u).then((hit) => hit || cache.add(u)).catch(() => null)));
}

// Met les polices en cache dès la première visite (sans bloquer si le réseau manque)
async function cacheFonts() {
  const cache = await caches.open(FONT_CACHE);
  if (await cache.match(FONT_CSS)) return;
  const res = await fetch(FONT_CSS, { mode: 'cors' });
  if (!res.ok) return;
  const css = await res.clone().text();
  await cache.put(FONT_CSS, res);
  const urls = [...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g)].map((m) => m[1]);
  await Promise.all(urls.map((u) => fetch(u, { mode: 'cors' })
    .then((r) => (r.ok ? cache.put(u, r) : null)).catch(() => null)));
}

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith('eveil2027-app-') && k !== APP_CACHE).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

// Délai maximum d'attente du réseau pour la page, utile quand la connexion est lente
const PAGE_TIMEOUT_MS = 3000;

function withTimeout(promise, ms) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('timeout')), ms);
    promise.then((r) => { clearTimeout(t); resolve(r); }, (e) => { clearTimeout(t); reject(e); });
  });
}

async function pageNetworkFirst(request) {
  const cache = await caches.open(APP_CACHE);
  try {
    const response = await withTimeout(fetch(request), PAGE_TIMEOUT_MS);
    if (response && response.ok) {
      cache.put('./index.html', response.clone());
    }
    return response;
  } catch (e) {
    return (await cache.match('./index.html')) || (await cache.match('./')) || Response.error();
  }
}

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(request, { ignoreSearch: cacheName === APP_CACHE });
  if (hit) return hit;
  try {
    const response = await fetch(request);
    if (response && (response.ok || response.type === 'opaque')) {
      cache.put(request, response.clone());
    }
    return response;
  } catch (e) {
    return Response.error();
  }
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  if (request.mode === 'navigate') {
    event.respondWith(pageNetworkFirst(request));
    return;
  }
  if (url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com') {
    event.respondWith(cacheFirst(request, FONT_CACHE));
    return;
  }
  if (url.origin === self.location.origin) {
    event.respondWith(cacheFirst(request, APP_CACHE));
  }
});
