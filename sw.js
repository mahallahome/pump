/* بمب (Pump) service worker — offline app shell */
var CACHE = 'pump-v2';
var SHELL = [
  './',
  'index.html',
  'v29-1.js', 'v29-2.js', 'v29-3.js', 'v29-4.js', 'v29-5.js',
  'v30-log.js', 'v31-progress.js', 'v32-gym.js', 'v33-ramadan.js',
  'v34-shop.js', 'v35-challenge.js', 'v36-share.js', 'v38-plateau.js',
  'v39-exlib.js', 'v40-live.js',
  'v41-reminders.js', 'v42-weekly.js', 'v43-planbuilder.js', 'v44-badges.js',
  'v45-smart.js', 'v46-checkin.js', 'v47-meals.js', 'v48-meals-me.js', 'v49-meals-more.js',
  'v50-meals-1000.js', 'meals-2.js', 'v52-weekfix.js', 'v53-figfix.js', 'v54-doctor.js', 'v55-authfix.js', 'v56-polish.js', 'v57-reset.js', 'v58-account.js', 'v59-ring.js',
    'v60-name.js', 'v62-moved.js',
  'hero-gym.jpg',
  'manifest.webmanifest',
  'icon-192.png', 'favicon-tab.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'
];

self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open(CACHE).then(function(c) { return c.addAll(SHELL); }).then(function() { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(keys.map(function(k) { return (k === CACHE || k.indexOf('pump-') !== 0) ? null : caches.delete(k); }));
    }).then(function() { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(e) {
  var url = new URL(e.request.url);
  /* only same-origin GET; Supabase and fonts go straight to network */
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  /* Google Fonts CSS: stale-while-revalidate so offline keeps fonts cached */
  e.respondWith(
    caches.match(e.request, { ignoreSearch: e.request.mode === 'navigate' || url.pathname.endsWith('index.html') || url.pathname === '/' }).then(function(hit) {
      var net = fetch(e.request).then(function(res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function(c) { c.put(e.request, copy); });
        }
        return res;
      }).catch(function() { return hit; });
      return hit || net;
    })
  );
});
