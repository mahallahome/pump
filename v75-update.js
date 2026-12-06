/* v75-update.js — يخلي أي تحديث يوصل بمجرد refresh.
   بيقرا version.json (من غير كاش) أول ما التطبيق يفتح، ولما يرجع من الخلفية،
   وكل دقيقة وهو مفتوح. لو رقم النسخة اتغير: بيمسح الكاش ويعيد التحميل لوحده. */
(function () {
  'use strict';
  if (window.__pumpUpdate) return; window.__pumpUpdate = 1;
  var BUILD = null, busy = false, POLL = 60000;

  function clearAndReload() {
    var n = 0;
    try { n = +(sessionStorage.getItem('pump_reloads') || 0); } catch (e) {}
    if (n >= 3) return;                                  /* حماية من حلقة إعادة تحميل */
    try { sessionStorage.setItem('pump_reloads', n + 1); } catch (e) {}
    function go() { try { location.reload(); } catch (e) {} }
    if (window.caches && caches.keys) {
      caches.keys().then(function (ks) {
        return Promise.all(ks.map(function (k) { return caches.delete(k); }));
      }).then(go, go);
    } else { go(); }
  }

  function check(first) {
    if (busy) return; busy = true;
    var u = 'version.json?t=' + Date.now();
    fetch(u, { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        busy = false;
        if (!j || j.build == null) return;
        var b = String(j.build);
        if (BUILD === null) {
          BUILD = b;
          try { sessionStorage.setItem('pump_build', b); } catch (e) {}
          return;
        }
        if (b !== BUILD) { BUILD = b; clearAndReload(); }
      })
      .catch(function () { busy = false; });
  }

  function tick() { if (document.visibilityState !== 'hidden') check(); }

  window.addEventListener('load', function () {
    setTimeout(function () { check(true); }, 800);
    setTimeout(function () { try { sessionStorage.setItem('pump_reloads', '0'); } catch (e) {} }, 12000);
  });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') check(); });
  window.addEventListener('pageshow', function (e) { if (e.persisted) check(); });
  window.addEventListener('focus', function () { check(); });
  setInterval(tick, POLL);
})();
