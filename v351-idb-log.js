/* v351-idb-log.js — السجل (التمرين/الوزن/القياسات/المية/التشيك-إن) بقى متخزّن في IndexedDB
   بدل localStorage (سقف localStorage ~٥ ميجا، وعضو بعد سنتين ممكن يوصله فيفقد القدرة على الحفظ).
   الطريقة: طبقة واحدة فوق localStorage للقراءة/الكتابة — الكود القديم كله بيفضل يقرا ويكتب
   بنفس الطريقة، بس القيمة بتيجي من الكاش في الذاكرة (متغذّي من IDB) والكتابة بتروح لـIDB.
   الهجرة: أول تشغيل، أي بيانات سجل موجودة في localStorage بتتنقل لـIDB وتتمسح من localStorage.
   الصور لسه ممنوعة من المزامنة (v344) — ده تخزين محلي بس. */
(function () {
  'use strict';
  if (window.__pump351) return; window.__pump351 = 1;
  var KEYS = ['gymawi_log', 'gymawi_prog', 'gymawi_h', 'gymawi_checkin', 'gymawi_water'];
  function isLog(k) { return KEYS.indexOf(k) > -1; }
  var cache = Object.create(null);
  var LS = null;
  try { LS = window.localStorage; } catch (e) { return; }

  /* ١) كاش مبدئي متزامن من localStorage (قبل الهجرة) */
  for (var i = 0; i < KEYS.length; i++) {
    try { var v = LS.getItem(KEYS[i]); if (typeof v === 'string' && v) cache[KEYS[i]] = v; } catch (e) {}
  }

  var proto = Object.getPrototypeOf(LS) || window.Storage.prototype;
  var _get = proto.getItem, _set = proto.setItem, _rem = proto.removeItem;

  proto.getItem = function (k) {
    if (this === LS && isLog(k)) return Object.prototype.hasOwnProperty.call(cache, k) ? cache[k] : null;
    return _get.call(this, k);
  };
  proto.setItem = function (k, val) {
    if (this === LS && isLog(k)) {
      cache[k] = String(val);
      queue(k);
      try { _set.call(LS, k, String(val)); } catch (e) { /* الكوتا خلصت: IDB هو اللي شايل */ }
      return;
    }
    return _set.call(this, k, val);
  };
  proto.removeItem = function (k) {
    if (this === LS && isLog(k)) { delete cache[k]; queue(k); try { _rem.call(LS, k); } catch (e) {} return; }
    return _rem.call(this, k);
  };
  try { window.__pumpLogKeys = KEYS.slice(); } catch (e) {}

  /* ٢) IndexedDB */
  var db = null, pending = {};
  function open(cb) {
    try {
      var rq = indexedDB.open('pump_log', 1);
      rq.onupgradeneeded = function () { try { rq.result.createObjectStore('kv'); } catch (e) {} };
      rq.onsuccess = function () { db = rq.result; cb(); };
      rq.onerror = function () { cb(); };
    } catch (e) { cb(); }
  }
  function put(k) {
    if (!db || !Object.prototype.hasOwnProperty.call(cache, k)) return;
    try { var tx = db.transaction('kv', 'readwrite'); tx.objectStore('kv').put(cache[k], k); } catch (e) {}
  }
  function queue(k) {
    clearTimeout(pending[k]);
    pending[k] = setTimeout(function () { put(k); }, 400);
  }
  function hydrate() {
    if (!db) return;
    try {
      var tx = db.transaction('kv', 'readonly'), st = tx.objectStore('kv');
      var rq = st.openCursor();
      rq.onsuccess = function () {
        var cur = rq.result;
        if (cur) {
          var k = cur.key;
          if (isLog(k) && typeof cur.value === 'string' && !cache[k]) {
            cache[k] = cur.value;
            try { _set.call(LS, k, cur.value); } catch (e) {}
          }
          cur.continue();
          return;
        }
        /* ٣) الهجرة: امسح السجل من localStorage بعد ما بقى في IDB */
        for (var i = 0; i < KEYS.length; i++) {
          var key = KEYS[i];
          if (Object.prototype.hasOwnProperty.call(cache, key)) {
            put(key);
            try { _rem.call(LS, key); } catch (e) {}
          }
        }
        try { window.dispatchEvent(new Event('pump-log-ready')); } catch (e) {}
      };
    } catch (e) {}
  }
  open(hydrate);
})();
