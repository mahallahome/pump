/* بمب (Pump) service worker — offline app shell */
var CACHE = 'pump-v77a';
var SHELL = [
  './',
  'index.html',
  'v29-1.js?v=34', 'v29-2.js?v=34', 'v29-3.js?v=76', 'v29-4.js?v=34', 'v29-5.js?v=76',
  'v30-log.js?v=34', 'v31-progress.js?v=34', 'v32-gym.js?v=34', 'v33-ramadan.js?v=34',
  'v34-shop.js?v=34', 'v35-challenge.js?v=34', 'v36-share.js?v=34', 'v38-plateau.js?v=34',
  'v39-exlib.js?v=76', 'v40-live.js?v=34',
  'v41-reminders.js?v=34', 'v42-weekly.js?v=34', 'v43-planbuilder.js?v=34', 'v44-badges.js?v=34',
  'v45-smart.js?v=34', 'v46-checkin.js?v=34', 'v47-meals.js?v=34', 'v48-meals-me.js?v=34', 'v49-meals-more.js?v=34',
  'v50-meals-1000.js?v=34', 'meals-1.js?v=34', 'meals-2.js?v=34', 'v52-weekfix.js?v=34', 'v53-figfix.js?v=34', 'v54-doctor.js?v=77', 'v55-authfix.js?v=34', 'v56-polish.js?v=34', 'v57-reset.js?v=34', 'v58-account.js?v=34', 'v63-chpw.js?v=34', 'v64-hits.js?v=34', 'v67-proverify.js?v=34', 'v71-theme-b.js?v=74', 'v74-track.js?v=34', 'v75-update.js?v=34', 'v76-install.js?v=34', 'v77-intro.js?v=34', 'v72-meals-more.js?v=34', 'v73-pay.js?v=34', 'v78-price.js', 'v79-recover.js', 'v80-failog.js', 'v81-trial.js', 'v82-fixes.js', 'v83-pwfull.js?v=74', 'v84-i18n.js', 'v85-fixes2.js', 'v88-weekly.js?v=50','v86-lang-fix.js?v=49', 'v87-en-names.js?v=49', 'v65-meals-ready.js?v=34', 'v59-ring.js?v=34', 'v61-push.js?v=34',
    'v60-name.js?v=34', 'v62-moved.js?v=34',
  'v97-extra-foods.js?v=60', 'v98-signup.js?v=64', 'v99-backup.js?v=66', 'v100-en-clean.js?v=69', 'v101-cloud-backup.js?v=69', 'v102-pay-watch.js?v=73', 'v103-auth-msg.js?v=70', 'v104-coach.js?v=77', 'v104-onboarding.js?v=76',
  'img/dish-chicken.jpg', 'img/dish-shish.jpg', 'img/dish-beef.jpg',
  'img/dish-turkey.jpg', 'img/dish-tuna.jpg', 'img/dish-eggs.jpg',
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
