/* v352-idb-log.js — بيانات العضو بقت متخزّنة تحت اسم صاحبها، والسجل في IndexedDB.
   ليه: (١) سقف localStorage ~٥ ميجا وعضو بعد سنتين ممكن يوصله فيفقد الحفظ؛
   (٢) جهاز واحد ممكن يبقى فيه أكتر من حساب — أي حد يسجّل خروج لازم التاني مايشوفش
   ولا يرفع أي حاجة من بياناته.
   الطريقة: طبقة واحدة فوق localStorage (الكود القديم كله بيفضل يقرا ويكتب بنفس الطريقة):
   • مفاتيح السجل (تمرين/وزن/قياسات/مياه/تشيك-إن) بتتخزن في IndexedDB تحت المفتاح
     u:<user-id>:<key>، والقراءة من كاش في الذاكرة بيتغذّى من IDB.
   • باقي مفاتيح بيانات العضو بتتخزن في localStorage تحت الاسم <key>@u:<user-id>.
   • مفيش حساب مسجّل = مساحة اسمها guest، وبتتنقل لحساب العضو أول ما يعمل حساب.
   • أي بيانات قديمة من غير مالك (نسخة ٣٥١ وأقدم) بتتنقل لحساب اللي مسجّل دخول وقت الفتح.
   • الصور لسه ممنوعة من المزامنة (v344) — ده تخزين محلي بس. */
(function () {
  'use strict';
  if (window.__pump352) return; window.__pump352 = 1;

  var LOG_KEYS = ['gymawi_log', 'gymawi_prog', 'gymawi_h', 'gymawi_checkin', 'gymawi_water'];
  var SESS = 'gymawi_sb';
  var GUEST = 'guest';
  var PARK = '?legacy';
  /* مفاتيح مش بيانات عضو: الجلسة، اللغة، معرّف الجهاز، كود الإحالة اللي دخل بيه،
     إشعارات اتقررت على الجهاز. دول بيفضلوا على الجهاز كله. */
  var DEVICE = {
    'gymawi_sb': 1, 'gymawi_lang': 1, 'gymawi_did': 1, 'gymawi_seen': 1,
    'gymawi_ref': 1, 'gymawi_noc': 1, 'gymawi_remind_fired': 1,
    /* إعدادات الجهاز نفسه (مش بيانات عضو) */
    'pump_install_hide': 1, 'pump_v92_reloaded': 1, 'pump_moved_seen': 1, 'pump_build': 1,
    'pump_nav_v260': 1, 'pump_rt': 1, 'pump_rt_last': 1, 'pump_rem_off': 1, 'pump_rem_hide': 1,
    'pump_intro_entered': 1, 'pump_proof_tmp': 1, 'pump_bc_map': 1
  };

  var LS = null;
  try { LS = window.localStorage; } catch (e) { return; }
  var proto = Object.getPrototypeOf(LS) || window.Storage.prototype;
  var _get = proto.getItem, _set = proto.setItem, _rem = proto.removeItem, _clr = proto.clear;

  function isLog(k) { return typeof k === 'string' && LOG_KEYS.indexOf(k) > -1; }
  function isData(k) {
    if (typeof k !== 'string' || !k) return false;
    if (k.indexOf('@u:') > -1) return false;          /* مفتاح متخزّن بالفعل */
    if (DEVICE[k] || isLog(k)) return false;
    if (k.indexOf('pump_reload_target_') === 0) return false;
    /* v353: شات مساعد بمب (pump_assist_chat) وأي بيانات pump_ تانية تحت اسم العضو */
    return k === 'cust' || k.indexOf('gymawi') === 0 || k.indexOf('pump_') === 0;
  }

  /* ---------- ١) صاحب البيانات ---------- */
  function uidOf(tok) {
    try {
      var p = String(tok).split('.')[1];
      if (!p) return '';
      p = p.replace(/-/g, '+').replace(/_/g, '/');
      while (p.length % 4) p += '=';
      var o = JSON.parse(atob(p));
      return (o && o.sub) ? String(o.sub) : '';
    } catch (e) { return ''; }
  }
  function readUid() {
    var raw = '';
    try { raw = _get.call(LS, SESS) || ''; } catch (e) {}
    if (!raw) return GUEST;
    var s = null;
    try { s = JSON.parse(raw); } catch (e) { s = null; }
    var tok = s && (s.t || s.access_token);
    if (!tok) return GUEST;
    return uidOf(tok) || GUEST;
  }

  var rev = 0;                 /* v359: عدّاد تغييرات السجل — يمنع سيريالايز ٩ ميجا كل ثانيتين */
  var uid = readUid();
  var bootUid = uid;
  var sawAccount = uid !== GUEST;
  var guestDirty = false;
  var noReload = 0, reloading = 0;

  /* ---------- ٢) IndexedDB للسجل ---------- */
  var db = null, mode = 'idb', ready = false;
  var cache = Object.create(null);
  var pending = Object.create(null);
  var dropPrefix = '';

  function rowFor(u, k) { return 'u:' + u + ':' + k; }
  function putRow(row, val) {
    if (!db) return;
    try { db.transaction('kv', 'readwrite').objectStore('kv').put(val, row); } catch (e) {}
  }
  function delRow(row) {
    if (!db) return;
    try { db.transaction('kv', 'readwrite').objectStore('kv').delete(row); } catch (e) {}
  }
  function queue(row, val) {
    var p = pending[row];
    if (p) clearTimeout(p.t);
    pending[row] = { val: val, t: setTimeout(function () { flushRow(row); }, 400) };
  }
  function flushRow(row) {
    var p = pending[row];
    if (!p) return;
    clearTimeout(p.t);
    delete pending[row];
    putRow(row, p.val);
  }
  function flush() { for (var r in pending) flushRow(r); }

  function fire(name, detail) {
    try { window.dispatchEvent(new CustomEvent(name, { detail: detail || null })); }
    catch (e) { try { window.dispatchEvent(new Event(name)); } catch (e2) {} }
  }

  /* ---------- v362: سجل ضخم على الجهاز مينفعش يعلّق البوت ----------
     نص السجل أكبر من ٥٠٠ كيلو → التطبيق يشوف آخر ٣٠ يوم بس، وأي يوم فيه أكتر من
     ٦٠ تمرين بيتعرض منه أول ٦٠ مع زر «عرض الكل». الكامل بيتفضل في IDB + نسخة احتياطية. */
  var BIG = 500 * 1024, WIN = 30, DAY_MAX = 60;
  var fullRaw = null, fullObj = null, windowed = false;
  var trimmed = Object.create(null);
  try { Object.defineProperty(window, 'pumpLogBig', { get: function () { return windowed ? (fullRaw ? fullRaw.length : 0) : 0; } }); } catch (e) {}

  function fullDayKey() { try { return sessionStorage.getItem('pumpFullDay') || ''; } catch (e) { return ''; } }
  function sliceWindow(raw) {
    var o = null;
    try { o = JSON.parse(raw || '{}'); } catch (e) { return null; }
    if (!o || typeof o !== 'object') return null;
    var days = Object.keys(o).filter(function (k) { return /^\d{4}-\d{2}-\d{2}$/.test(k); }).sort();
    var keep = days.slice(Math.max(0, days.length - WIN));
    var out = {}, fd = fullDayKey(), tr = 0;
    keep.forEach(function (d) {
      var v = o[d];
      if (Array.isArray(v) && v.length > DAY_MAX && d !== fd) { trimmed[d] = v.length; out[d] = v.slice(0, DAY_MAX); tr++; }
      else out[d] = v;
    });
    return { win: JSON.stringify(out), days: days.length, kept: keep.length, trimmed: tr };
  }
  function mergeWrite(next) {
    if (!windowed) return next;
    if (fullObj === null) { try { fullObj = JSON.parse(fullRaw || '{}'); } catch (e) { fullObj = {}; } }
    var add = null;
    try { add = JSON.parse(next || '{}'); } catch (e) { add = null; }
    if (add && typeof add === 'object') {
      Object.keys(add).forEach(function (d) {
        var was = fullObj[d];
        if (trimmed[d] && Array.isArray(was) && Array.isArray(add[d]) && add[d].length <= DAY_MAX && was.length > add[d].length) return;
        fullObj[d] = add[d];
      });
      try { fullRaw = JSON.stringify(fullObj); } catch (e) {}
    }
    return fullRaw || next;      /* v363: الكامل بعد الدمج */
  }
  function showBigCard(bytes, kept, days, bigDay, bigCount) {
    if (!document.body) {           /* الطبقة بتشتغل قبل <body> — بنستنى */
      document.addEventListener('DOMContentLoaded', function () {
        setTimeout(function () { try { showBigCard(bytes, kept, days, bigDay, bigCount); } catch (e) {} }, 600);
      });
      return;
    }
    if (document.getElementById('pumpBigLog')) return;
    var mb = Math.round(bytes / 1048576 * 10) / 10;
    var d = document.createElement('div');
    d.id = 'pumpBigLog';
    d.setAttribute('role', 'status');
    d.style.cssText = 'position:fixed;left:10px;right:10px;top:58px;bottom:auto;z-index:335;padding:12px 14px;border-radius:14px;'   /* v371: كان تحت وبيغطي أزرار */
      + 'background:#1b1a12;border:1px solid rgba(233,197,101,.5);color:#f2efe7;font-size:13px;line-height:1.8;'
      + 'box-shadow:0 12px 30px rgba(0,0,0,.5);font-family:inherit';
    d.innerHTML = '<b>سجلك على الجهاز ' + mb + ' ميجا (' + days + ' يوم).</b>'
      + '<div style="margin-top:4px;color:#c9b9a0">التطبيق شغال بآخر ' + kept + ' يوم عشان يفتح بسرعة. بياناتك كلها محفوظة على الجهاز.</div>'
      + (bigDay ? '<div style="margin-top:8px"><button type="button" id="pumpShowAll" style="padding:9px 12px;border-radius:10px;border:1px solid rgba(233,197,101,.5);background:rgba(233,197,101,.12);color:#e9c565;font:inherit">عرض كل تمارين ' + bigDay + ' (' + bigCount + ')</button></div>' : '')
      + '<div style="margin-top:8px;display:flex;gap:8px">'
      + '<button type="button" id="pumpBigDl" style="flex:1;padding:9px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:#f2efe7;font:inherit">تنزيل السجل كملف</button>'
      + '<button type="button" id="pumpBigX" style="padding:9px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.18);background:transparent;color:#c9b9a0;font:inherit">تمام</button>'
      + '</div>';
    document.body.appendChild(d);
    document.getElementById('pumpBigX').onclick = function () { try { d.remove(); } catch (e) {} };
    var sa = document.getElementById('pumpShowAll');
    if (sa) sa.onclick = function () { try { sessionStorage.setItem('pumpFullDay', bigDay); location.reload(); } catch (e) {} };
    document.getElementById('pumpBigDl').onclick = function () {
      try {
        var blob = new Blob([fullRaw || '{}'], { type: 'application/json' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'pump-log-' + new Date().toISOString().slice(0, 10) + '.json';
        document.body.appendChild(a); a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
      } catch (e) {}
    };
  }
  /* v364: عضو عنده سجل كضيف وعمل حساب — بنسأله قبل ما ننقل (مش تلقائي) */
  function guestLogOffer() {
    if (uid === GUEST || mode !== 'idb' || !db) return;
    try { if (_get.call(LS, 'pump_guest_log_skip@u:' + uid)) return; } catch (e) {}
    var mine = (Object.prototype.hasOwnProperty.call(cache, 'gymawi_log') ? (cache.gymawi_log || '').length : 0);
    var tq = db.transaction('kv', 'readonly').objectStore('kv').get(rowFor(GUEST, 'gymawi_log'));
    tq.onsuccess = function () {
      var g = tq.result;
      if (typeof g !== 'string' || g.length < 200) return;
      if (mine > g.length) return;                 /* عنده سجله بالفعل */
      var days = 0;
      try { days = Object.keys(JSON.parse(g)).length; } catch (e) { return; }
      if (days < 1) return;
      if (document.getElementById('pumpGuestLog')) return;
      var d = document.createElement('div');
      d.id = 'pumpGuestLog';
      d.setAttribute('role', 'dialog');
      d.style.cssText = 'position:fixed;left:10px;right:10px;bottom:88px;z-index:336;padding:14px;border-radius:14px;'
        + 'background:#14201b;border:1px solid rgba(67,217,138,.55);color:#e6fff2;font-size:13.5px;line-height:1.8;'
        + 'box-shadow:0 14px 34px rgba(0,0,0,.55);font-family:inherit';
      d.innerHTML = '<b>عندك سجل على الجهاز (' + days + ' يوم) من قبل ما تعمل الحساب.</b>'
        + '<div style="margin-top:4px;color:#b9d9c9">تحبه ينتقل لحسابك؟</div>'
        + '<div style="margin-top:10px;display:flex;gap:8px">'
        + '<button type="button" id="pumpGuestYes" style="flex:1;padding:11px 12px;border-radius:10px;border:0;background:#43d98a;color:#08281a;font:inherit;font-weight:800">انقله لحسابي</button>'
        + '<button type="button" id="pumpGuestNo" style="padding:11px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.2);background:transparent;color:#b9d9c9;font:inherit">لا</button>'
        + '</div>';
      document.body.appendChild(d);
      document.getElementById('pumpGuestNo').onclick = function () {
        try { _set.call(LS, 'pump_guest_log_skip@u:' + uid, '1'); } catch (e) {}
        try { d.remove(); } catch (e) {}
      };
      document.getElementById('pumpGuestYes').onclick = function () {
        try {
          var dst = rowFor(uid, 'gymawi_log');
          putRow(dst, g);
          delRow(rowFor(GUEST, 'gymawi_log'));
          var names = [];
          for (var i = 0; i < LS.length; i++) { var k = LS.key(i); if (k && k.indexOf('@u:' + GUEST) > -1) names.push(k); }
          for (var j = 0; j < names.length; j++) {
            var b = names[j], v = _get.call(LS, names[j]);
            var to = b.slice(0, b.length - ('@u:' + GUEST).length) + '@u:' + uid;
            try { if (typeof v === 'string' && _get.call(LS, to) === null) _set.call(LS, to, v); _rem.call(LS, b); } catch (e) {}
          }
        } catch (e) {}
        try { d.remove(); } catch (e) {}
        setTimeout(function () { try { location.reload(); } catch (e) {} }, 200);
      };
    };
  }

  function applyWindow(raw) {
    if (typeof raw !== 'string' || raw.length <= BIG) return raw;
    var w = sliceWindow(raw);
    if (!w) return raw;
    fullRaw = raw; fullObj = null; windowed = true;
    try { putRow(rowFor(uid, 'gymawi_log_backup'), raw); } catch (e) {}
    try { putRow(rowFor(uid, 'gymawi_log'), w.win); } catch (e) {}
    window.__pumpLogWin = { total: raw.length, days: w.days, kept: w.kept, trimmed: w.trimmed };
    try { putRow(rowFor(uid, 'gymawi_log_stats'), JSON.stringify({ total: raw.length, days: w.days, kept: w.kept })); } catch (e) {}
    setTimeout(function () {
      try {
        var bk = '', bc = 0;
        Object.keys(trimmed).forEach(function (d) { if (trimmed[d] > bc) { bc = trimmed[d]; bk = d; } });
        showBigCard(raw.length, w.kept, w.days, bk, bc);
      } catch (e) {}
    }, 500);
    return w.win;
  }

  /* localStorage: نسخة السجل القديمة (من غير مالك) ممنوعة تفضل مقروءة */
  function purgePlain() {
    for (var i = 0; i < LOG_KEYS.length; i++) { try { _rem.call(LS, LOG_KEYS[i]); } catch (e) {} }
  }

  function hydrate() {
    if (!db) { ready = true; fire('pump-log-ready'); return; }
    var pre = rowFor(uid, '');
    try {
      var tx = db.transaction('kv', 'readwrite'), st = tx.objectStore('kv');
      var rq = st.openCursor();
      rq.onsuccess = function () {
        var cur = rq.result;
        if (cur) {
          var k = String(cur.key), v = cur.value;
          try {
            if (typeof v === 'string' && v && k.indexOf('u:') !== 0) {
              /* صف قديم من غير مالك: بيتنقل لصاحب الحساب، ولو مفيش حساب بيتأرشف بعيد */
              if (uid !== GUEST) {
                st.put(v, rowFor(uid, k));
                if (isLog(k) && !cache[k]) cache[k] = v;
              } else {
                st.put(v, rowFor(PARK, k));
              }
              st.delete(cur.key);
            } else if (dropPrefix && k.indexOf(dropPrefix) === 0) {
              st.delete(cur.key);
            } else if (k.indexOf(pre) === 0 && typeof v === 'string' && v) {
              var base = k.slice(pre.length);
              if (isLog(base) && !cache[base]) {
                cache[base] = (base === 'gymawi_log') ? applyWindow(v) : v;
                if (base === 'gymawi_log' && windowed) { try { putRow(rowFor(uid, 'gymawi_log'), cache[base]); } catch (e) {} }
              }
            }
          } catch (e) {}
          cur.continue();
          return;
        }
        /* كل اللي في الكاش يتكتب في مساحة الحساب، وأي نسخة في localStorage تتمسح */
        for (var j = 0; j < LOG_KEYS.length; j++) {
          var key = LOG_KEYS[j];
          if (Object.prototype.hasOwnProperty.call(cache, key)) putRow(rowFor(uid, key), cache[key]);
        }
        purgePlain();
        ready = true;
        /* v364: الكامل بيتحمّل من النسخة الاحتياطية عند الإقلاع (من غير ما يتعرض) */
        try {
          var tb = db.transaction('kv', 'readonly'), ob = tb.objectStore('kv');
          var gb = ob.get(rowFor(uid, 'gymawi_log_backup'));
          gb.onsuccess = function () {
            try {
              var bk = gb.result;
              if (typeof bk !== 'string' || !bk) return;
              var served = Object.prototype.hasOwnProperty.call(cache, 'gymawi_log') ? (cache.gymawi_log || '').length : 0;
              if (bk.length > served) { fullRaw = bk; fullObj = null; windowed = true; }
            } catch (e) {}
          };
        } catch (e) {}
        setTimeout(function () { try { guestLogOffer(); } catch (e) {} }, 900);
        try {
          var st = null;
          var rq2 = st2 => 0;
          var tx2 = db.transaction('kv', 'readonly');
          var g2 = tx2.objectStore('kv').get(rowFor(uid, 'gymawi_log_stats'));
          g2.onsuccess = function () {
            try {
              var raw2 = g2.result;
              if (!raw2) return;
              var o2 = JSON.parse(raw2);
              if (!o2 || !o2.total || o2.total <= BIG) return;
              setTimeout(function () {
                try { showBigCard(o2.total, o2.kept, o2.days, '', 0); } catch (e) {}
              }, 700);
            } catch (e) {}
          };
        } catch (e) {}
        fire('pump-log-ready');
      };
    } catch (e) { ready = true; fire('pump-log-ready'); }
  }

  function open() {
    try {
      if (!window.indexedDB) { mode = 'ls'; ready = true; return; }
      var rq = indexedDB.open('pump_log', 1);
      rq.onupgradeneeded = function () { try { rq.result.createObjectStore('kv'); } catch (e) {} };
      rq.onsuccess = function () { db = rq.result; hydrate(); };
      rq.onerror = function () { mode = 'ls'; ready = true; };
    } catch (e) { mode = 'ls'; ready = true; }
  }

  /* ---------- ٣) نقل البيانات القديمة (من غير مالك) لحساب اللي مسجّل دخول ---------- */
  function claimLegacyLS() {
    if (uid === GUEST) return;
    var names = [];
    try { for (var i = 0; i < LS.length; i++) { var k = LS.key(i); if (k && isData(k)) names.push(k); } } catch (e) { return; }
    for (var j = 0; j < names.length; j++) {
      var b = names[j];
      try {
        var v = _get.call(LS, b);
        if (typeof v !== 'string') continue;
        var dest = b + '@u:' + uid;
        if (_get.call(LS, dest) === null) _set.call(LS, dest, v);   /* لو الكوتا رفضت منمسحش الأصل */
        _rem.call(LS, b);
      } catch (e) {}
    }
  }

  function claimGuestLS(next) {
    var names = [];
    try { for (var i = 0; i < LS.length; i++) { var k = LS.key(i); if (k && k.indexOf('@u:' + GUEST) === k.length - ('@u:' + GUEST).length) names.push(k); } } catch (e) { return; }
    for (var j = 0; j < names.length; j++) {
      var b = names[j];
      try {
        var v = _get.call(LS, b);
        if (typeof v !== 'string') continue;
        var dest = b.slice(0, b.length - ('@u:' + GUEST).length) + '@u:' + next;
        if (_get.call(LS, dest) === null) _set.call(LS, dest, v);
        _rem.call(LS, b);
      } catch (e) {}
    }
  }

  /* ---------- ٤) تبديل الحساب ---------- */
  function applyUid(next) {
    if (next === uid) return;
    var prev = uid;
    var claim = (prev === GUEST && next !== GUEST && !sawAccount);
    flush();
    var keep = null;
    if (claim) {
      keep = {};
      for (var i = 0; i < LOG_KEYS.length; i++) {
        var k = LOG_KEYS[i];
        if (Object.prototype.hasOwnProperty.call(cache, k)) keep[k] = cache[k];
      }
    }
    uid = next;
    guestDirty = false;
    cache = Object.create(null);
    pending = Object.create(null);
    if (keep) for (var j in keep) cache[j] = keep[j];
    if (claim) claimGuestLS(next);
    if (next !== GUEST) sawAccount = true;
    purgePlain();
    /* v356: بعد أي تبديل حساب لازم الاسترجاع من السيرفر يشتغل من جديد،
       فبنمسح علامة «اتعمل استرجاع» بتاعة الجلسة القديمة. */
    try {
      var kill = [];
      for (var si = 0; si < sessionStorage.length; si++) {
        var sk = sessionStorage.key(si);
        if (sk && sk.indexOf('pump_plan_rst_') === 0) kill.push(sk);
      }
      for (var sj = 0; sj < kill.length; sj++) sessionStorage.removeItem(kill[sj]);
    } catch (e) {}
    if (mode === 'idb') { dropPrefix = claim ? rowFor(prev, '') : ''; ready = false; hydrate(); }
    else { dropPrefix = ''; ready = true; }
    fire('pump-user-switch', { from: prev, to: next });
    /* خروج أو تبديل حساب: الصفحة بتترجع من الأول عشان مفيش أي بيانات بتاعة حد تفضل معروضة */
    var needReload = (next === GUEST && prev !== GUEST) || (prev !== GUEST && prev !== next) || (sawAccount && next !== bootUid);
    if (needReload && !noReload && !reloading) {
      reloading = 1;
      setTimeout(function () { try { location.reload(); } catch (e) {} }, 80);
    }
  }

  function syncUid() {
    var cur = readUid();
    if (cur !== uid) applyUid(cur);
    return uid;
  }

  /* ---------- ٥) الطبقة اللي الكود القديم بيشوفها ---------- */
  proto.getItem = function (k) {
    if (this === LS) {
      if (isLog(k)) {
        syncUid();
        if (mode === 'ls') { try { return _get.call(LS, k + '@u:' + uid); } catch (e) { return null; } }
        return Object.prototype.hasOwnProperty.call(cache, k) ? cache[k] : null;
      }
      if (isData(k)) { syncUid(); try { return _get.call(LS, k + '@u:' + uid); } catch (e) { return null; } }
    }
    return _get.call(this, k);
  };

  proto.setItem = function (k, val) {
    if (this === LS) {
      if (isLog(k)) {
        syncUid();
        var s = String(val);
        if (k === 'gymawi_log') {
          s = mergeWrite(s);
          if (typeof s === 'string' && s.length > BIG) s = applyWindow(s);   /* v363: استعادة ٩ ميجا بتتعرض مقصوصة */
        }
        cache[k] = s;
        rev++;
        if (uid === GUEST) guestDirty = 1;
        if (mode === 'ls') { try { _set.call(LS, k + '@u:' + uid, s); } catch (e) {} }
        else { queue(rowFor(uid, k), s); try { _rem.call(LS, k); } catch (e) {} }
        return;
      }
      if (isData(k)) {
        syncUid();
        if (uid === GUEST) guestDirty = 1;
        try { return _set.call(LS, k + '@u:' + uid, String(val)); } catch (e) {}
        return;
      }
      var out = _set.call(this, k, val);
      if (k === SESS) syncUid();
      return out;
    }
    return _set.call(this, k, val);
  };

  proto.removeItem = function (k) {
    if (this === LS) {
      if (isLog(k)) {
        syncUid();
        delete cache[k];
        rev++;
        if (mode === 'ls') { try { _rem.call(LS, k + '@u:' + uid); } catch (e) {} }
        else { delete pending[rowFor(uid, k)]; delRow(rowFor(uid, k)); try { _rem.call(LS, k); } catch (e) {} }
        return;
      }
      if (isData(k)) { syncUid(); try { _rem.call(LS, k + '@u:' + uid); } catch (e) {} return; }
      var out = _rem.call(this, k);
      if (k === SESS) syncUid();
      return out;
    }
    return _rem.call(this, k);
  };

  proto.clear = function () {
    if (this === LS) {
      var out = _clr.call(LS);
      cache = Object.create(null);
      pending = Object.create(null);
      try { for (var i = 0; i < LOG_KEYS.length; i++) delRow(rowFor(uid, LOG_KEYS[i])); } catch (e) {}
      syncUid();
      return out;
    }
    return _clr.call(this);
  };

  /* ---------- ٦) حذف الحساب: بيانات السجل بتتمسح من IDB ---------- */
  function wipe() {
    var u = uid;
    cache = Object.create(null);
    pending = Object.create(null);
    var pre = rowFor(u, '');
    try {
      var tx = db ? db.transaction('kv', 'readwrite') : null;
      if (tx) {
        var st = tx.objectStore('kv'), rq = st.openCursor();
        rq.onsuccess = function () {
          var cur = rq.result;
          if (!cur) return;
          try { if (String(cur.key).indexOf(pre) === 0) st.delete(cur.key); } catch (e) {}
          cur.continue();
        };
      }
    } catch (e) {}
    for (var i = 0; i < LOG_KEYS.length; i++) { try { _rem.call(LS, LOG_KEYS[i]); } catch (e) {} }
    try {
      var names = [];
      for (var j = 0; j < LS.length; j++) { var k = LS.key(j); if (k && k.indexOf('@u:' + u) > -1) names.push(k); }
      for (var m = 0; m < names.length; m++) _rem.call(LS, names[m]);
    } catch (e) {}
  }

  try { window.__pumpLogKeys = LOG_KEYS.slice(); } catch (e) {}
  window.__pump352 = {
    keys: LOG_KEYS.slice(),
    wipe: wipe,
    hold: function () { noReload = 1; },
    resume: function () { noReload = 0; },
    flush: flush,
    row: function (k) { return rowFor(uid, k); },
    importLog: function (text) {
      if (typeof text !== 'string' || !text) return false;
      try {
        if (windowed && typeof fullRaw === 'string' && fullRaw.length >= text.length) return true;
        if (text.length > BIG) { cache['gymawi_log'] = applyWindow(text); return true; }
        cache['gymawi_log'] = text;
        putRow(rowFor(uid, 'gymawi_log'), text);
        return true;
      } catch (e) { return false; }
    },
    fullLog: function () {
      if (windowed && typeof fullRaw === 'string') return fullRaw;
      return Object.prototype.hasOwnProperty.call(cache, 'gymawi_log') ? cache.gymawi_log : null;
    }
  };
  try { Object.defineProperty(window.__pump352, 'uid', { get: function () { return uid; } }); } catch (e) {}
  try { Object.defineProperty(window.__pump352, 'ready', { get: function () { return ready; } }); } catch (e) {}
  try { Object.defineProperty(window.__pump352, 'rev', { get: function () { return rev; } }); } catch (e) {}
  try { Object.defineProperty(window.__pump352, 'windowed', { get: function () { return !!windowed; } }); } catch (e) {}
  try { Object.defineProperty(window.__pump352, 'hasFull', { get: function () { return !!(windowed && typeof fullRaw === 'string' && fullRaw.length > (Object.prototype.hasOwnProperty.call(cache, 'gymawi_log') ? (cache.gymawi_log || '').length : 0)); } }); } catch (e) {}

  /* v367: سجل جاي من السيرفر (الاسترجاع بيكتبه في localStorage عادي) بيتحوّل لصف الحساب
     قبل purgePlain — قبل كده كان بيتمسح وبيضيع بصمت. */
  function adoptPlainLog() {
    var raw = null; try { raw = _get.call(LS, 'gymawi_log'); } catch (e) { return; }
    if (typeof raw !== 'string' || raw.length < 200) return;
    try {
      if (raw.length > BIG) cache['gymawi_log'] = applyWindow(raw);
      else { cache['gymawi_log'] = raw; try { putRow(rowFor(uid, 'gymawi_log'), raw); } catch (e) {} }
    } catch (e) {}
  }
  /* ---------- ٧) التشغيل ---------- */
  adoptPlainLog();
  claimLegacyLS();
  purgePlain();
  open();
  /* الكتابات المعلّقة تتكتب قبل ما الصفحة تتقفل */
  window.addEventListener('pagehide', flush);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flush(); });
  window.addEventListener('storage', function (e) { if (!e || e.key === SESS || e.key === null) syncUid(); });
  document.addEventListener('visibilitychange', function () { syncUid(); });
})();
