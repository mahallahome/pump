/* بمب (Pump) service worker — offline app shell */
var CACHE = 'pump-v31';
var SHELL = [
  './',
  'index.html',
  'v29-1.js', 'v29-2.js', 'v29-3.js', 'v29-4.js', 'v29-5.js',
  'v30-log.js', 'v31-progress.js', 'v32-gym.js', 'v33-ramadan.js',
  'v34-shop.js', 'v35-challenge.js', 'v36-share.js', 'v38-plateau.js',
  'v39-exlib.js', 'v40-live.js',
  'v41-reminders.js', 'v42-weekly.js', 'v43-planbuilder.js', 'v44-badges.js',
  'v45-smart.js', 'v46-checkin.js', 'v47-meals.js', 'v48-meals-me.js', 'v49-meals-more.js',
  'v50-meals-1000.js', 'meals-1.js', 'meals-2.js', 'v52-weekfix.js', 'v53-figfix.js', 'v54-doctor.js', 'v55-authfix.js', 'v56-polish.js', 'v57-reset.js', 'v58-account.js', 'v63-chpw.js', 'v64-hits.js', 'v67-proverify.js', 'v71-theme-b.js', 'v74-track.js', 'v75-update.js', 'v76-install.js', 'v72-meals-more.js', 'v73-pay.js', 'v65-meals-ready.js', 'v59-ring.js', 'v61-push.js',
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
  /* version.json must always come from the network, never from a cache */
  if (url.pathname.endsWith('version.json')) return;
  /* the page itself is network-first so one refresh shows a new build */
  if (e.request.mode === 'navigate' || url.pathname.endsWith('index.html') || url.pathname === '/') {
    e.respondWith(
      fetch(e.request).then(function(res) {
        if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function(c) { c.put(e.request, copy); }); }
        return res;
      }).catch(function() { return caches.match(e.request, { ignoreSearch: true }).then(function(h) { return h || caches.match('index.html'); }); })
    );
    return;
  }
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
/* closed-app reminders: show what the relay delivers */
self.addEventListener('push', function(e) {
  var t = 'Pump', b = '', tag = 'pump-reminder', del = false;
  try {
    var j = e.data ? e.data.json() : null;
    if (j && j.title) { t = String(j.title).slice(0, 80); b = String(j.body || '').slice(0, 200); tag = String(j.tag || tag).slice(0, 40); }      /* our own server */
    else if (j && j.message && j.message.event === 'message_delete') del = true;                                                              /* ntfy cancel notice */
    else if (j && j.event === 'message' && j.message) { t = String(j.message.title || 'Pump').slice(0, 80); b = String(j.message.message || '').slice(0, 200); } /* ntfy message */
  } catch (x) {}
  /* a push must always show something; a cancel notice shows and closes at once */
  e.waitUntil(self.registration.showNotification(t, { body: b, icon: 'icon-192.png', badge: 'icon-192.png', dir: 'rtl', lang: 'ar', tag: del ? 'pump-cancel' : tag })
    .then(function() { return del ? self.registration.getNotifications({ tag: 'pump-cancel' }).then(function(l) { l.forEach(function(n) { n.close(); }); }) : null; }));
});
self.addEventListener('notificationclick', function(e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(cs) {
    for (var i = 0; i < cs.length; i++) { if ('focus' in cs[i]) return cs[i].focus(); }
    return self.clients.openWindow('./');
  }));
});
