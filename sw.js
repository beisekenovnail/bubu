// Offline support: the app shell is cached; Supabase calls always go to the network.
const VERSION = 'bubu-v9';
const SHELL = [
  './', './index.html', './styles.css', './config.js', './app.js', './store.js', './i18n.js', './util.js', './ai.js',
  './art.js', './art/fluent.js', './course.js', './course/b1-kk.js', './course/b1-ru.js', './course/core.js', './course/extra.js',
  './course/more-kk.js', './course/more-ru.js', './course/pics.js', './course/ps-kk-1.js', './course/ps-kk-2.js', './course/ps-ru-1.js',
  './course/ps-ru-2.js', './course/tr-kk-a.js', './course/tr-kk-b.js', './course/tr-ru-a.js', './course/tr-ru-b.js',
  './course/x-kk-1.js', './course/x-kk-2.js', './course/x-kk-3.js', './course/x-kk-4.js', './course/x-ru-1.js', './course/x-ru-2.js',
  './course/x-ru-3.js', './course/x-ru-4.js', './course/x-kk-5.js', './course/x-kk-6.js', './course/x-kk-7.js', './course/x-kk-8.js', './course/x-ru-5.js', './course/x-ru-6.js', './course/x-ru-7.js', './course/x-ru-8.js', './gloss-kk.js', './gloss-ru.js', './lesson.js', './reader.js', './books.js', './books-kk.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './art/logo.webp', './art/wordmark.webp',
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== 'bubu-audio').map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.hostname.endsWith('supabase.co')) return;
  // voice clips are cached by the app itself (util.js), in their own cache that outlives versions
  if (url.pathname.includes('/audio/')) return;
  // Network first, so updates arrive right away; the cache when offline.
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })),
  );
});
