// Offline support: the app shell is cached; Supabase calls always go to the network.
const VERSION = 'bubu-v29';
const SHELL = [
  './', './index.html', './styles.css', './config.js', './app.js', './store.js', './i18n.js', './util.js', './ai.js',
  './art.js', './art/fluent.js', './course.js', './course/b1-kk.js', './course/b1-ru.js', './course/core.js', './course/extra.js',
  './course/en-eco-1.js', './course/en-eco-2.js', './course/en-eco-3.js', './course/en-eco-4.js', './course/en-eco-5.js', './course/en-edu-1.js', './course/en-edu-2.js', './course/en-edu-3.js', './course/en-index.js', './course/en-swear.js', './course/en-talk-1.js', './course/en-talk-2.js', './course/en-tenses.js',
  './course/en-marks.js', './course/en-swear-2.js', './course/en-swear-3.js', './course/en-phrasal-1.js', './course/en-phrasal-2.js', './course/en-phrasal-3.js', './course/en-phrasal-4.js', './course/en-daily-1.js', './course/en-daily-2.js', './course/en-fixed-1.js', './course/en-fixed-2.js', './course/en-writing-1.js', './course/en-writing-2.js', './course/en-writing-3.js', './course/en-sense-1.js', './course/en-time-1.js', './course/en-gap-1.js', './course/en-gap-2.js', './course/en-verbs-1.js', './course/en-verbs-2.js', './course/en-favor-1.js', './course/en-everyday-1.js', './course/en-everyday-2.js', './course/en-everyday-3.js', './course/en-everyday-4.js', './course/en-writing-4.js', './course/en-rules-1.js', './course/en-rules-2.js', './course/en-road-1.js', './course/en-field-1.js', './art/time.js', './course/en-news-1.js', './course/en-news-2.js', './course/en-news-3.js', './course/en-news-4.js', './course/en-have-1.js', './course/en-fine-1.js', './course/en-fine-2.js', './course/en-idioms-1.js', './course/en-more-1.js', './course/en-more-2.js', './course/en-more-3.js', './art/food.js', './course/en-food-1.js', './course/en-easy.js', './course/en-diff-1.js', './course/en-diff-2.js',
  './course/more-kk.js', './course/more-ru.js', './course/pics.js', './course/ps-kk-1.js', './course/ps-kk-2.js', './course/ps-ru-1.js',
  './course/ps-ru-2.js', './course/tr-kk-a.js', './course/tr-kk-b.js', './course/tr-ru-a.js', './course/tr-ru-b.js', './course/zh-kk.js', './course/zh-ru.js',
  './course/x-kk-1.js', './course/x-kk-2.js', './course/x-kk-3.js', './course/x-kk-4.js', './course/x-ru-1.js', './course/x-ru-2.js',
  './course/x-ru-3.js', './course/x-ru-4.js', './course/x-kk-5.js', './course/x-kk-6.js', './course/x-kk-7.js', './course/x-kk-8.js', './course/x-ru-5.js', './course/x-ru-6.js', './course/x-ru-7.js', './course/x-ru-8.js', './gloss-kk.js', './gloss-ru.js', './lesson.js', './kkgram.js', './kk-clear.js', './reader.js', './books.js', './fx.js', './books-kk.js', './books-ru.js', './books-eco.js', './books-edu.js', './facts.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './art/logo.webp', './art/wordmark.webp', './art/bubu-angry.webp',
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== 'bubu-audio-6').map((k) => caches.delete(k)))).then(() => self.clients.claim()),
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

// Daily reminder from the "remind" function: show it even when the app is closed; a tap opens Bubu.
self.addEventListener('push', (e) => {
  let d = {};
  try {
    d = e.data ? e.data.json() : {};
  } catch {
    d = { body: e.data ? e.data.text() : '' };
  }
  e.waitUntil(
    self.registration.showNotification(d.title || 'Bubu', {
      body: d.body || '',
      icon: d.icon || './icons/icon-192.png',
      badge: './icons/icon-192.png',
      tag: d.tag || 'bubu-daily',
      data: { url: d.url || './' },
    }),
  );
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((wins) => {
      const w = wins.find((c) => 'focus' in c);
      return w ? w.focus() : self.clients.openWindow(e.notification.data?.url || './');
    }),
  );
});
