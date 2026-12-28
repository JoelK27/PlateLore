// PlateLore: Offline-Cache. Bei jeder neuen Version VERSION erhöhen.
const VERSION = 'plate-lore-v13';
// Neue Dateien hier eintragen, sonst fehlen sie offline.
const CORE = [
  './',
  './data/equipment.js',
  './data/exercises.js',
  './data/heroes.js',
  './data/muscle-shapes.js',
  './data/plans.js',
  './data/synonyms.js',
  './data/themes.js',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './index.html',
  './manifest.json',
  './src/css/base.css',
  './src/css/pages.css',
  './src/css/start.css',
  './src/css/themes.css',
  './src/css/workout.css',
  './src/fonts/archivo.woff2',
  './src/fonts/anton.woff2',
  './src/fonts/bangers.woff2',
  './src/fonts/cinzel-decorative.woff2',
  './src/fonts/orbitron.woff2',
  './src/fonts/permanent-marker.woff2',
  './src/fonts/pirata-one.woff2',
  './src/js/actions.js',
  './src/js/backup.js',
  './src/js/supersets.js',
  './src/js/theme.js',
  './src/js/theme-image.js',
  './src/js/components/body-map.js',
  './src/js/components/chart.js',
  './src/js/components/heroes.js',
  './src/js/components/icons.js',
  './src/js/components/plates.js',
  './src/js/components/scenes.js',
  './src/js/components/toast.js',
  './src/js/device.js',
  './src/js/exercises.js',
  './src/js/main.js',
  './src/js/plan.js',
  './src/js/render.js',
  './src/js/short-workout.js',
  './src/js/state.js',
  './src/js/stats.js',
  './src/js/utils.js',
  './src/js/views/library.js',
  './src/js/views/crop.js',
  './src/js/views/design.js',
  './src/js/views/hero.js',
  './src/js/views/plan.js',
  './src/js/views/progress.js',
  './src/js/views/start.js',
  './src/js/views/workout.js',
];
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches
      .open(VERSION)
      .then((c) => c.addAll(CORE.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((ks) =>
        Promise.all(
          ks.filter((k) => /^(gym|plate-lore)-/.test(k) && k !== VERSION).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});
// Alles aus einem Guss aus dem Cache: startet sofort, auch bei schlechtem Empfang im Studio.
// Neue Versionen kommen über eine geänderte sw.js und sind beim nächsten Öffnen da.
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    caches
      .open(VERSION)
      .then((c) => c.match(r.mode === 'navigate' ? './index.html' : r, { ignoreSearch: true }))
      .then((h) => h || fetch(r)),
  );
});
