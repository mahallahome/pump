/* v288-errhook.js — سجل أخطاء السيرفر (5xx) عشان نعرف أي طلب بيفشل وامتى.
   بيسجل: المسار بعد التنظيف، الكود، النوع (GET/POST)، وقت الحدوث، ورقم البيلد.
   مفيش أي بيانات شخصية: مفيش رسالة خطأ، مفيش نص، مفيش إيميل ولا آي بي ولا معرّف مستخدم،
   وأي مقطع في المسار شكله معرّف (UUID أو رقم طويل) بيتبدل بـ:id، وأي حاجة بعد
   /object/ في مسارات التخزين بتتشال. لو الجدول أو الشبكة وقعوا بيسكت خالص. */
(function () {
  'use strict';
  if (window.__pumpErrHook) return;
  window.__pumpErrHook = 1;

  var TABLE = '/rest/v1/app_errors';
  var MAX_PER_PAGE = 5;      /* نفس المسار والكود: 5 مرات في الجلسة وبعدها نسكت */
  var MAX_ROWS = 40;         /* سقف صف لكل تحميل */
  var sent = {};
  var seen = 0;

  var UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  var ID_RE = /^[0-9a-f]{16,}$/i;          /* ULID/hex ids */
  var NUM_RE = /^\d{6,}$/;                 /* long numeric ids */
  var JWT_RE = /^eyJ[A-Za-z0-9_-]{6,}/;    /* a raw token in the path */

  function cfg() {
    try { return (typeof GCFG !== 'undefined' && GCFG && GCFG.url) ? GCFG : null; } catch (e) { return null; }
  }
  function build() {
    try { return (window.PUMP_BUILD || (document.querySelector('script[src*="bundle-1.js?v="]') || {}).src || '').replace(/.*v=/, '').slice(0, 12); } catch (e) { return ''; }
  }

  /* المسار اللي بيتسجل: من غير دومين، من غير query، من غير أي معرّف */
  function cleanPath(u) {
    var s = (typeof u === 'string') ? u : ((u && u.url) || '');
    s = String(s);
    var i = s.indexOf('://');
    if (i >= 0) s = s.slice(s.indexOf('/', i + 3));
    s = s.split('?')[0].split('#')[0];
    /* التخزين: /storage/v1/object/<bucket>/<user-id>/<file> — كل اللي بعد object بيتشال */
    s = s.replace(/(\/storage\/v1\/object\/)[\s\S]*$/, '$1:path');
    var parts = s.split('/');
    for (var k = 0; k < parts.length; k++) {
      var p = parts[k];
      if (!p) continue;
      if (UUID_RE.test(p) || ID_RE.test(p) || NUM_RE.test(p) || JWT_RE.test(p)) parts[k] = ':id';
    }
    s = parts.join('/');
    return s.slice(0, 160);
  }

  function log(path, status, method) {
    var c = cfg();
    if (!c || !c.anon) return;
    if (path.indexOf('app_errors') > -1) return;      /* never log the logger */
    var k = path + '|' + status;
    sent[k] = (sent[k] || 0) + 1;
    if (sent[k] > MAX_PER_PAGE) return;
    if (seen++ > MAX_ROWS) return;
    var body = { path: path, status: status, method: String(method || 'GET').slice(0, 8), build: build() };
    try {
      window.__pumpOrigFetch(c.url + TABLE, {
        method: 'POST',
        headers: { apikey: c.anon, Authorization: 'Bearer ' + (c.anon || ''), 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify(body),
        keepalive: true
      }).catch(function () {});
    } catch (e) {}
  }

  if (typeof window.fetch === 'function' && !window.__pumpOrigFetch) {
    window.__pumpOrigFetch = window.fetch;
    window.fetch = function (u, o) {
      var m = (o && o.method) || 'GET';
      var r = window.__pumpOrigFetch.apply(this, arguments);
      try {
        r.then(function (res) {
          try { if (res && res.status >= 500) log(cleanPath(u), res.status, m); } catch (e) {}
        }, function () {});
      } catch (e) {}
      return r;
    };
  }
  /* للمراجعة من الاختبارات */
  window.__pumpErrClean = cleanPath;
})();
