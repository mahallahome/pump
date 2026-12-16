/* بمب (Pump) service worker — offline app shell */
var CACHE = 'pump-v361b';
var SHELL = [
'./',
'v293-navfix.js?v=293',
'v289-errhook.js?v=289',
'v64-hits.js?v=290',
'app278-rest.js?v=325',
'v72-meals-more.js?v=152',
'og-cover.jpg',
'manifest.webmanifest',
'favicon-tab.png',
'apple-touch-icon.png',
'hero-gym.jpg',
'bundle-1.js?v=325',
'bundle-2.js?v=325',
'bundle-3.js?v=250',
'bundle-4.js?v=289',
'v73-pay.js?v=152',
'v87-en-names.js?v=250',
'v104-coach.js?v=325',
'sw.js',
'v296-neterr.js?v=325',
'v308-member-code.js?v=325',
'v319-onb-signup.js?v=325',
'v324-signup-delegate.js?v=325',
'img/dish-chicken.jpg',
'img/dish-shish.jpg',
'img/dish-beef.jpg',
'img/dish-turkey.jpg',
'img/dish-tuna.jpg',
'img/dish-eggs.jpg',
'icon-192.png',
'icon-512.png',
'icon-maskable-512.png'
];

var shellByPath = new Map(SHELL.map(function(ref) {
  var u = new URL(ref, self.registration.scope);
  return [u.pathname, u.href];
}));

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
      fetch(e.request, {cache:"no-store"}).then(function(res) {
        return res;
      }).catch(function() { return caches.open(CACHE).then(function(c) { return c.match('./'); }); })
    );
    return;
  }
  /* Match versioned shell assets exactly. An old tab may keep using its old
     URLs during an update; never put those URLs into the current shell cache. */
  var shellURL = shellByPath.get(url.pathname);
  if (shellURL && shellURL !== url.href) return;
  /* Same-origin assets: stale-while-revalidate. */
  e.respondWith(
    caches.open(CACHE).then(function(c) { return c.match(e.request); }).then(function(hit) {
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
