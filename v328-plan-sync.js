/* v328-plan-sync.js — الخطة بتتحفظ على الحساب تلقائيًا وبتنزل لوحدها على أي جهاز.
   ليه: v101 كان بيحفظ مرة واحدة بس وبيكتب في الجدول مباشرة (بيتصد بـRLS)، فكان عضو مسجل
   بيعمل خطة ومفيش أي حاجة بتوصل السيرفر، وكود العضو بيرجع "empty".
   هنا بنستخدم دالتين على السيرفر (plan_save / plan_get) شغالين بجلسة العضو:
   ١. أي تغيير في الخطة أو السجل بيتحفظ (كل ٤ ثواني بحد أقصى).
   ٢. أول ما الجلسة تظهر والجهاز مفيهوش خطة، الخطة بتنزل من الحساب وبيتعاد التحميل.
   ٣. لو الجهاز فيه خطة والحساب فاضي، خطة الجهاز بتترفع. */
(function () {
  'use strict';
  if (window.__pump328) return; window.__pump328 = 1;
  var KEYS = ['gymawi', 'gymawi_log', 'gymawi_prog', 'gymawi_gym', 'gymawi_ramadan', 'gymawi_shop', 'gymawi_chl',
    'gymawi_custom', 'gymawi_badges', 'gymawi_smart', 'gymawi_remind', 'gymawi_lw_rest', 'gymawi_rest', 'gymawi_w',
    'gymawi_h', 'gymawi_d', 'gymawi_water', 'cust', 'gymawi_checkin'];
  var MAX = 512 * 1024;
  var AT = 'pump_cloud_bk_at';
  var last = '';
  function cfg() { try { return (typeof GCFG !== 'undefined' && GCFG && GCFG.url) ? GCFG : null; } catch (e) { return null; } }
  function sess() { try { return JSON.parse(localStorage.getItem('gymawi_sb') || 'null'); } catch (e) { return null; } }
  /* v344: الصور ممنوعة من المزامنة. صور التقدم في gymawi_prog.photos كـdata URLs،
     ورفعها تلقائيًا للسيرفر من غير ما العضو يقصد مش مقبول (وهي كمان بتفوّت سقف الحجم).
     الصور تفضل على الجهاز، والرفع بيحصل بس من شاشة الصور نفسها (v119). */
  function noDataUrls(v) {
    if (typeof v === 'string') return /^data:/i.test(v) ? '' : v;
    if (Array.isArray(v)) { var a = []; for (var i = 0; i < v.length; i++) a.push(noDataUrls(v[i])); return a; }
    if (v && typeof v === 'object') {
      var o = {};
      for (var k in v) {
        if (!Object.prototype.hasOwnProperty.call(v, k)) continue;
        if (/^(photos?|img|image|thumb|avatar|blob)$/i.test(k)) continue;
        o[k] = noDataUrls(v[k]);
      }
      return o;
    }
    return v;
  }
  /* v346: السجل (التمرين/الوزن/المية/التشيك-إن) بقى في جدول لوحده pump_logs عبر log_save،
     فالخطة تفضل صغيرة والسجل ميتقصّش بسبب سقف الـ٥١٢ كيلو. */
  var LOG_KEYS = ['gymawi_log', 'gymawi_h', 'gymawi_checkin', 'gymawi_water', 'gymawi_prog'];
  function isLogKey(k) { return LOG_KEYS.indexOf(k) > -1; }
  /* v387: قراءة مفتاح بشكل مضمون — لو شيم v352 لسه مش عارف الـuid، بنقرا المفتاح المُسمّى
     <key>@u:<uid> مباشرة من توكن الجلسة. قبل كده collect() كانت بترجع فاضي فخطة العضو
     عمرها ما بتوصل السيرفر. */
  function tokUid() {
    try {
      var s = sess();
      if (!s || !s.t) return '';
      var p = String(s.t).split('.')[1];
      if (!p) return '';
      var j = JSON.parse(atob(p.replace(/-/g, '+').replace(/_/g, '/')));
      return j.sub || '';
    } catch (e) { return ''; }
  }
  function readKey(k) {
    var v = null;
    try { v = localStorage.getItem(k); } catch (e) {}
    if (typeof v === 'string' && v) return v;
    try {
      var u = tokUid();
      if (u) {
        var raw = localStorage.getItem(k + '@u:' + u);
        if (typeof raw === 'string' && raw) return raw;
      }
    } catch (e) {}
    return v;
  }
  function collect() {
    var d = {}, n = 0;
    for (var i = 0; i < KEYS.length; i++) {
      if (isLogKey(KEYS[i])) continue;   /* v346: السجل بيتزامن لوحده */
      var v = null; try { v = readKey(KEYS[i]); } catch (e) {}
      if (typeof v !== 'string') continue;
      if (KEYS[i] === 'gymawi_prog') {
        try { var pr = JSON.parse(v); if (pr && typeof pr === 'object') { delete pr.photos; v = JSON.stringify(pr); } } catch (e2) {}
      } else if (v.indexOf('data:') >= 0) {
        try { v = JSON.stringify(noDataUrls(JSON.parse(v))); } catch (e3) { v = v.replace(/data:[^"'\\\s]{40,}/g, ''); }
      }
      d[KEYS[i]] = v; n++;
    }
    return { data: d, n: n };
  }
  /* نفس التنظيف بس للسجل: صور ممنوعة، ومفيش أي تقصير بالتاريخ */
  function collectLog() {
    var d = {}, n = 0;
    for (var i = 0; i < LOG_KEYS.length; i++) {
      var v = null; try { v = localStorage.getItem(LOG_KEYS[i]); } catch (e) {}
      /* v363: لو الطبقة بتعرض آخر ٣٠ يوم بس، بنرفع السجل الكامل للسيرفر */
      if (LOG_KEYS[i] === 'gymawi_log') {
        try {
          var L2 = window.__pump352;
          var full = (L2 && L2.fullLog) ? L2.fullLog() : null;
          var win = !!(L2 && L2.windowed);
          if (typeof full === 'string' && full.length > (typeof v === 'string' ? v.length : 0)) v = full;
          /* v365: لو الطبقة بتعرض آخر ٣٠ يوم والكامل مش في الذاكرة، منرفعش النسخة المقصوصة
             (كانت بتمسح السجل الكامل على السيرفر) */
          if (win && typeof full === 'string' && typeof v === 'string' && full.length <= v.length + 200) v = null;
        } catch (e) {}
      }
      if (typeof v !== 'string') continue;
      if (LOG_KEYS[i] === 'gymawi_prog') {
        try { var pr = JSON.parse(v); if (pr && typeof pr === 'object') { delete pr.photos; v = JSON.stringify(pr); } } catch (e2) {}
      } else if (v.indexOf('data:') >= 0) {
        try { v = JSON.stringify(noDataUrls(JSON.parse(v))); } catch (e3) { v = ''; }
      }
      d[LOG_KEYS[i]] = v; n++;
    }
    return { data: d, n: n };
  }
  /* v344: لو الحجم لسه كبير بعد شيل الصور، نقصّر السجل لآخر ٩٠ يوم بدل ما الحفظ يفشل */
  function trim90(data) {
    var iso = new Date(Date.now() - 90 * 86400000).toISOString().slice(0, 10);
    var keep = function (x) { return !x || !x.d || String(x.d) >= iso; };
    try {
      if (data.gymawi_log) {
        var l = JSON.parse(data.gymawi_log), o = {};
        if (l && typeof l === 'object') {
          Object.keys(l).forEach(function (d) { if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || d >= iso) o[d] = l[d]; });
          data.gymawi_log = JSON.stringify(o);
        }
      }
    } catch (e) {}
    try {
      if (data.gymawi_prog) {
        var p = JSON.parse(data.gymawi_prog);
        if (p && typeof p === 'object') {
          if (Array.isArray(p.weight)) p.weight = p.weight.filter(keep);
          if (p.meas && typeof p.meas === 'object') Object.keys(p.meas).forEach(function (k) { if (Array.isArray(p.meas[k])) p.meas[k] = p.meas[k].filter(keep); });
          data.gymawi_prog = JSON.stringify(p);
        }
      }
    } catch (e) {}
    return data;
  }
  /* v348: بنقرا جسم الرد في كل الحالات (نجاح أو فشل) عشان نعرف السبب: حجم/جلسة/شبكة */
  function apiPost(fn, body) {
    var c = cfg(); if (!c) return Promise.resolve({ ok: false, error: 'nocfg' });
    var t = null; try { t = (typeof pwTok === 'function') ? pwTok() : null; } catch (e) {}
    return Promise.resolve(t).then(function (tk) {
      if (!tk) return { ok: false, error: 'no_session' };
      return fetch(c.url + '/rest/v1/rpc/' + fn, {
        method: 'POST',
        headers: { apikey: c.anon || '', Authorization: 'Bearer ' + tk, 'Content-Type': 'application/json' },
        body: JSON.stringify(body || {})
      }).then(function (r) {
        return r.text().then(function (txt) {
          var j = null; try { j = txt ? JSON.parse(txt) : null; } catch (e) { j = null; }
          if (r.ok && j) return { ok: true, json: j };
          return { ok: false, status: r.status, error: (j && (j.message || j.error || j.hint)) || ('http_' + r.status) };
        });
      }).catch(function (e) { return { ok: false, error: 'network' }; });
    }, function () { return { ok: false, error: 'token' }; });
  }
  function api(fn, body) {
    var c = cfg(); if (!c) return Promise.resolve(null);
    var t = null; try { t = (typeof pwTok === 'function') ? pwTok() : null; } catch (e) {}
    return Promise.resolve(t).then(function (tk) {
      if (!tk) return null;
      return fetch(c.url + '/rest/v1/rpc/' + fn, {
        method: 'POST',
        headers: { apikey: c.anon || '', Authorization: 'Bearer ' + tk, 'Content-Type': 'application/json' },
        body: JSON.stringify(body || {})
      }).then(function (r) { return r.ok ? r.json().catch(function () { return null; }) : null; })
        .catch(function () { return null; });
    }, function () { return null; });
  }
  /* v354: خطة السيرفر هي المرجع. بنقارن بصمة الخطة المحلية بخطة الحساب،
     ولو مختلفين بنحفظ خطة الجهاز جانبًا وبنعرض عليه يختار — ومبنرفعش خطة الجهاز على حسابه. */
  var serverChecked = false;
  function planSig(raw) {
    try {
      var v = raw;
      if (v && typeof v === 'object') v = v.gymawi;
      if (typeof v !== 'string' || !v) return '';
      var o = JSON.parse(v), pr = (o && o.p) || {}, tg = (o && o.T) || {};
      return [pr.w, pr.h, pr.age, pr.sex, (o && o.goal) || '', tg.cal, tg.prot].join('|');
    } catch (e) { return ''; }
  }
  /* v406: التعارض بيتقاس على «مدخلات» الخطة (وزن/طول/سن/جنس/هدف) مش على السعرات المحسوبة —
     إعادة حساب التطبيق للسعرات وقت الفتح كانت بتتعامل كأنها تعارض وتكتب loser فاضي المعنى. */
  function planInSig(raw) {
    try {
      var v = raw;
      if (v && typeof v === 'object') v = v.gymawi;
      if (typeof v !== 'string' || !v) return '';
      var o = JSON.parse(v), pr = (o && o.p) || {};
      return [pr.w, pr.h, pr.age, pr.sex, (o && o.goal) || ''].join('|');
    } catch (e) { return ''; }
  }
  function offerPlan() {
    var raw = null;
    try { raw = localStorage.getItem('pump_plan_local_offer'); } catch (e) {}
    if (!raw) return;
    var o = null; try { o = JSON.parse(raw); } catch (e) { return; }
    if (!o || !o.data || !o.data.gymawi) return;
    if (Date.now() - (+o.at || 0) > 7 * 86400000) return;
    if (document.getElementById('planOffer')) return;
    var en = false; try { en = (typeof LANG !== 'undefined' && LANG === 'en'); } catch (e) {}
    var d = document.createElement('div');
    d.id = 'planOffer';
    d.setAttribute('role', 'alert');
    d.style.cssText = 'position:fixed;left:10px;right:10px;bottom:88px;z-index:330;padding:12px 14px;border-radius:14px;'
      + 'background:#12241c;border:1px solid rgba(64,180,120,.55);color:#d9ffe9;font-size:13px;line-height:1.8;'
      + 'box-shadow:0 12px 30px rgba(0,0,0,.5)';
    d.innerHTML = '<b>' + (en ? 'We loaded the plan saved on your account.' : 'جبنالك خطة حسابك المحفوظة.') + '</b>'
      + '<div style="margin-top:8px;display:flex;gap:8px">'
      + '<button type="button" id="planOfferOk" style="flex:1;padding:9px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:#d9ffe9;font:inherit">'
      + (en ? 'Keep it' : 'خليها') + '</button>'
      + '<button type="button" id="planOfferLocal" style="flex:1;padding:9px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.25);background:transparent;color:#d9ffe9;font:inherit">'
      + (en ? 'Use this device\'s plan' : 'استخدم خطة الجهاز') + '</button></div>';
    document.body.appendChild(d);
    document.getElementById('planOfferOk').onclick = function () {
      try { localStorage.removeItem('pump_plan_local_offer'); } catch (e) {}
      try { d.remove(); } catch (e) {}
    };
    document.getElementById('planOfferLocal').onclick = function () {
      try {
        Object.keys(o.data).forEach(function (k) { localStorage.setItem(k, o.data[k]); });
        localStorage.removeItem('pump_plan_local_offer');
      } catch (e) {}
      try { location.reload(); } catch (e) {}
    };
    /* v392: الكارت ميفضلش معلّق — لو المستخدم ماختارش، بيفضل ظاهر ٨ ثواني وبعدها بيتشال
       وبنمسح العرض (خطة السيرفر هي اللي بتفضل، وده الافتراضي الآمن). */
    try {
      setTimeout(function () {
        try {
          if (document.getElementById('planOffer')) d.remove();
          localStorage.removeItem('pump_plan_local_offer');   /* v396: الخطة نفسها محفوظة في pump_plan_loser */
        } catch (e) {}
      }, 8000);
    } catch (e) {}
  }
  function saveNow(reason) {
    var b = collect();
    var lg = collectLog();
    try { window.__pumpSyncDbg = { at: Date.now(), why: reason, planN: b.n, logN: lg.n, sc: serverChecked, sess: !!sess(), uid: tokUid().slice(0,8), rawG: (function(){ try { return (readKey('gymawi')||'').length; } catch (e) { return -1; } })(), err: null }; } catch (e) {}
    var planOk = Promise.resolve(true);
    if (b.n && serverChecked && !restorePending) {   /* v405: planKnown بيتحقق جوه — بنقرا السيرفر عند الحاجة */
      /* v404: بعد الريلود اللي بيحصل بعد الاسترجاع، planKnown بيرجع صفر —
         فبنقرا خطة السيرفر مرة واحدة عند الحاجة قبل أي رفع (وممنوع رفع لو القراءة فشلت). */
      var doPlanSave = function () {
        var decSave = decidePlan();
        try { window.__pumpPlanDbg = Object.assign(window.__pumpPlanDbg || {}, { saveDec: decSave }); } catch (e) {}
        if (decSave === 'take-server') {
          takeServerPlan();
          try { toast396('خطة حسابك أحدث — خليتها هي، ونسخة جهازك محفوظة في «المزيد».'); } catch (e) {}
          b = collect();
          return Promise.resolve(true);
        }
        if (decSave === 'unknown' || decSave === 'same') return Promise.resolve(true);
        try { b.data.pump_at = String(localEditAt() || 0); } catch (e) {}
        var sd = JSON.stringify(b.data);
        if (sd.length > MAX) { b.data = trim90(b.data); sd = JSON.stringify(b.data); }
        if (sd.length > MAX) { try { window.__pumpSyncDbg.tooBig = sd.length; } catch (e) {} return Promise.resolve(false); }
        return api('plan_save', { p_data: b.data }).then(function (jj) {
          try { window.__pumpSyncDbg.planRes = jj ? JSON.stringify(jj).slice(0, 120) : 'null'; } catch (e) {}
          if (jj && jj.ok) { try { localStorage.setItem(AT, String(Date.now())); } catch (e) {} try { noteSrvPlan(b.data); } catch (e2) {} return true; }
          return false;
        });
      };
      if (planKnown) {
        planOk = doPlanSave();
      } else {
        planOk = api('plan_get', {}).then(function (j) {
          if (j && j.ok) { planKnown = 1; noteSrvPlan(j.data || null); }
          try { window.__pumpPlanDbg = Object.assign(window.__pumpPlanDbg || {}, { lazyGet: j ? (j.ok ? 'ok' : 'notok') : 'null' }); } catch (e) {}
          if (!planKnown) return false;
          return doPlanSave();
        });
      }
    }
    var logOk = Promise.resolve(true);
    if (lg.n) logOk = saveLog(lg.data);
    try { if (!b.n) window.__pumpSyncDbg.planN0 = true; if (!serverChecked) window.__pumpSyncDbg.noSc = true; } catch (e) {}
    return Promise.all([planOk, logOk]).then(function (r) {
      /* v350: لو السجل فشل منعدّوش محفوظ — عشان المحاولات تتحسب والتنبيه يظهر */
      if (r[0] && r[1]) { last = ''; }
      return !!(r[0] && r[1]);
    });
  }

  /* ---------- v348: حفظ السجل على دفعات + تنبيه واضح لو فشل ---------- */
  var logTries = 0, logBlockedSnap = 0, lastSavedRev = -1;
  function notice(msg) {
    try {
      var id = 'pumpLogWarn';
      var old = document.getElementById(id);
      if (old) { old.textContent = msg; old.style.display = 'block'; return; }
      var d = document.createElement('div');
      d.id = id;
      d.setAttribute('role', 'alert');
      d.style.cssText = 'position:fixed;left:10px;right:10px;bottom:88px;z-index:320;padding:12px 14px;border-radius:14px;'
        + 'background:#2a1512;border:1px solid rgba(224,98,74,.6);color:#ffd9d0;font-size:13px;line-height:1.8;'
        + 'box-shadow:0 12px 30px rgba(0,0,0,.5)';
      d.innerHTML = '<b>' + msg + '</b><div style="margin-top:8px"><button type="button" id="pumpLogWarnX" '
        + 'style="padding:7px 14px;border-radius:10px;border:1px solid rgba(255,255,255,.25);background:transparent;color:#ffd9d0;font:inherit">تمام</button></div>';
      document.body.appendChild(d);
      var x = document.getElementById('pumpLogWarnX');
      if (x) x.onclick = function () { try { d.remove(); } catch (e) {} };
    } catch (e) {}
  }
  /* v358: التقسيم بقى مضمون إنه تحت سقف السيرفر (٨ ميجا للجزء) — بنقسم على حدود
     العناصر: مفاتيح صغيرة، وبعدين السجل يوم بيوم، ولو يوم واحد أكبر من الجزء نفسه
     بنقسم تمارينه على أكتر من جزء وبنعلّمهم بـ__day/__slice عشان يتجمعوا صح. */
  var PART_MAX = 700 * 1024;

  function buildParts(data) {
    var parts = [], cur = {}, curLog = null, curLen = 2;
    function push() {
      if (curLog) { cur.gymawi_log = JSON.stringify(curLog); curLog = null; }
      if (Object.keys(cur).length) { parts.push(cur); cur = {}; curLen = 2; }
    }
    Object.keys(data).forEach(function (k) {
      if (k === 'gymawi_log') return;
      var v = data[k];
      if (typeof v !== 'string') return;
      var add = k.length + JSON.stringify(v).length + 4;
      if (curLen + add > PART_MAX) push();
      cur[k] = v; curLen += add;
    });
    var log = null;
    try { log = JSON.parse(data.gymawi_log || '{}'); } catch (e) { log = null; }
    if (!log || typeof log !== 'object') {
      if (typeof data.gymawi_log === 'string' && data.gymawi_log) { push(); parts.push({ gymawi_log: data.gymawi_log }); }
      push();
      return parts.length ? parts : [{}];
    }
    var days = Object.keys(log).sort();
    days.forEach(function (d) {
      var entry = log[d];
      var txt = JSON.stringify(entry === undefined ? null : entry) || '';
      var add = JSON.stringify(d).length + JSON.stringify(txt).length + 2;
      if (curLen + add <= PART_MAX) {
        if (!curLog) curLog = {};
        curLog[d] = entry; curLen += add; return;
      }
      push();                                   /* اليوم ده لوحده أكبر من الجزء */
      var items = Array.isArray(entry) ? entry : [entry];
      var chunk = [], chunkLen = 0, slice = 0;
      var flushSlice = function () {
        if (!chunk.length) return;
        var o = {}; o[d] = chunk;
        parts.push({ gymawi_log: JSON.stringify(o), __day: d, __slice: slice });
        slice++; chunk = []; chunkLen = 0;
      };
      items.forEach(function (it) {
        var one = JSON.stringify(it) || '';
        if (chunkLen + one.length > PART_MAX - 400) flushSlice();
        chunk.push(it); chunkLen += JSON.stringify(one).length + 1;
      });
      flushSlice();
    });
    push();
    return parts.length ? parts : [{}];
  }

  function idle() { return new Promise(function (ok) { setTimeout(ok, 0); }); }
  /* v359: التقسيم بيتعمل على دفعات ويسيب المين ثريد يتنفس — مش ٩ ميجا مرة واحدة */
  async function buildPartsAsync(data) {
    var parts = [], cur = {}, curLog = null, curLen = 2, n = 0;
    function push() {
      if (curLog) { cur.gymawi_log = JSON.stringify(curLog); curLog = null; }
      if (Object.keys(cur).length) { parts.push(cur); cur = {}; curLen = 2; }
    }
    var keys = Object.keys(data);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (k === 'gymawi_log') continue;
      var v = data[k];
      if (typeof v !== 'string') continue;
      var add = k.length + JSON.stringify(v).length + 4;
      if (curLen + add > PART_MAX) push();
      cur[k] = v; curLen += add;
      if (++n % 20 === 0) await idle();
    }
    var log = null;
    try { log = JSON.parse(data.gymawi_log || '{}'); } catch (e) { log = null; }
    if (!log || typeof log !== 'object') {
      if (typeof data.gymawi_log === 'string' && data.gymawi_log) { push(); parts.push({ gymawi_log: data.gymawi_log }); }
      push();
      return parts.length ? parts : [{}];
    }
    var days = Object.keys(log).sort();
    for (var j = 0; j < days.length; j++) {
      var d = days[j], entry = log[d];
      var txt = JSON.stringify(entry === undefined ? null : entry) || '';
      var add2 = JSON.stringify(d).length + JSON.stringify(txt).length + 2;
      if (curLen + add2 <= PART_MAX) {
        if (!curLog) curLog = {};
        curLog[d] = entry; curLen += add2;
      } else {
        push();
        var items = Array.isArray(entry) ? entry : [entry];
        var chunk = [], chunkLen = 0, slice = 0;
        var flushSlice = function () {
          if (!chunk.length) return;
          var o = {}; o[d] = chunk;
          parts.push({ gymawi_log: JSON.stringify(o), __day: d, __slice: slice });
          slice++; chunk = []; chunkLen = 0;
        };
        for (var m = 0; m < items.length; m++) {
          var one = JSON.stringify(items[m]) || '';
          if (chunkLen + one.length > PART_MAX - 400) flushSlice();
          chunk.push(items[m]); chunkLen += JSON.stringify(one).length + 1;
          if (m % 500 === 0) await idle();
        }
        flushSlice();
      }
      if (j % 120 === 0) await idle();
    }
    push();
    return parts.length ? parts : [{}];
  }

  function logStats(raw) {
    var out = { days: 0, items: 0, len: typeof raw === 'string' ? raw.length : 0 };
    var o = null;
    try { o = JSON.parse(raw || '{}'); } catch (e) { o = null; }
    if (o && typeof o === 'object') {
      Object.keys(o).forEach(function (k) { out.days++; out.items += Array.isArray(o[k]) ? o[k].length : 1; });
    }
    return out;
  }

  function why(r) {
    var e = (r && r.error) || 'unknown';
    var j = (r && r.json) || null;
    if (e === 'no_session') return 'الجلسة اتقطعت';
    if (e === 'network') return 'الشبكة';
    if (e === 'too_big') return 'الجزء أكبر من سقف السيرفر' + (j && j.bytes ? ' (' + Math.round(j.bytes / 1024) + ' كيلو في الجزء ' + ((j.part || 0) + 1) + ')' : '');
    if (e === 'bad_part' || e === 'bad_data') return 'صيغة السجل مش مقبولة';
    if (e === 'bad_parts_count') return 'عدد الأجزاء غير مقبول';
    if (/could not find the function|schema cache/i.test(String(e))) return 'دالة الحفظ الجديدة مش موجودة على السيرفر';
    return String(e) + (r && r.status ? ' (HTTP ' + r.status + ')' : '');
  }

  /* v358: تجميع الأجزاء — الأحدث (part 0) يكسب لكل يوم، والأجزاء المقسومة (__day/__slice)
     بتتجمع بالترتيب بدل ما يلغي بعضها. */
  function mergeParts(parts) {
    var out = {}, logObj = {}, slices = {};
    if (!Array.isArray(parts) || !parts.length) return out;
    var sorted = parts.slice().sort(function (a, b) { return (b.part || 0) - (a.part || 0); });
    sorted.forEach(function (pt) {
      var d = pt && pt.data;
      if (!d || typeof d !== 'object') return;
      Object.keys(d).forEach(function (k) {
        if (k === '__day' || k === '__slice') return;
        var v = d[k];
        if (typeof v !== 'string' || v.length > 8 * 1024 * 1024) return;
        if (k !== 'gymawi_log') { out[k] = v; return; }
        var cur = null;
        try { cur = JSON.parse(v); } catch (e) { return; }
        if (!cur || typeof cur !== 'object') return;
        var dayKey = d.__day || null;
        Object.keys(cur).forEach(function (day) {
          if (dayKey && day === dayKey) {
            if (!slices[day]) slices[day] = [];
            slices[day].push(cur[day]);
          } else {
            logObj[day] = cur[day];
          }
        });
      });
    });
    Object.keys(slices).forEach(function (day) {
      var arr = [];
      slices[day].forEach(function (piece) {
        if (Array.isArray(piece)) arr = arr.concat(piece); else arr.push(piece);
      });
      logObj[day] = arr;
    });
    if (Object.keys(logObj).length) out.gymawi_log = JSON.stringify(logObj);
    return out;
  }

  function applyLogParts(res) {
    if (!res || !res.ok || !res.json) return false;
    var merged = mergeParts(res.json.parts);
    var got = false, L2 = window.__pump352;
    Object.keys(merged).forEach(function (k) {
      if (typeof merged[k] !== 'string' || !merged[k]) return;
      if (k === 'gymawi_log' && L2 && L2.importLog) {
        /* v367: السجل بيتكتب في طبقة IDB، مش localStorage عادي (اللي كانت بتمسحه) */
        try { if (L2.importLog(merged[k])) { got = true; return; } } catch (e) {}
      }
      if (!localStorage.getItem(k)) { try { localStorage.setItem(k, merged[k]); got = true; } catch (e) {} }
    });
    return got;
  }

  /* v358: يا كله يتحفظ يا كله يفشل. استدعاء واحد log_save_all بيكتب كل الأجزاء في معاملة
     واحدة، وبعدها بنقرا log_get وبنقارن — ولو مش مطابق بنعيد المحاولة مرة ونقول السبب الحقيقي. */
  function legacySave(data) {
    var parts = buildParts(data);
    var backup = null;
    return apiPost('log_get', {}).then(function (r) {
      backup = (r && r.ok && r.json && Array.isArray(r.json.parts)) ? r.json.parts : null;
      var chain = Promise.resolve();
      parts.forEach(function (pp, i) {
        chain = chain.then(function () {
          return apiPost('log_save', { p_data: pp, p_part: i }).then(function (rr) {
            if (!(rr.ok && rr.json && rr.json.ok)) throw new Error(why(rr));
          });
        });
      });
      return chain.then(function () {
        if (backup && backup.length > parts.length) {
          var extra = Promise.resolve();
          for (var j = parts.length; j < backup.length; j++) {
            (function (k) { extra = extra.then(function () { return apiPost('log_save', { p_data: {}, p_part: k }); }); })(j);
          }
          return extra;
        }
      });
    }).catch(function (err) {
      if (backup && backup.length) {
        var back = Promise.resolve();
        backup.forEach(function (pt) { back = back.then(function () { return apiPost('log_save', { p_data: pt.data, p_part: pt.part }); }); });
        back.then(function () {}, function () {});
      }
      throw err;
    });
  }

  var savingEl = null, savingT = 0;
  function saving(on) {
    try {
      if (on) {
        savingT = Date.now();
        if (!savingEl) {
          savingEl = document.createElement('div');
          savingEl.id = 'pumpSaving';
          savingEl.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:96px;z-index:340;'
            + 'padding:8px 16px;border-radius:999px;background:rgba(20,18,12,.92);border:1px solid rgba(233,197,101,.45);'
            + 'color:#e9c565;font-size:12.5px;font-weight:800;font-family:inherit';
          savingEl.textContent = 'بيتحفظ…';
          document.body.appendChild(savingEl);
        }
        savingEl.style.display = '';
        setTimeout(function () { if (Date.now() - savingT >= 8000) saving(false); }, 9000);
        return;
      }
      if (savingEl) savingEl.style.display = 'none';
    } catch (e) {}
  }

  async function saveLog(data) {
    var snap = (window.__pump352 && window.__pump352.rev) || 0;
    if (logBlockedSnap && logBlockedSnap === snap) return false;   /* مفيش retry لا نهائي */
    var big = (data.gymawi_log || '').length > 2000000;
    if (big) saving(true);
    var parts;
    try { parts = await buildPartsAsync(data); } catch (e) { parts = buildParts(data); }
    var local = logStats(data.gymawi_log);
    /* v367: ممنوع نرفع نسخة أقصر من اللي على السيرفر — دي كانت بتمسح السجل الكامل */
    if (serverLogLen && local.len + 200 < serverLogLen) {
      logTries = 0;
      if (!shrinkNoted) { shrinkNoted = 1; notice('سجلك الكامل لسه بيتحمّل من السيرفر — مش هنرفع نسخة أقصر عشان منمسحش حاجة.'); }
      return false;
    }
    var send = function () { return apiPost('log_save_all', { p_parts: parts }); };
    try {
      var r = await send();
      if (r.ok && r.json && r.json.ok) serverLogLen = local.len;
      if (!r.ok || !(r.json && r.json.ok)) {
        if (!r.ok && /could not find the function|schema cache/i.test(String(r.error))) { await legacySave(data); return finishSave(snap, true); }
        throw new Error(why(r));
      }
      /* v359: السجل الكبير مش بننزّله تاني للمراجعة — بنقارن عدد/حجم الأجزاء اللي السيرفر رجّعها */
      if (big) {
        var got = r.json || {};
        if (got.parts !== parts.length) throw new Error('السيرفر حفظ ' + got.parts + ' جزء بدل ' + parts.length);
      } else {
        var v = await verifyLog(local);
        if (!v.ok && v.mismatch) {
          await send();
          v = await verifyLog(local);
        }
        if (!v.ok) throw new Error(v.why);
      }
      return finishSave(snap, true);
    } catch (e) {
      return finishSave(snap, false, e);
    }
  }

  function verifyLog(local) {
    return apiPost('log_get', {}).then(function (r) {
      if (!r.ok || !r.json || !r.json.ok) return { ok: false, why: why(r) };
      var srv = logStats(mergeParts(r.json.parts).gymawi_log);
      if (srv.days === local.days && srv.items === local.items && srv.len === local.len) return { ok: true };
      return { ok: false, mismatch: true,
        why: 'المراجعة بعد الحفظ لقت ' + srv.days + ' يوم / ' + srv.items + ' عنصر بدل ' + local.days + ' / ' + local.items };
    });
  }

  function finishSave(snap, okv, err) {
    saving(false);
    if (okv) { logTries = 0; logBlockedSnap = 0; lastSavedRev = snap; return true; }
    logTries++;
    if (logTries >= 3) {
      logBlockedSnap = snap;
      notice('سجلك مش بيتحفظ على السيرفر دلوقتي: ' + (err && err.message ? err.message : 'سبب غير معروف') + '. بياناتك على الموبايل زي ما هي ومش هتتمسح، وهنحاول تاني أول ما البيانات تتغير.');
    }
    return false;
  }

  function hasLocalPlan() {
    /* v403: بعد الدخول المفاتيح بتتنسخ باسم gymawi@u:<uid> والمفتاح العادي بيتشال —
       القراءة كانت من المفتاح العادي فبترجع فاضي، ومنها التعارض عمره ما اتشاف. */
    try { var g = JSON.parse(readKey('gymawi') || 'null'); return !!(g && g.p && g.T && +g.T.cal > 0); } catch (e) { return false; }
  }

  /* ===== v396: مفيش خطة محلية بتتمسح بالسكوت =====
     بنسجّل وقت آخر تعديل محلي على الخطة (pump_plan_edit)، وبنبعت الوقت ده مع الخطة للسيرفر
     (pump_at) عشان نقدر نقرر مين أحدث. الخطة اللي بتخسر بتتحفظ في pump_plan_loser
     ببياناتها وتاريخها، وبتتعرض في «المزيد» كسطر «استخدمها». */
  var LOSER = 'pump_plan_loser', EDIT = 'pump_plan_edit';
  var applyingServer = 0, userAt396 = 0;
  (function () {
    /* v397: تعديل المستخدم بس هو اللي بيسجّل وقت تعديل — إعادة حساب التطبيق للخطة وقت الفتح
       مش تعديل، وكانت بتخلي خطة قديمة تبان أحدث من خطة السيرفر. */
    try {
      ['click', 'change', 'input', 'keydown', 'touchstart', 'pointerdown'].forEach(function (ev) {
        document.addEventListener(ev, function () { userAt396 = Date.now(); }, true);
      });
    } catch (e) {}
    try {
      var si = localStorage.setItem;
      if (typeof si === 'function' && !si.__pump396) {
        var w = function (k, v) {
          try {
            if ((k === 'gymawi' || String(k).indexOf('gymawi@u:') === 0) && !applyingServer) {
              var old = null; try { old = localStorage.getItem(k); } catch (e) {}
              if (typeof v === 'string' && v !== old) {
                var s1 = planSig(old), s2 = planSig(v);
                var userish = userAt396 && (Date.now() - userAt396 < 5000);
                if (s2 && s2 !== s1 && userish) set396(EDIT, String(Date.now()));
              }
            }
          } catch (e) {}
          return si.apply(this, arguments);
        };
        w.__pump396 = 1;
        localStorage.setItem = w;
      }
    } catch (e) {}
  })();
  /* v400: المفاتيح في التطبيق بتتنسخ كمان باسم @u:<uid> بعد الدخول، فبنقرا ونكتب الاتنين. */
  function uid396() { try { return tokUid(); } catch (e) { return ''; } }
  function get396(k) {
    try { var v = localStorage.getItem(k); if (typeof v === 'string' && v) return v; } catch (e) {}
    try { var u = uid396(); if (u) { var w = localStorage.getItem(k + '@u:' + u); if (typeof w === 'string' && w) return w; } } catch (e) {}
    return null;
  }
  function set396(k, v) {
    try { localStorage.setItem(k, v); } catch (e) {}
    try { var u = uid396(); if (u) localStorage.setItem(k + '@u:' + u, v); } catch (e) {}
  }
  function del396(k) {
    try { localStorage.removeItem(k); } catch (e) {}
    try { var u = uid396(); if (u) localStorage.removeItem(k + '@u:' + u); } catch (e) {}
  }
  function localEditAt() { try { return +(get396(EDIT) || 0); } catch (e) { return 0; } }

  /* ===== v401: قرار التعارض — مصدر واحد، وبيتاخد قبل أي رفع =====
     القاعدة (بموافقة صاحب المنتج):
       • خطة الجهاز أحدث (pump_plan_edit > pump_at + دقيقة) → المحلية تكسب وتترفع، وخطة السيرفر تتحفظ في pump_plan_loser.
       • خطة السيرفر أحدث أو مساوية، أو مفيش تاريخ على الجهاز → السيرفر يكسب، وخطة الجهاز تتحفظ في pump_plan_loser،
         وسطر «عندك خطة من جهازك (تاريخ) — استخدمها» يظهر في «المزيد» (#v4).
       • مفيش خطة على السيرفر → نرفع المحلية.
       • لسه مقريناش السيرفر → ممنوع رفع.
     ممنوع أي خطة تتشال من غير نسخة في loser، وممنوع رفع قبل قراءة plan_get بنجاح. */
  var srvPlan = null, srvPlanKnown = 0;
  function noteSrvPlan(data) {
    srvPlanKnown = 1;
    if (!data) { srvPlan = null; return; }
    try { srvPlan = { sig: planSig(data.gymawi), at: +(data.pump_at || 0), data: data }; } catch (e) { srvPlan = null; }
  }
  function localPlanData() {
    var keep = {};
    for (var i = 0; i < KEYS.length; i++) {
      var v = null; try { v = readKey(KEYS[i]); } catch (e) {}
      if (typeof v === 'string') keep[KEYS[i]] = v;
    }
    return keep;
  }
  /* 'push' = المحلية تكسب | 'take-server' = السيرفر يكسب | 'same' | 'unknown' (لسه مقريناش) */
  function decidePlan() {
    if (!srvPlanKnown) return 'unknown';
    if (!srvPlan) return 'push';
    var locSig = '';
    try { locSig = planSig(readKey('gymawi')); } catch (e) {}
    if (!locSig) return 'push';
    if (locSig === srvPlan.sig) return 'same';
    /* v410: أي اختلاف حقيقي = تعارض (فيه loser وسطر في «المزيد») — التاريخ بيحدد مين يكسب بس.
       استثناء واحد: نفس المدخلات والسعرات قريبة (فرق ≤ ٣٪) = إعادة حساب مش تعارض. */
    try {
      var locIn = planInSig(readKey('gymawi')), srvIn = planInSig(srvPlan.data && srvPlan.data.gymawi);
      var lc = 0, sc2 = 0;
      try { lc = +(JSON.parse(readKey('gymawi')).T || {}).cal || 0; } catch (e) {}
      try { sc2 = +(JSON.parse(srvPlan.data.gymawi).T || {}).cal || 0; } catch (e) {}
      var close = (lc > 0 && sc2 > 0) ? (Math.abs(lc - sc2) / Math.max(lc, sc2) <= 0.03) : (lc === sc2);
      if (locIn && srvIn && locIn === srvIn && close) return 'same';
    } catch (e) {}
    var le = localEditAt(), sa = srvPlan.at;
    if (le && sa && le > sa + 60000) {
      saveLoser(sa || Date.now(), srvPlan.data, 'server');
      return 'push';
    }
    saveLoser(le || Date.now(), localPlanData(), 'local');
    return 'take-server';
  }
  function takeServerPlan() {
    if (!srvPlan || !srvPlan.data) return false;
    var ok = false;
    try {
      applyingServer = 1;
      Object.keys(srvPlan.data).forEach(function (k) {
        if (KEYS.indexOf(k) < 0) return;
        if (typeof srvPlan.data[k] === 'string') { localStorage.setItem(k, srvPlan.data[k]); ok = true; }
      });
    } catch (e) { return false; } finally { applyingServer = 0; }
    try { localStorage.removeItem('pump_plan_local_offer'); } catch (e) {}
    return ok;
  }
  function saveLoser(at, data, kind) {
    try {
      var keys = Object.keys(data || {});
      if (!keys.length) return;
      set396(LOSER, JSON.stringify({ at: at || Date.now(), kind: kind || 'local', data: data }));
    } catch (e) {}
  }
  function readLoser() { try { return JSON.parse(get396(LOSER) || 'null'); } catch (e) { return null; } }
  function fmt396(ms) {
    try {
      var d = new Date(ms);
      var date = d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' });
      var tm = d.toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit' });
      return date + ' ' + tm;
    } catch (e) { return ''; }
  }
  function toast396(msg) {
    try {
      var id = 'pumpPlanToast396', old = document.getElementById(id);
      if (old) old.remove();
      var d = document.createElement('div');
      d.id = id; d.setAttribute('role', 'status');
      d.style.cssText = 'position:fixed;left:10px;right:10px;bottom:88px;z-index:335;padding:11px 14px;border-radius:14px;'
        + 'background:#101a14;border:1px solid rgba(120,200,150,.45);color:#dff5e6;font-size:12.5px;line-height:1.8;'
        + 'box-shadow:0 12px 30px rgba(0,0,0,.45)';
      d.textContent = msg;
      document.body.appendChild(d);
      setTimeout(function () { try { d.remove(); } catch (e) {} }, 7000);
    } catch (e) {}
  }
  /* سطر «عندك خطة من جهازك (تاريخ) — استخدمها» في «المزيد» (#v4) */
  function paintLoser() {
    try {
      var host = document.getElementById('v4');
      var box = document.getElementById('pumpPlanLoser');
      var lo = readLoser();
      if (!host) return;
      if (!lo || !lo.data || !lo.data.gymawi) { if (box) box.remove(); return; }
      var when = fmt396(+lo.at || Date.now());
      var isServer = lo.kind === 'server';
      var head = isServer ? ('عندك نسخة خطة من السيرفر (' + when + ')') : ('عندك خطة من جهازك (' + when + ')');
      var cal = '';
      try { var g = JSON.parse(lo.data.gymawi); if (g && g.T && +g.T.cal > 0) cal = ' — ' + Math.round(+g.T.cal) + ' سعرة'; } catch (e) {}
      if (box) {
        var t = box.querySelector('.pl396t');
        if (t) t.textContent = head + cal;
        return;
      }
      var d = document.createElement('div');
      d.id = 'pumpPlanLoser';
      d.style.cssText = 'margin:10px 14px;padding:12px 14px;border-radius:16px;background:#141a17;border:1px solid rgba(201,164,85,.5);color:#f3efe3;font-size:13px;line-height:1.8';
      d.innerHTML = '<div class="pl396t" style="font-weight:800;margin-bottom:8px">' + head + cal + '</div>'
        + '<button type="button" id="pl396use" style="width:100%;padding:11px;border-radius:12px;border:0;background:linear-gradient(180deg,#e2c37d,#c9a455);color:#0b1020;font:inherit;font-weight:800">استخدمها</button>';
      host.appendChild(d);
      var b = document.getElementById('pl396use');
      if (b) b.onclick = function () {
        try {
          var lo2 = readLoser();
          if (!lo2 || !lo2.data) return;
          Object.keys(lo2.data).forEach(function (k) { localStorage.setItem(k, lo2.data[k]); });
          set396(EDIT, String(Date.now()));
          del396(LOSER);
          if (typeof window.__pumpPlanSave === 'function') window.__pumpPlanSave('loser-restore');
          location.reload();
        } catch (e) {}
      };
    } catch (e) {}
  }
  setInterval(paintLoser, 3000);
  /* ١) حفظ تلقائي لأي تغيير — v335: كل ثانيتين + فورًا بعد أي كتابة في التطبيق */
  var pending = null, lastRev = -1, idleAt = 0, planIdleAt = 0, lastPlanSig = '';
  function planSig2() {
    try {
      var g = readKey('gymawi');
      if (typeof g !== 'string' || !g) return '';
      return g.length + '|' + g.slice(0, 60) + '|' + g.slice(-40);
    } catch (e) { return ''; }
  }
  function tick() {
    if (!sess()) return;
    /* v388: تغيير الخطة مش بيرفع rev (ده للسجل بس)، فالمؤقت كان بيقف بعد أول حفظ.
       بنقارن بصمة الخطة كل تيك ونحفظ بعد ٥ ثواني سكون. */
    var ps = planSig2();
    if (ps && ps !== lastPlanSig) { lastPlanSig = ps; planIdleAt = Date.now(); return; }
    if (ps && planIdleAt && Date.now() - planIdleAt >= 5000) { planIdleAt = 0; saveNow('plan-change'); }
    var rv = (window.__pump352 && typeof window.__pump352.rev === 'number') ? window.__pump352.rev : null;
    if (rv !== null) {
      if (rv !== lastRev) { lastRev = rv; idleAt = Date.now(); return; }      /* لسه بيتكتب: استنى */
      if (!idleAt || Date.now() - idleAt < 5000) return;                       /* debounce ٥ ثواني */
      idleAt = 0;
      saveNow('change');
      return;
    }
    /* من غير الطبقة: نسخة احتياطية بمقارنة خفيفة */
    var s = JSON.stringify(collect().data);
    if (s === last) return;
    if (!hasLocalPlan() && !collect().n) return;
    last = s;
    saveNow('change');
  }
  function watch() {
    setInterval(tick, 1500);
    document.addEventListener('change', function () { clearTimeout(pending); pending = setTimeout(tick, 1200); }, true);
    document.addEventListener('click', function () { clearTimeout(pending); pending = setTimeout(tick, 1800); }, true);
    window.addEventListener('pagehide', function () {
      try {
        var s = JSON.stringify(collect().data);
        if (s === last || !sess() || !serverChecked || !planKnown) return;
        /* v402: حتى الإغلاق ممنوع يرفع من غير قرار التعارض (decidePlan) */
        if (decidePlan() !== 'push') return;
        var c = cfg(); if (!c) return;
        Promise.resolve(pwTok()).then(function (tk) {
          if (!tk) return;
          fetch(c.url + '/rest/v1/rpc/plan_save', { method: 'POST', keepalive: true,
            headers: { apikey: c.anon || '', Authorization: 'Bearer ' + tk, 'Content-Type': 'application/json' },
            body: JSON.stringify({ p_data: (function(){ var dd = collect().data; try { dd.pump_at = String(localEditAt() || 0); } catch (e) {} return dd; })() }) });
        });
      } catch (e) {}
    });
  }
  /* ٢) استرجاع أول ما الجلسة تظهر (مرة واحدة لكل جلسة) */
  /* v365: الاسترجاع بقى مشروط بمحاولة واحدة لكل نوع، ومفيش فشل صامت:
     بنسترجع الخطة والسجل كل واحد لوحده، وبنعرض «بنسترجع بياناتك…» وأي فشل بيطلع برسالة وزر إعادة. */
  var restoreStop = 0, restoreCardEl = null, serverLogLen = 0, shrinkNoted = 0;
  /* v398: ممنوع نرفع خطة الجهاز قبل ما الاسترجاع يخلص — كان بيرفعها قبل المقارنة،
     فخطة السيرفر كانت بتتكتب من غير ما حد يشوف التعارض. */
  var restorePending = 0;
  /* v399: ممنوع نرفع خطة الجهاز قبل ما نقرا خطة السيرفر بنجاح — لو القراءة فشلت
     كنا بنرفع خطة الجهاز ونكتب فوق خطة الحساب من غير ما حد يشوف تعارض. */
  var planKnown = 0;
  /* v378: العضو اللي عنده خطة أو سجل على السيرفر مش «جديد». أول ما الاسترجاع يرجّع أي
     حاجة منهم، بنقفل الـintro والأونبوردينج وبنروح «خطتي» — مرة واحدة بس (flag)،
     وبعد ما البيانات تتحقق فعلًا، مش على مجرد وجود جلسة. */
  var arrived = 0;
  function oldMemberArrived() {
    if (arrived) return false;
    var hasPlan = false, hasLog = false;
    try { var g = JSON.parse(localStorage.getItem('gymawi') || 'null'); hasPlan = !!(g && g.T && +g.T.cal > 0); } catch (e) {}
    try {
      var full = (window.__pump352 && window.__pump352.fullLog) ? (window.__pump352.fullLog() || '') : '';
      hasLog = full.length > 200 || (localStorage.getItem('gymawi_log') || '').length > 200;
    } catch (e) {}
    if (!hasPlan && !hasLog) return false;
    arrived = 1;
    try { sessionStorage.setItem('pump_old_member', '1'); } catch (e) {}   /* v381: علامة بتفضل بعد الريلود */
    try { var I = document.getElementById('intro'); if (I) { I.classList.add('gone'); I.style.display = 'none'; } document.body.classList.remove('intro-lock'); } catch (e) {}
    try { var o = document.getElementById('onb'); if (o) { o.classList.remove('on'); o.style.display = 'none'; } } catch (e) {}
    /* v393: قرار التاب مربوط بلحظة «الاسترجاع استقر». لو مفيش تاب محفوظ لنفس صاحب الحساب،
       بنروح «خطتي» — وبنجرب تاني بعد ١.٥ ثانية عشان التطبيق بيكون لسه بيرسم التابات. */
    var goHome = function () {
      try {
        if (navOwned()) return;
        if (typeof window.tab === 'function') window.tab(1);
      } catch (e) {}
    };
    goHome();
    setTimeout(goHome, 1500);
    return true;
  }
  function navOwned() {
    try {
      var n = JSON.parse(localStorage.getItem('pump_nav_v260') || 'null');
      if (!n) return false;
      var u = tokUid();
      return !!(u && n.u === u);
    } catch (e) { return false; }
  }
  function restoreMsg(on, msg, retry) {
    try {
      if (!document.body) return;
      if (!on) { if (restoreCardEl) { restoreCardEl.style.display = 'none'; } return; }
      if (!restoreCardEl) {
        restoreCardEl = document.createElement('div');
        restoreCardEl.id = 'pumpRestore';
        restoreCardEl.setAttribute('role', 'status');
        restoreCardEl.style.cssText = 'position:fixed;left:10px;right:10px;top:10px;z-index:340;padding:11px 14px;border-radius:12px;'
          + 'background:#1b1a12;border:1px solid rgba(233,197,101,.5);color:#f2efe7;font-size:13px;line-height:1.7;'
          + 'box-shadow:0 12px 30px rgba(0,0,0,.45);font-family:inherit;text-align:center';
        document.body.appendChild(restoreCardEl);
      }
      restoreCardEl.style.display = '';
      restoreCardEl.innerHTML = '<b>' + msg + '</b>' + (retry ? '<div style="margin-top:8px"><button type="button" id="pumpRestoreAgain" '
        + 'style="padding:9px 16px;border-radius:10px;border:0;background:#e9c565;color:#191207;font:inherit;font-weight:800">إعادة المحاولة</button></div>' : '');
      if (retry) { var b = document.getElementById('pumpRestoreAgain'); if (b) b.onclick = function () { restoreStop = 0; restoreAll(true); }; }
    } catch (e) {}
  }
  function applyPlanData(d, local) {
    var safe = {}, n = 0;
    for (var i = 0; i < KEYS.length; i++) {
      var k = KEYS[i];
      if (typeof d[k] === 'string' && d[k].length < 4 * 1024 * 1024) { safe[k] = d[k]; n++; }
    }
    if (!n) return false;
    var srvSig = planSig(safe.gymawi), locSig = '';
    try { locSig = planSig(readKey('gymawi')); } catch (e) {}
    if (local && srvSig && locSig && srvSig !== locSig) {
      var keepLocal = {};
      for (var q = 0; q < KEYS.length; q++) {
        var vq = null; try { vq = localStorage.getItem(KEYS[q]); } catch (e) {}
        if (typeof vq === 'string') keepLocal[KEYS[q]] = vq;
      }
      /* v401: نفس قرار التعارض اللي بيتاخد قبل أي رفع (decidePlan) — مفيش مسارين مختلفين */
      noteSrvPlan(d);
      var dec = decidePlan();
      try { window.__pumpPlanDbg = Object.assign(window.__pumpPlanDbg || {}, { conflict: dec, localEdit: localEditAt(), srvAt: +(d.pump_at || 0) }); } catch (e) {}
      if (dec === 'push') {
        try { toast396('خطة جهازك أحدث من اللي على حسابك — خليتها هي وهترفع.'); } catch (e) {}
        return false;
      }
      if (dec === 'same') return false;      /* v406: مفيش تعارض حقيقي — مفيش loser */
      if (dec === 'take-server') {
        try { toast396('خطة حسابك أحدث — خليتها هي، ونسخة جهازك محفوظة في «المزيد».'); } catch (e) {}
      }
      try { localStorage.setItem('pump_plan_local_offer', JSON.stringify({ at: localEditAt() || Date.now(), data: keepLocal })); } catch (e) {}
    } else if (local) {
      /* v392: مفيش تعارض — نمسح أي عرض قديم عشان الكارت مايظهرش من غير داعي */
      try { localStorage.removeItem('pump_plan_local_offer'); } catch (e) {}
      return false;                 /* عنده خطته بالفعل */
    }
    try { applyingServer = 1; Object.keys(safe).forEach(function (k) { localStorage.setItem(k, safe[k]); }); return true; }
    catch (e) { return false; } finally { applyingServer = 0; }
  }
  function restoreAll(force) {
    var s = sess();
    if (!s || !s.t) return;
    if (restoreStop && !force) return;
    var key = 'pump_plan_rst_' + String(s.t).slice(-14);
    if (!force) {
      try {
        if (sessionStorage.getItem(key)) {
          /* v384: لو الاسترجاع اتعمل في الجلسة دي، لازم serverChecked يبقى true — من غيره
             plan_save مكانش بيتنادى أبدًا بعد أي ريلود، فالخطة عمرها ما بتوصل السيرفر. */
          serverChecked = true;
          return;
        }
      } catch (e) {}
    }
    restorePending = 1;
    var local = hasLocalPlan();
    var st = { planOk: false, logOk: false, planData: null, logWrote: false };
    restoreMsg(true, 'بنسترجع بياناتك…', false);
    /* v392: لو الاسترجاع اتأخر أكتر من ١٥ ثانية البانر ميفضلش معلّق للأبد */
    try { setTimeout(function () { if (!restoreStop) restoreMsg(false); }, 15000); } catch (e) {}
    api('plan_get', {}).then(function (j) {
      serverChecked = true;
      if (j && j.ok) { st.planOk = true; planKnown = 1; st.planData = j.data || null; noteSrvPlan(j.data || null); }
      try { window.__pumpPlanDbg = { at: Date.now(), planGet: j ? (j.ok ? 'ok' : 'notok') : 'null', planKnown: planKnown }; } catch (e) {}
    }, function () {}).then(function () {
      return apiPost('log_get', {}).then(function (r) {
        if (r && r.ok && r.json && r.json.ok) {
          st.logOk = true;
          try {
            var tot = 0;
            (r.json.parts || []).forEach(function (pt) { tot += ((pt && pt.data && pt.data.gymawi_log) || '').length; });
            if (tot > serverLogLen) serverLogLen = tot;
          } catch (e) {}
          try { st.logWrote = !!applyLogParts(r); } catch (e) {}
          try {
            window.__pumpRestoreDiag = { parts: (r.json.parts || []).length, chars: (function () { var t = 0; (r.json.parts || []).forEach(function (pt) { t += ((pt && pt.data && pt.data.gymawi_log) || '').length; }); return t; })(), imported: st.logWrote, at: Date.now() };
          } catch (e) {}
        }
      }, function () {});
    }).then(function () {
      var wrote = false;
      if (st.planData) { try { wrote = applyPlanData(st.planData, local); } catch (e) {} }
      restorePending = 0;
      if (!st.planOk && !st.logOk) {
        restoreStop = 1;
        restoreMsg(true, 'مقدرناش نسترجع بياناتك من السيرفر. بياناتك على الجهاز زي ما هي.', true);
        return;
      }
      try { sessionStorage.setItem(key, '1'); } catch (e) {}
      restoreMsg(false);
      if (st.logWrote || wrote) {
        /* v379: الريلود بعد ٥٠٠ مللي كان بيلغي كتابة السجل الكبير في IndexedDB قبل ما تخلص.
           بنستنى الطول يستقر (لحد ٥ ثواني) وبعدين نعمل reload، وبعد كده نظبط الشاشة. */
        var waited = 0, lastLen = -1, stableAt = 0;
        var iv = setInterval(function () {
          waited += 400;
          var len = -1;
          try { len = (window.__pump352 && window.__pump352.fullLog) ? (window.__pump352.fullLog() || '').length : -1; } catch (e) {}
          var stable = (len > 0 && len === lastLen);
          lastLen = len;
          if (stable) stableAt += 400;
          if ((stable && stableAt >= 400) || waited >= 5000) {
            clearInterval(iv);
            try { window.__pumpRestoreDiag = window.__pumpRestoreDiag || {}; window.__pumpRestoreDiag.settled = len; window.__pumpRestoreDiag.waited = waited; } catch (e) {}
            try { oldMemberArrived(); } catch (e) {}
            /* v382: إشارة «الاسترجاع استقر» — v345 بيستناها قبل ما يقرر يفتح أونبوردينج */
            try { sessionStorage.setItem('pump_restore_settled', '1'); } catch (e) {}
            try { if (st.logWrote) sessionStorage.setItem('pump_has_log', '1'); } catch (e) {}
            setTimeout(function () { try { location.reload(); } catch (e) {} }, 300);
          }
        }, 400);
      } else {
        try { oldMemberArrived(); } catch (e) {}
        try { sessionStorage.setItem('pump_restore_settled', '1'); } catch (e) {}
        if (!st.planData && local) saveNow('login-empty');
      }
    }, function () {
      restorePending = 0;
      restoreStop = 1;
      restoreMsg(true, 'مقدرناش نسترجع بياناتك من السيرفر. بياناتك على الجهاز زي ما هي.', true);
    });
  }
  function restoreOnce() { try { oldMemberArrived(); } catch (e) {} restoreAll(false); }

  watch();   /* v347: watch() مكانتش بتتنادى أصلًا، فالحفظ التلقائي كان بيعتمد على مؤقت الـ20 ثانية بس */
  setTimeout(function () { try { offerPlan(); } catch (e) {} }, 2500);
  setInterval(restoreOnce, 1500);
  setInterval(function () { if (sess()) saveNow('boot'); }, 20000);
  window.__pumpPlanSave = saveNow;
})();
