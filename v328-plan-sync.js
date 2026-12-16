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
  function collect() {
    var d = {}, n = 0;
    for (var i = 0; i < KEYS.length; i++) {
      if (isLogKey(KEYS[i])) continue;   /* v346: السجل بيتزامن لوحده */
      var v = null; try { v = localStorage.getItem(KEYS[i]); } catch (e) {}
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
  }
  function saveNow(reason) {
    var b = collect();
    var lg = collectLog();
    var planOk = Promise.resolve(true);
    if (b.n && serverChecked) {
      var s = JSON.stringify(b.data);
      if (s.length > MAX) { b.data = trim90(b.data); s = JSON.stringify(b.data); }
      if (s.length <= MAX) {
        planOk = api('plan_save', { p_data: b.data }).then(function (j) {
          if (j && j.ok) { try { localStorage.setItem(AT, String(Date.now())); } catch (e) {} return true; }
          return false;
        });
      } else { planOk = Promise.resolve(false); }
    }
    var logOk = Promise.resolve(true);
    if (lg.n) logOk = saveLog(lg.data);
    return Promise.all([planOk, logOk]).then(function (r) {
      /* v350: لو السجل فشل منعدّوش محفوظ — عشان المحاولات تتحسب والتنبيه يظهر */
      if (r[0] && r[1]) { last = JSON.stringify(collect().data); }
      return !!(r[0] && r[1]);
    });
  }

  /* ---------- v348: حفظ السجل على دفعات + تنبيه واضح لو فشل ---------- */
  var logTries = 0, logBlockedSnap = '';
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
  function splitLog(data) {
    /* آخر ٩٠ يوم في دفعة، والأقدم في دفعتين — بس لما السجل يبقى كبير فعلاً */
    var out = [data];
    var full = JSON.stringify(data).length;
    if (full < 2000000) return out;
    var raw = data.gymawi_log;
    if (!raw) return out;
    var obj = null; try { obj = JSON.parse(raw); } catch (e) { return out; }
    if (!obj || typeof obj !== 'object') return out;
    var keys = Object.keys(obj).filter(function (k) { return /^\d{4}-\d{2}-\d{2}$/.test(k); }).sort();
    if (keys.length < 120) return out;
    var iso = new Date(Date.now() - 90 * 86400000).toISOString().slice(0, 10);
    var recent = {}, older = [];
    keys.forEach(function (k) { if (k >= iso) recent[k] = obj[k]; else older.push(k); });
    if (!older.length) return out;
    var half = Math.ceil(older.length / 2);
    var mk = function (arr) { var o = {}; arr.forEach(function (k) { o[k] = obj[k]; }); return JSON.stringify(o); };
    var d0 = {}; Object.keys(data).forEach(function (k) { d0[k] = data[k]; });
    d0.gymawi_log = JSON.stringify(recent);
    return [d0, { gymawi_log: mk(older.slice(0, half)) }, { gymawi_log: mk(older.slice(half)) }];
  }

  /* v348: السجل بقى دفعات على السيرفر — بنجمعهم: الأقدم الأول والأحدث (part 0) هو اللي يكسب */
  function applyLogParts(res) {
    if (!res || !res.ok || !res.json) return false;
    var parts = res.json.parts;
    if (!Array.isArray(parts) || !parts.length) return false;
    var sorted = parts.slice().sort(function (a, b) { return (b.part || 0) - (a.part || 0); });
    var merged = {};
    sorted.forEach(function (pt) {
      var d = pt && pt.data;
      if (!d || typeof d !== 'object') return;
      Object.keys(d).forEach(function (k) {
        if (typeof d[k] !== 'string' || d[k].length > 8 * 1024 * 1024) return;
        if (k === 'gymawi_log') {
          var prev = null, cur = null;
          try { prev = merged[k] ? JSON.parse(merged[k]) : {}; } catch (e) { prev = {}; }
          try { cur = JSON.parse(d[k]); } catch (e) { cur = null; }
          if (cur && typeof cur === 'object') {
            var o = {};
            Object.keys(prev || {}).forEach(function (x) { o[x] = prev[x]; });
            Object.keys(cur).forEach(function (x) { o[x] = cur[x]; });   /* الأحدث يكسب */
            merged[k] = JSON.stringify(o);
          }
        } else {
          merged[k] = d[k];
        }
      });
    });
    var got = false;
    Object.keys(merged).forEach(function (k) {
      if (!localStorage.getItem(k)) { try { localStorage.setItem(k, merged[k]); got = true; } catch (e) {} }
    });
    return got;
  }

  function saveLog(data) {
    var snap = JSON.stringify(data);
    if (logBlockedSnap && logBlockedSnap === snap) return Promise.resolve(false);   /* مفيش retry لا نهائي */
    var parts = splitLog(data);
    var chain = Promise.resolve(true);
    parts.forEach(function (p, i) {
      chain = chain.then(function (prev) {
        return apiPost('log_save', { p_data: p, p_part: i }).then(function (r) {
          if (r.ok && r.json && r.json.ok) return prev;
          var why = r.error === 'no_session' ? 'الجلسة اتقطعت' : (r.error === 'network' ? 'الشبكة' : 'السيرفر');
          throw new Error(why);
        });
      });
    });
    return chain.then(function () { logTries = 0; logBlockedSnap = ''; return true; })
      .catch(function (e) {
        logTries++;
        if (logTries >= 3) {
          logBlockedSnap = snap;
          notice('سجلك كبير ومش بيتحفظ على السيرفر دلوقتي (' + (e && e.message ? e.message : 'سبب غير معروف') + '). بياناتك على الموبايل زي ما هي ومش هتتمسح، وهنحاول تاني أول ما البيانات تتغير.');
        }
        return false;
      });
  }

  function hasLocalPlan() {
    try { var g = JSON.parse(localStorage.getItem('gymawi') || 'null'); return !!(g && g.p && g.T && +g.T.cal > 0); } catch (e) { return false; }
  }
  /* ١) حفظ تلقائي لأي تغيير — v335: كل ثانيتين + فورًا بعد أي كتابة في التطبيق */
  var pending = null;
  function tick() {
    if (!sess()) return;
    var s = JSON.stringify(collect().data);
    if (s === last) return;
    if (!hasLocalPlan() && !collect().n) return;
    last = s;
    saveNow('change');
  }
  function watch() {
    setInterval(tick, 2000);
    document.addEventListener('change', function () { clearTimeout(pending); pending = setTimeout(tick, 800); }, true);
    document.addEventListener('click', function () { clearTimeout(pending); pending = setTimeout(tick, 1500); }, true);
    /* آخر فرصة قبل ما الصفحة تتقفل: بنبعت النسخة بـkeepalive */
    window.addEventListener('pagehide', function () {
      try {
        var s = JSON.stringify(collect().data);
        if (s === last || !sess() || !serverChecked) return;
        var c = cfg(); if (!c) return;
        Promise.resolve(pwTok()).then(function (tk) {
          if (!tk) return;
          fetch(c.url + '/rest/v1/rpc/plan_save', { method: 'POST', keepalive: true,
            headers: { apikey: c.anon || '', Authorization: 'Bearer ' + tk, 'Content-Type': 'application/json' },
            body: JSON.stringify({ p_data: collect().data }) });
        });
      } catch (e) {}
    });
  }
  /* ٢) استرجاع أول ما الجلسة تظهر (مرة واحدة لكل جلسة) */
  function restoreOnce() {
    var s = sess();
    if (!s || !s.t) return;
    var key = 'pump_plan_rst_' + String(s.t).slice(-14);
    try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, '1'); } catch (e) { return; }
    var local = hasLocalPlan();
    api('plan_get', {}).then(function (j) {
      serverChecked = true;
      if (!j || !j.ok) return;
      var d = j.data;
      if (!d) { if (local) saveNow('login-empty'); return; }
      var safe = {}, n = 0;
      for (var i = 0; i < KEYS.length; i++) {
        var k = KEYS[i];
        if (typeof d[k] === 'string' && d[k].length < 4 * 1024 * 1024) { safe[k] = d[k]; n++; }
      }
      if (!n) { if (local) saveNow('login-nodata'); return; }
      /* v354: الحساب عنده خطة والسيرفر عنده خطة — خطة السيرفر هي المرجع */
      var srvSig = planSig(safe.gymawi);
      var locSig = '';
      try { locSig = planSig(localStorage.getItem('gymawi')); } catch (e) {}
      if (local && srvSig && locSig && srvSig !== locSig) {
        var keepLocal = {};
        for (var q = 0; q < KEYS.length; q++) {
          var vq = null; try { vq = localStorage.getItem(KEYS[q]); } catch (e) {}
          if (typeof vq === 'string') keepLocal[KEYS[q]] = vq;
        }
        try { localStorage.setItem('pump_plan_local_offer', JSON.stringify({ at: Date.now(), data: keepLocal })); } catch (e) {}
        try { Object.keys(safe).forEach(function (k) { localStorage.setItem(k, safe[k]); }); } catch (e) {}
        apiPost('log_get', {}).then(function (lj) {
          try { applyLogParts(lj); } catch (e) {}
          setTimeout(function () { try { location.reload(); } catch (e) {} }, 400);
        });
        return;
      }
      if (local) {
        apiPost('log_get', {}).then(function (lj) {
          try { if (applyLogParts(lj)) setTimeout(function () { try { location.reload(); } catch (e) {} }, 300); } catch (e) {}
        });
        saveNow('login-push'); return;
      }   /* الجهاز ده عنده خطته: منكتبهاش بالقديم */
      try { Object.keys(safe).forEach(function (k) { localStorage.setItem(k, safe[k]); }); } catch (e) { return; }
      /* v346: السجل من جدول pump_logs — بناخد المفاتيح الناقصة بس */
      apiPost('log_get', {}).then(function (lj) {
        try { applyLogParts(lj); } catch (e) {}
        setTimeout(function () { try { location.reload(); } catch (e) {} }, 300);
      });
      return;
    });
  }
  watch();   /* v347: watch() مكانتش بتتنادى أصلًا، فالحفظ التلقائي كان بيعتمد على مؤقت الـ20 ثانية بس */
  setTimeout(function () { try { offerPlan(); } catch (e) {} }, 2500);
  setInterval(restoreOnce, 1500);
  setInterval(function () { if (sess()) saveNow('boot'); }, 20000);
  window.__pumpPlanSave = saveNow;
})();
