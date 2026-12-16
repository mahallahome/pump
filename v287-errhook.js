/* v287-errhook.js — سجل أخطاء السيرفر (5xx) عشان نعرف أي طلب بيفشل وامتى.
   بيسجل: المسار، الكود، النوع (GET/POST)، وقت الحدوث، ورقم البيلد. مفيش أي بيانات شخصية:
   مفيش رسالة الخطأ، مفيش نص الرسالة، مفيش إيميل ولا آي بي ولا معرّف مستخدم.
   لو الجدول مش موجود أو الشبكة وقعت، بيسكت خالص ومبيأثرش على التطبيق. */
(function () {
  'use strict';
  if (window.__pumpErrHook) return;
  window.__pumpErrHook = 1;

  var TABLE = '/rest/v1/app_errors';
  var MAX_PER_PAGE = 5;      /* نفس المسار والكود: 5 مرات في الجلسة وبعدها نسكت */
  var sent = {};
  var seen = 0;

  function cfg() {
    try { return (typeof GCFG !== 'undefined' && GCFG && GCFG.url) ? GCFG : null; } catch (e) { return null; }
  }
  function build() {
    try { return (window.PUMP_BUILD || (document.querySelector('script[src*="bundle-1.js?v="]') || {}).src || '').replace(/.*v=/, '').slice(0, 12); } catch (e) { return ''; }
  }
  function pathOf(u) {
    var s = (typeof u === 'string') ? u : ((u && u.url) || '');
    s = String(s);
    var i = s.indexOf('://');
    if (i >= 0) s = s.slice(s.indexOf('/', i + 3));
    s = s.split('?')[0].split('#')[0];
    return s.slice(0, 160);
  }
  function log(path, status, method) {
    var c = cfg();
    if (!c || !c.anon) return;
    if (path.indexOf('app_errors') > -1) return;      /* never log the logger */
    var k = path + '|' + status;
    sent[k] = (sent[k] || 0) + 1;
    if (sent[k] > MAX_PER_PAGE) return;
    if (seen++ > 40) return;                          /* hard cap per page load */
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
          try { if (res && res.status >= 500) log(pathOf(u), res.status, m); } catch (e) {}
        }, function () {});
      } catch (e) {}
      return r;
    };
  }
})();
