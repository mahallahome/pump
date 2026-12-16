/* v75-update.js — يخلي أي تحديث يوصل بمجرد refresh.
   بيقرا version.json (من غير كاش) أول ما التطبيق يفتح، ولما يرجع من الخلفية،
   وكل دقيقة وهو مفتوح. لو رقم النسخة اتغير: بيمسح الكاش ويعيد التحميل لوحده. */
(function () {
  'use strict';
  if (window.__pumpUpdate) return; window.__pumpUpdate = 1;
  var embedded = document.querySelector('meta[name="pump-build"]');
  var BUILD = embedded && embedded.content ? embedded.content : null;
  var busy = false, POLL = 60000;
  function reloadInto(build) {
    var key = 'pump_reload_target_' + build;
    try {
      if (Number(sessionStorage.getItem(key) || 0) > Date.now() - 30000) return;
      sessionStorage.setItem(key, String(Date.now()));
    } catch (e) {}
    var u = new URL(location.href);
    u.searchParams.set('pump_build', build);
    location.replace(u.href);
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
        if (b !== BUILD && Number(b) > Number(BUILD)) reloadInto(b);
      })
      .catch(function () { busy = false; });
  }

  function tick() { if (document.visibilityState !== 'hidden') check(); }

  window.addEventListener('load', function () {
    setTimeout(function () { check(true); }, 800);
  });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') check(); });
  window.addEventListener('pageshow', function (e) { if (e.persisted) check(); });
  window.addEventListener('focus', function () { check(); });
  setInterval(tick, POLL);
})();
