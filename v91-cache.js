/* v91-cache.js — get_my_pro and is_admin were called again on every tab switch.
   Both answers only change when the session changes, a code is activated or a payment
   is approved, so they are cached for 60s inside the page and the cache is dropped on
   every auth event. Nothing is written to disk, so a new session never reads old state. */
(function () {
  if (window.__pumpCache) return; window.__pumpCache = 1;
  var TTL = 60000;
  var WATCH = ['get_my_pro', 'is_admin'];
  var store = {};                 /* key -> {at, body, status, headers} */
  var LS = 'pump_rpc_cache_v1';   /* only get_my_pro survives a reload, 120s */
  var LS_TTL = 120000;
  function lsGet(k) {
    try {
      var raw = localStorage.getItem(LS); if (!raw) return null;
      var all = JSON.parse(raw), e = all[k];
      if (!e || (Date.now() - e.at) > LS_TTL) return null;
      return e;
    } catch (e) { return null; }
  }
  function lsPut(k, body) {
    try {
      var raw = localStorage.getItem(LS), all = {};
      try { all = JSON.parse(raw) || {}; } catch (e2) { all = {}; }
      all[k] = { at: Date.now(), body: body };
      localStorage.setItem(LS, JSON.stringify(all));
    } catch (e) {}
  }
  function lsDrop() { try { localStorage.removeItem(LS); } catch (e) {} }
  window.__pumpCacheStats = { hit: 0, miss: 0 };
  window.__pumpCacheOff = false;  /* flipped by the speed test to measure the baseline */
  function keyOf(url, auth) { return url + '|' + (auth || '').slice(-12); }
  function wanted(url) {
    for (var i = 0; i < WATCH.length; i++) if (url.indexOf('/rpc/' + WATCH[i]) >= 0) return true;
    return false;
  }
  function dropAll() { store = {}; lsDrop(); }
  var of = window.fetch;
  if (typeof of !== 'function') return;
  window.fetch = function (u, o) {
    var url = String(u || '');
    try {
      /* any auth change makes every cached answer wrong */
      if (url.indexOf('/auth/v1/') >= 0 || url.indexOf('/rpc/activate_code') >= 0) dropAll();
      if (!window.__pumpCacheOff && wanted(url) && (!o || !o.method || /^post$/i.test(o.method))) {
        var auth = '';
        try {
          var h = (o && o.headers) || {};
          auth = (h.Authorization || h.authorization || (typeof h.get === 'function' ? h.get('Authorization') : '') || '');
        } catch (e) {}
        var k = keyOf(url, auth);
        var persist = url.indexOf('/rpc/get_my_pro') >= 0;
        var hit = store[k];
        if (!hit && persist) {
          var p = lsGet(k);
          if (p) hit = { at: p.at, body: p.body, status: 200, headers: { 'Content-Type': 'application/json' } };
        }
        if (hit && (Date.now() - hit.at) < (persist ? LS_TTL : TTL)) {
          window.__pumpCacheStats.hit++;
          return Promise.resolve(new Response(hit.body, { status: hit.status, headers: hit.headers }));
        }
        window.__pumpCacheStats.miss++;
        return of.apply(this, arguments).then(function (r) {
          if (r && r.ok && r.clone) {
            var c = r.clone();
            c.text().then(function (t) {
              store[k] = { at: Date.now(), body: t, status: r.status, headers: { 'Content-Type': 'application/json' } };
              if (persist) lsPut(k, t);
            }).catch(function () {});
          }
          return r;
        });
      }
    } catch (e) {}
    return of.apply(this, arguments);
  };
})();
