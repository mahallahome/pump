/* v98-signup.js — signup screen skin (black & gold) + Male/Female choice that feeds profile sex */
(function () {
  'use strict';
  var MAN = 'hero-gym.jpg', WOMAN = 'hero-gym.jpg';
  var KEY = 'gymawi';

  /* ---------- profile sex ---------- */
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function getSex() {
    var g = load();
    return (g.p && g.p.sex === 'f') ? 'f' : 'm';
  }
  function setSex(s) {
    var g = load();
    g.p = g.p || {};
    g.p.sex = (s === 'f') ? 'f' : 'm';
    try { localStorage.setItem(KEY, JSON.stringify(g)); } catch (e) {}
    paint();
    try { document.dispatchEvent(new CustomEvent('pump:sex', { detail: g.p.sex })); } catch (e) {}
  }
  window.pumpSex = getSex;
  window.pumpSetSex = setSex;

  /* ---------- the choice stays a draft until an account is actually created ---------- */
  var DRAFT = 'gymawi.p.sexp';
  function hasSess() {
    try { if (typeof pwSess === 'function') { var q = pwSess(); if (q && q.t) return true; } } catch (e) {}
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i) || '';
        if (k.indexOf('sb-') === 0 && k.indexOf('auth-token') > -1) return true;
      }
    } catch (e) {}
    return false;
  }
  function getDraft() {
    try {
      var d = JSON.parse(localStorage.getItem(DRAFT) || 'null');
      if (!d || (d.s !== 'f' && d.s !== 'm')) return null;
      if (!d.at || (Date.now() - d.at) > 86400000) return null;
      return d;
    } catch (e) { return null; }
  }
  function setDraft(s) {
    try { localStorage.setItem(DRAFT, JSON.stringify({ s: s, at: Date.now() })); } catch (e) {}
  }
  function clearDraft() { try { localStorage.removeItem(DRAFT); } catch (e) {} }
  function shownSex() { var d = getDraft(); return d ? d.s : getSex(); }
  function choose(s) {
    if (hasSess()) { clearDraft(); setSex(s); return; }   /* already signed in: this is their own profile */
    setDraft(s); paint();
  }
  function commitDraft() { var d = getDraft(); if (d) setSex(d.s); }

  /* ---------- copy: [masculine, feminine] ---------- */
  var PAIRS = [
    ['جرّب برو 3 أيام مجانًا. سجّل حسابك وابدأ.', 'جرّبي برو 3 أيام مجانًا. سجّلي حسابك وابدئي.'],
    ['سجّل برقم موبايلك أو إيميلك', 'سجّلي برقم موبايلك أو إيميلك'],
    ['بتدخل برقم موبايلك أو إيميلك وكلمة السر. مفيش كود SMS.', 'بتدخلي برقم موبايلك أو إيميلك وكلمة السر. مفيش كود SMS.'],
    ['نسيت كلمة السر؟', 'نسيتي كلمة السر؟'],
    ['حوّل المبلغ بفودافون كاش أو إنستاباي', 'حوّلي المبلغ بفودافون كاش أو إنستاباي'],
    ['اكتب كود المرجع في ملاحظة التحويل', 'اكتبي كود المرجع في ملاحظة التحويل'],
    ['ارفع صورة التحويل', 'ارفعي صورة التحويل'],
    ['اختار الصورة', 'اختاري الصورة'],
    ['ابعت للمراجعة', 'ابعتي للمراجعة'],
    ['اشترك', 'اشتركي']
  ];

  function swap(root, sex) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var n, todo = [];
    while ((n = w.nextNode())) { if (n.nodeValue && n.nodeValue.length > 1) todo.push(n); }
    for (var i = 0; i < todo.length; i++) {
      var t = todo[i].nodeValue, out = t;
      for (var j = 0; j < PAIRS.length; j++) {
        var m = PAIRS[j][0], f = PAIRS[j][1];
        if (sex === 'f') {
          if (out.indexOf(f) < 0 && out.indexOf(m) > -1) out = out.split(m).join(f);
        } else {
          if (out.indexOf(f) > -1) out = out.split(f).join(m);
        }
      }
      if (out !== t) todo[i].nodeValue = out;
    }
  }

  /* ---------- heroes ---------- */
  function heroes(sex) {
    var src = (sex === 'f') ? WOMAN : MAN;
    var inImg = document.getElementById('in_img');
    if (inImg && inImg.getAttribute('src') !== src) inImg.setAttribute('src', src);
    var bg = document.querySelector('header.hero .hero-bg');
    if (bg) {
      if (bg.tagName === 'IMG') { if (bg.getAttribute('src') !== src) bg.setAttribute('src', src); }
      else {
        var cur = bg.style.backgroundImage || '';
        if (cur && cur.indexOf(src) < 0) bg.style.backgroundImage = 'url("' + src + '")';
      }
    }
  }

  /* ---------- the Male / Female control ---------- */
  function build() {
    var step = document.querySelector('.pws.v73acct');
    if (!step) return;
    var host = step.querySelector('div') || step;
    if (document.getElementById('sxPick')) return;
    var wrap = document.createElement('div');
    wrap.className = 'sx';
    wrap.id = 'sxPick';
    wrap.setAttribute('role', 'radiogroup');
    wrap.setAttribute('aria-label', 'Male or Female');
    wrap.innerHTML =
      '<button type="button" role="radio" data-s="m" aria-checked="false">Male</button>' +
      '<button type="button" role="radio" data-s="f" aria-checked="false">Female</button>';
    wrap.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('button[data-s]') : null;
      if (!b) return;
      choose(b.getAttribute('data-s'));
      try { if (navigator.vibrate) navigator.vibrate(8); } catch (e2) {}
    });
    var bts = wrap.querySelectorAll('button[data-s]');
    for (var bi = 0; bi < bts.length; bi++) {
      bts[bi].addEventListener('click', function (ev) {
        ev.preventDefault();
        choose(this.getAttribute('data-s'));
      });
    }
    var title = host.querySelector('b');
    if (title && title.nextSibling) host.insertBefore(wrap, title.nextSibling);
    else host.insertBefore(wrap, host.firstChild);
  }

  /* ---------- skin ---------- */
  var CSS = ''
    + '.pw{padding:0}'
    + '.pw .pwh{text-align:center;padding:6px 4px 0;position:relative}'
    + '.pw .pwh:after{content:"";position:absolute;left:50%;top:-26px;transform:translateX(-50%);width:190px;height:120px;background:radial-gradient(ellipse at center,rgba(233,197,101,.16),transparent 70%);pointer-events:none}'
    + '.pw .pwb{background:transparent;border:1px solid rgba(233,197,101,.42);color:#E9C565;font-size:10px;letter-spacing:2.4px;padding:4px 12px;border-radius:999px}'
    + '.pw .pwh h2{font-size:32px;letter-spacing:-.6px;margin:14px 0 6px;color:#F6F2E6;font-weight:800}'
    + '.pw .pwh p{color:#9AA39C;font-size:14px;margin:0}'
    + '.pw .note{color:#9AA39C}'
    + '.pw .pws.v73acct .note:not(.v73nt){display:none!important}'
    + '.pw .note[style]{background:none;border:0;border-radius:0;padding:0;margin:12px 0 0!important;font-size:12.5px!important;color:#8E968F!important;font-weight:600!important}'
    + '.pw .v92code{margin:10px 0 2px}'
    + '.pw .v92lnk{background:none;border:0;color:#8E968F;font-family:inherit;font-size:12.5px;text-decoration:underline;text-underline-offset:3px;cursor:pointer;padding:6px}'
    + '.pw .pwf{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:16px 0 6px}'
    + '.pw .pwf li{background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:11px 28px 11px 10px;font-size:12.5px;line-height:1.5;color:#D6DAD4}'
    + '.pw .pwf li:before{right:11px;top:10px;font-size:12px;color:#E9C565}'
    + '.pw .pws{margin:16px 0;gap:12px}'
    + '.pw .pws.v73acct{flex-wrap:wrap;row-gap:0}'
    + '.pw .pws.v73acct>div{flex:1 1 0;min-width:0}'
    + '.pw .pws.v73acct>#rcLink{flex:0 0 100%;order:9;margin:10px 0 0;text-align:center}'
    + '.pw .pws>i{flex:0 0 26px;height:26px;font-size:12px;background:transparent!important;border:1.5px solid rgba(233,197,101,.5);color:#E9C565!important;box-shadow:none!important}'
    + '.pw .pws>div>b{font-size:15.5px;color:#F2EFE6;margin-bottom:8px}'
    + '.pw .pws input,.pw .pws .pwph{border-radius:14px!important;background:#0E1310!important;border:1.5px solid rgba(255,255,255,.09)!important;padding:13px 14px!important;font-size:15px!important;color:#F2EFE6!important;letter-spacing:0!important}'
    + '.pw .pws input::placeholder{color:#6E776F;font-size:14px}'
    + '.pw .pws input:focus{border-color:rgba(233,197,101,.65)!important;box-shadow:0 0 0 3px rgba(233,197,101,.12)!important;outline:0}'
    + '.pw .v73ph{display:flex;flex-wrap:wrap;gap:8px;align-items:center;width:100%}'
    + '.pw .v73ph .pwph{flex:1 1 150px;min-width:0}'
    + '.pw .pwcc{width:100%!important;max-width:none!important;box-sizing:border-box}'
    + '.pw .pwcc{background:#0E1310!important;border:1.5px solid rgba(255,255,255,.09)!important;border-radius:14px!important;padding:13px 8px!important;color:#F2EFE6!important;font-size:14px!important;flex:0 0 auto;width:auto;min-width:104px;max-width:142px}'
    + '.pw .pws .eyew input{padding-left:46px!important}'
    + '.pw .pws .row{gap:8px;margin-top:4px;width:100%}'
    + '.pw .pws .row .btn{flex:1 1 0;height:50px;border-radius:14px;font-weight:800;font-size:15px;background:transparent!important;background-image:none!important;border:1.5px solid rgba(233,197,101,.34)!important;color:#E9C565!important;box-shadow:none!important;white-space:nowrap}'
    + '.pw .pws .row .btn:last-child{border-color:transparent!important;background-image:linear-gradient(180deg,#EFD79A,#C9A455)!important;color:#0B0F0C!important;box-shadow:0 10px 24px rgba(233,197,101,.22)!important}'
    + '.pw .pwup{border:1.5px dashed rgba(233,197,101,.42);border-radius:16px;padding:18px;color:#E9C565;font-weight:700;font-size:14px;background:rgba(233,197,101,.04)}'
    + '.pw .pwpay{border-radius:12px;background:#0E1310;border:1px solid rgba(255,255,255,.08)}'
    + '.pw .pwcp{background:rgba(233,197,101,.14);color:#E9C565;border:1px solid rgba(233,197,101,.3);border-radius:10px;padding:7px 12px;font-weight:800}'
    + '.pw #rcLink{display:block;margin:12px auto 0;background:none;border:0;color:#8E968F;font-family:inherit;font-size:12.5px;text-decoration:underline;text-underline-offset:3px;cursor:pointer}'
    /* Male / Female */
    + '.sx{display:flex;gap:6px;background:#0E1310;border:1.5px solid rgba(255,255,255,.09);border-radius:16px;padding:5px;margin:2px 0 14px}'
    + '.sx button{flex:1;height:44px;border:0;border-radius:12px;background:transparent;color:#8E968F;font:800 13.5px/1 system-ui,-apple-system,sans-serif;letter-spacing:.8px;cursor:pointer;transition:background .18s,color .18s,box-shadow .18s}'
    + '.sx button.on{background:linear-gradient(180deg,#EFD79A,#C9A455);color:#0B0F0C;box-shadow:0 8px 20px rgba(233,197,101,.24)}'
    + '.sx button:active{transform:scale(.99)}';

  function injectCss() {
    if (document.getElementById('v98css')) return;
    var s = document.createElement('style');
    s.id = 'v98css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  /* ---------- paint everything ---------- */
  var painting = false;
  function paint() {
    if (painting) return;
    painting = true;
    try {
      var sex = shownSex();
      var pick = document.getElementById('sxPick');
      if (pick) {
        var bs = pick.querySelectorAll('button[data-s]');
        for (var i = 0; i < bs.length; i++) {
          var on = bs[i].getAttribute('data-s') === sex;
          if (on !== bs[i].classList.contains('on')) bs[i].classList.toggle('on', on);
          bs[i].setAttribute('aria-checked', on ? 'true' : 'false');
        }
      }
      var cards = document.querySelectorAll('.paywall.card');
      for (var c = 0; c < cards.length; c++) swap(cards[c], sex);
      heroes(sex);
      /* the app's English placeholder is longer than the field: keep it short so it never clips */
      var pw = document.querySelector('.pw .pws.v73acct .eyew input');
      if (pw) {
        var en = (document.documentElement.getAttribute('lang') || '').indexOf('en') === 0;
        var want = en ? 'Password (8+ characters)' : '\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 (8 \u062d\u0631\u0648\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644)';
        if (pw.getAttribute('placeholder') !== want) pw.setAttribute('placeholder', want);
      }
    } finally { painting = false; }
  }

  function boot() {
    injectCss();
    build();
    paint();
    /* a signed-in member is never switched by a leftover tap */
    if (hasSess()) clearDraft();
    /* the draft becomes the profile sex only when a new account is really created */
    (function hookFetch() {
      var of = window.fetch;
      if (!of || of.__v98sex) return;
      var signedAt = 0;
      window.fetch = function (u, o) {
        var pr = of.apply(this, arguments);
        try {
          var s = String((u && u.url) || u);
          var m = String((o && o.method) || 'GET').toUpperCase();
          if (m === 'POST' && s.indexOf('/auth/v1/signup') > -1 && pr && pr.then) {
            pr.then(function (r) {
              if (r && r.ok) {
                signedAt = Date.now();
                setTimeout(commitDraft, 600);
                setTimeout(commitDraft, 2000);
                setTimeout(commitDraft, 5000);
                setTimeout(clearDraft, 6500);
              }
            }).catch(function () {});
          }
          if (m === 'POST' && s.indexOf('/auth/v1/token') > -1 && s.indexOf('grant_type=password') > -1 && pr && pr.then) {
            pr.then(function (r) {
              if (r && r.ok && (!signedAt || Date.now() - signedAt > 20000)) clearDraft();
            }).catch(function () {});
          }
        } catch (e) {}
        return pr;
      };
      window.fetch.__v98sex = 1;
    })();
    var mo = new MutationObserver(function () {
      if (painting) return;
      build();
      paint();
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
    document.addEventListener('click', function (e) {
      var id = e.target && e.target.id;
      if (id === 'in_lg' || id === 'lgb') setTimeout(paint, 60);
    }, true);
    setTimeout(function () { build(); paint(); }, 900);
    setTimeout(function () { build(); paint(); }, 2500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

;
/* v99-backup.js — save / restore your training data as a file.
   The workout log, weight, measurements, plan and settings live on the phone only.
   A lost or reset phone used to mean a lost history. This adds, on the privacy page next to
   "wipe device data": download a backup file, and restore from one. Nothing is sent anywhere.
   Restore writes only a fixed list of keys and checks the file before touching anything. */
(function () {
  'use strict';
  if (window.__pumpBackup) return; window.__pumpBackup = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  var KEYS = ['gymawi', 'gymawi_log', 'gymawi_prog', 'gymawi_gym', 'gymawi_ramadan', 'gymawi_shop', 'gymawi_chl',
    'gymawi_custom', 'gymawi_badges', 'gymawi_smart', 'gymawi_remind', 'gymawi_lw_rest', 'gymawi_rest', 'gymawi_w',
    'gymawi_h', 'gymawi_d', 'gymawi_water', 'cust', 'gymawi_checkin'];
  var PLAIN = {};            /* keys whose value is not JSON */
  var AT = 'pump_bk_at', MAX = 12 * 1024 * 1024;

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function $(id) { return document.getElementById(id); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function stamp(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }

  function collect() {
    var data = {}, n = 0;
    KEYS.forEach(function (k) { var v = get(k); if (typeof v === 'string') { data[k] = v; n++; } });
    return { app: 'pump', v: 1, at: new Date().toISOString(), data: data, n: n };
  }
  function days(dataStr) {
    try { var o = JSON.parse(dataStr || '{}'); return Object.keys(o).length; } catch (e) { return 0; }
  }

  function say(text, ok) {
    var m = $('bkMsg'); if (!m) return;
    m.textContent = text; m.style.color = ok ? '' : '#e0624a';
  }

  function save() {
    var b = collect();
    if (!b.n) { say(T('مفيش بيانات على الجهاز لسه.', 'There is nothing on this device yet.'), false); return; }
    var name = 'pump-backup-' + stamp(new Date()) + '.json';
    var text = JSON.stringify({ app: b.app, v: b.v, at: b.at, data: b.data });
    var done = function () {
      try { localStorage.setItem(AT, String(Date.now())); } catch (e) {}
      say(T('اتحفظت النسخة: ', 'Backup saved: ') + name, true); paint();
    };
    try {
      var file = new File([text], name, { type: 'application/json' });
      if (navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
        navigator.share({ files: [file], title: 'Pump backup' }).then(done).catch(function (e) {
          if (e && e.name === 'AbortError') return;
          download(text, name, done);
        });
        return;
      }
    } catch (e) {}
    download(text, name, done);
  }
  function download(text, name, done) {
    try {
      var u = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
      var a = document.createElement('a'); a.href = u; a.download = name;
      document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(u); if (a.parentNode) a.parentNode.removeChild(a); }, 4000);
      done();
    } catch (e) { say(T('المتصفح منع التنزيل. جرّب من Chrome أو Safari.', 'The browser blocked the download. Try Chrome or Safari.'), false); }
  }

  function check(obj) {
    if (!obj || obj.app !== 'pump' || obj.v !== 1 || !obj.data || typeof obj.data !== 'object') return null;
    var out = {}, size = 0, cnt = 0;
    for (var i = 0; i < KEYS.length; i++) {
      var k = KEYS[i], v = obj.data[k];
      if (v == null) continue;
      if (typeof v !== 'string') return null;
      size += v.length; if (size > MAX) return null;
      if (!PLAIN[k]) { try { JSON.parse(v); } catch (e) { return null; } }
      out[k] = v; cnt++;
    }
    return cnt ? { data: out, n: cnt } : null;
  }

  function pick() { var f = $('bkFile'); if (f) { f.value = ''; f.click(); } }
  function onFile(ev) {
    var f = ev.target.files && ev.target.files[0]; if (!f) return;
    if (f.size > MAX) { say(T('الملف كبير زيادة، مش نسخة من Pump.', 'That file is too large to be a Pump backup.'), false); return; }
    var r = new FileReader();
    r.onload = function () {
      var obj = null;
      try { obj = JSON.parse(String(r.result)); } catch (e) {}
      var ck = check(obj);
      if (!ck) { say(T('الملف ده مش نسخة Pump سليمة. ما اتغيّر أي حاجة.', 'This is not a valid Pump backup. Nothing was changed.'), false); return; }
      var d = days(ck.data.gymawi_log);
      var when = ''; try { when = stamp(new Date(obj.at)); } catch (e) {}
      var q = T('هتستبدل بيانات الجهاز ببيانات النسخة', 'This replaces the data on this device with the backup') +
        (when ? ' (' + when + ')' : '') + '.\n' +
        T('أيام تمرين في النسخة: ', 'Workout days in the backup: ') + d + '\n\n' +
        T('كمّل؟', 'Continue?');
      if (!window.confirm(q)) { say(T('اتلغت. ما اتغيّر أي حاجة.', 'Cancelled. Nothing was changed.'), true); return; }
      try {
        Object.keys(ck.data).forEach(function (k) { localStorage.setItem(k, ck.data[k]); });
      } catch (e) { say(T('مفيش مساحة كفاية على الجهاز.', 'Not enough storage on this device.'), false); return; }
      say(T('اتسترجعت النسخة. بيتعاد التحميل…', 'Backup restored. Reloading…'), true);
      setTimeout(function () { location.reload(); }, 900);
    };
    r.onerror = function () { say(T('مقدرتش أقرأ الملف.', 'Could not read that file.'), false); };
    r.readAsText(f);
  }

  function paint() {
    var c = $('bkCard'); if (!c) return;
    var last = parseInt(get(AT) || '0', 10);
    $('bkH').textContent = T('نسخة احتياطية لتمارينك', 'Back up your training');
    $('bkP').textContent = T('سجل التمرين والوزن والخطة محفوظين على موبايلك بس. نزّل نسخة في ملف، ولو غيّرت الموبايل أو اتمسح التطبيق ترجّعها بضغطة.',
      'Your workout log, weight and plan are stored on this phone only. Save a copy as a file, and restore it if you change phones or the app is cleared.');
    $('bkSave').textContent = T('نزّل نسخة', 'Save backup');
    $('bkLoad').textContent = T('استرجع من نسخة', 'Restore backup');
    $('bkLast').textContent = last ? (T('آخر نسخة: ', 'Last backup: ') + stamp(new Date(last))) : T('لسه ما عملتش نسخة.', 'No backup yet.');
  }

  function build() {
    var v4 = $('v4'); if (!v4 || $('bkCard')) return;
    var d = document.createElement('div'); d.id = 'bkCard'; d.className = 'card';
    d.innerHTML = '<h2 id="bkH"></h2><p class="note" id="bkP"></p>' +
      '<div class="note" id="bkLast" style="margin-bottom:8px"></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn" id="bkSave" style="flex:1 1 140px"></button>' +
      '<button type="button" class="btn out" id="bkLoad" style="flex:1 1 140px"></button></div>' +
      '<input type="file" id="bkFile" accept="application/json,.json" style="display:none">' +
      '<div class="note" id="bkMsg" style="margin-top:8px"></div>';
    var ac = $('acctCard');
    if (ac && ac.parentNode === v4 && ac.nextSibling) v4.insertBefore(d, ac.nextSibling);
    else v4.insertBefore(d, v4.firstChild);
    $('bkSave').addEventListener('click', save);
    $('bkLoad').addEventListener('click', pick);
    $('bkFile').addEventListener('change', onFile);
    paint();
  }

  function boot() {
    build();
    var ot = window.tab;
    if (typeof ot === 'function' && !ot.__bk) {
      window.tab = function () { var r = ot.apply(this, arguments); try { build(); paint(); } catch (e) {} return r; };
      window.tab.__bk = 1;
    }
    document.addEventListener('click', function (e) {
      var id = e.target && e.target.id;
      if (id === 'in_lg' || id === 'lgb') setTimeout(paint, 80);
    }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  setTimeout(function () { build(); paint(); }, 1500);
})();

;
/* v100-en-clean.js - English mode shows no Arabic letters.
   1) The About and Privacy cards are replaced with proper English text (the page is reloaded on a
      language change, so Arabic comes back by itself).
   2) Exercise names and "Targets" lines the word dictionary left half-translated get a whole English line.
   3) Safety net: any Arabic left in an English screen is cut at the dash (keeps the English head) or hidden.
      The language switch button (a single Arabic letter) and anything the member typed into a field are left alone. */
(function () {
  'use strict';
  if (window.__pumpEnClean) return; window.__pumpEnClean = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  var AR = /[\u0600-\u06FF\u0750-\u077F]/;
  var MAP = {"Incline bench press بقبضة ضيقة": "Close-grip incline bench press", "فلاي دمبل ofحدر": "Decline dumbbell fly", "كيبل فلاي of فوق لتحت": "High-to-low cable fly", "كيبل فلاي of تحت لفوق": "Low-to-high cable fly", "كيبل فلاي Intermediate": "Mid cable fly", "Incline bench press سميث": "Smith machine incline bench press", "Deadlift سومو": "Sumo deadlift", "ضغط Shoulders Barbell of الأرض (Z-Press)": "Barbell Z-press (seated on the floor)", "Dumbbell shoulder press بذراع واحدة": "Single-arm dumbbell shoulder press", "Dumbbell shoulder press of الأرض (Z-Press)": "Dumbbell Z-press (seated on the floor)", "Lateral raise كابل بذراع واحدة": "Single-arm cable lateral raise", "Lateral raise ماشين": "Machine lateral raise", "كيرل بريتشر Barbell": "Barbell preacher curl", "كيرل بريتشر Dumbbell": "Dumbbell preacher curl", "كيرل كابل Barbell": "Cable curl (straight bar)", "Hammer curl كابل بالحبل": "Rope cable hammer curl", "Dumbbell overhead triceps extension بذراع واحدة": "Single-arm dumbbell overhead triceps extension", "تراي بوش داون Barbell": "Triceps pushdown (straight bar)", "هاك Barbell squat": "Barbell hack squat", "لانجز عكسي Barbell": "Barbell reverse lunge", "لانجز عكسي Dumbbell": "Dumbbell reverse lunge", "لانجز ماشي Dumbbell": "Dumbbell walking lunge", "هيب ثراست Dumbbell": "Dumbbell hip thrust", "لانجز جانبي Dumbbell": "Dumbbell lateral lunge", "كرانش Dumbbell على Chest": "Weighted crunch (dumbbell on chest)", "وودتشوب كابل of فوق لتحت": "High-to-low cable woodchop", "وودتشوب كابل of تحت لفوق": "Low-to-high cable woodchop", "Romanian deadlift سميث": "Smith machine Romanian deadlift", "Standing calf raise ماشين": "Machine standing calf raise", "Targets: Abs الجانبي (الأوبليك)": "Targets: Obliques", "Targets: Abs العلوي": "Targets: Upper abs", "Targets: Abs العلوي — مقاومة ثابتة": "Targets: Upper abs - constant resistance", "Targets: Back + Hamstrings — ofاسب للBeginner": "Targets: Back + Hamstrings - good for beginners", "Targets: Back العريض — بيركز على Lats": "Targets: Wide back - emphasizes the lats", "Targets: Back العلوي + Rear delts": "Targets: Upper back + Rear delts", "Targets: Back العلوي + Traps — بيركز على الجزء العلوي of الDeadlift": "Targets: Upper back + Traps - focuses on the top part of the deadlift", "Targets: Back العلوي — إسناد كامل بيشيل الغش": "Targets: Upper back - full support removes cheating", "Targets: Biceps — الإسناد بيofع الغش وبيركز على الجزء السفلي": "Targets: Biceps - the support prevents cheating and emphasizes the lower part", "Targets: Biceps — ذراع واحدة بتركيز أعلى": "Targets: Biceps - one arm at a time for more focus", "Targets: Biceps — شد ثابت طول الحركة": "Targets: Biceps - constant tension through the whole movement", "Targets: Calves — الركبة مفرودة": "Targets: Calves - knees straight", "Targets: Chest + Triceps — مسار ثابت": "Targets: Chest + Triceps - fixed path", "Targets: Chest + Triceps — مسار ثابت، ofاسب للBeginner": "Targets: Chest + Triceps - fixed path, good for beginners", "Targets: Chest — شد ثابت طول الحركة": "Targets: Chest - constant tension through the whole movement", "Targets: Chest — شد ثابت في الofتصف": "Targets: Chest - constant tension in the middle of the movement", "Targets: Chest — عزل مع مسار ثابت": "Targets: Chest - isolation with a fixed path", "Targets: Chest — مدى حركة محدود وأمان للكتف": "Targets: Chest - limited range of motion, safe for the shoulder", "Targets: Chest — وقفة ثانية على Chest بتشيل الاندفاع": "Targets: Chest - a one-second pause on the chest removes momentum", "Targets: Deep calf (soleus) (سوليوس) — الركبة مثنية": "Targets: Deep calf (soleus) - knees bent", "Targets: Front delts + Triceps — مسار ثابت": "Targets: Front delts + Triceps - fixed path", "Targets: Glutes + Quads — أريح للركبة": "Targets: Glutes + Quads - easier on the knee", "Targets: Glutes الجانبية (الجلوتس ميديوس)": "Targets: Side glutes (gluteus medius)", "Targets: Glutes الجانبية — Legs واحدة": "Targets: Side glutes - one leg", "Targets: Glutes — أخف على Back of الbar": "Targets: Glutes - lighter on the back than the barbell", "Targets: Hamstrings + Back — وقفة واسعة بتقلل الانحناء": "Targets: Hamstrings + Back - a wide stance reduces the bend", "Targets: Hamstrings — عزل": "Targets: Hamstrings - isolation", "Targets: Lats + Biceps — الجهاز بيشيل جزء of وزنك": "Targets: Lats + Biceps - the machine takes part of your body weight", "Targets: Lats السفلي + Biceps": "Targets: Lower lats + Biceps", "Targets: Lats — بيركز على عرض Back": "Targets: Lats - emphasizes back width", "Targets: Lats — بيعزل Lats of غير Biceps": "Targets: Lats - isolates the lats without the biceps", "Targets: Lats — عرض Back": "Targets: Lats - back width", "Targets: Lower chest — بيركز على أسفل Chest": "Targets: Lower chest - emphasizes the lower chest", "Targets: Mid back — بيركز على سمك Back": "Targets: Mid back - emphasizes back thickness", "Targets: Mid back — مسند للصدر": "Targets: Mid back - chest supported", "Targets: Quads + Core — الbar على الكوع": "Targets: Quads + Core - bar held in front on the elbows", "Targets: Quads + Glutes — بيعلم العمق": "Targets: Quads + Glutes - teaches depth", "Targets: Quads + Glutes — مسار ثابت بيسهل Balance": "Targets: Quads + Glutes - fixed path makes balance easier", "Targets: Quads — بيقلل الضغط على Back": "Targets: Quads - reduces pressure on the back", "Targets: Quads — عزل كامل للكوادز": "Targets: Quads - full isolation of the quads", "Targets: Quads — وقفة تحت بتشيل الارتداد": "Targets: Quads - a pause at the bottom removes the bounce", "Targets: Rear delts + Back العلوي — مهم لصحة Shoulders": "Targets: Rear delts + Upper back - important for shoulder health", "Targets: Shoulders + Core — of غير مساعدة Legsين": "Targets: Shoulders + Core - without leg help", "Targets: Shoulders + Triceps — بدفعة of Legsين تسمح بوزن أتقل": "Targets: Shoulders + Triceps - a leg push allows heavier weight", "Targets: Shoulders — بيشغل Core وبيصلح الفرق بين الجنبين": "Targets: Shoulders - works the core and fixes the difference between the two sides", "Targets: Side delts — شد ثابت طول الحركة": "Targets: Side delts - constant tension through the whole movement", "Targets: Side delts — مسار ثابت": "Targets: Side delts - fixed path", "Targets: Triceps + Upper chest — بيركز على Triceps": "Targets: Triceps + Upper chest - emphasizes the triceps", "Targets: Triceps الطويل — بيتمدد أكتر": "Targets: Long head of the triceps - stretches more", "Targets: Triceps — الأساسي للتراي بالكابل": "Targets: Triceps - the staple cable triceps move", "Targets: Triceps — الحبل بيفتح الحركة في الآخر": "Targets: Triceps - the rope lets you spread the ends apart at the finish", "Targets: Triceps — الكوع للخارج بيركز على الرأس الجانبي": "Targets: Triceps - elbows out emphasizes the lateral head", "Targets: Triceps — بين البنش والفرنش": "Targets: Triceps - between the bench press and the French press", "Targets: Upper chest + Triceps — بيركز على أعلى Chest": "Targets: Upper chest + Triceps - emphasizes the upper chest", "Targets: Upper chest — بيركز على أعلى Chest": "Targets: Upper chest - emphasizes the upper chest"};
  var ABOUT = "<summary>About the app</summary>\n<p><b>Pump</b> is a simple app for gym-goers. It works out the calories and protein you need for your goal, gives you meals in grams, and includes a meal calculator and tips on food and training.</p>\n<h3>How does it calculate?</h3>\n<p>We use the Mifflin-St Jeor equation to estimate your needs, and the numbers are estimates. Nutrition values are approximate per 100 grams and vary with cooking method and product.</p>\n<h3>The nutrition doctor</h3><p>The nutrition doctor is an AI assistant. When you ask it something, the app sends your question and a summary of your data (age, height, weight, your goal, and calories and macros) to Google's Gemini service to generate the reply. Your name, email and phone number are not sent. The chat is stored on your device only, and you can delete it at any time with the \"Clear chat\" button. Google provides this service for free, which means Google may use the questions and replies to improve its products, and human reviewers may read them. So do not write your name, your number or details of your medical condition in the chat. The replies are general nutrition information, not a diagnosis, not a prescription and not a substitute for a doctor. If you have severe symptoms or a chronic illness, leave the chat and see a doctor.</p><h3>Important to know</h3>\n<p>The app is for general information only. It is not a substitute for a doctor, a dietitian or a coach. If you have a chronic illness, are pregnant or are being treated for something, ask a doctor before starting any plan. The app is not aimed at children.</p>\n<h3>App owner</h3>\n<p>Mohamed Elmasry \u00b7 Version 1.0</p><p>Support and development: <a href=\"mailto:mohamedelmasry129129@gmail.com\">mohamedelmasry129129@gmail.com</a> \u00b7 <a href=\"tel:01005891879\" dir=\"ltr\">01005891879</a></p>";
  var PRIV = "<summary>Privacy policy</summary>\n<p class=\"note\">Last updated: 5 December 2026</p>\n<h3>What is stored on your device</h3>\n<p>Age, sex, weight, height, activity and goal, your plan and meals, the foods you added, your weight and measurement history, your progress photos, your workout log, and your chats with the doctor and the training assistant. This is saved in your phone's browser. It is health data, so we handle it with care.</p>\n<h3>What is stored on the server if you create an account</h3>\n<p>Your email, your password (stored encrypted, and we cannot see it), your trial and subscription status, your daily check-ins (gym or rest), your preferences such as rest days, your challenge participation (your display name, days and streak, which other members see in the ranking), and your payment requests (the days, the transfer reference and the transfer image). If you turn on sync with your training assistant, your workout log and weights are stored as well. A backup copy of your data is also stored if you tap &quot;Save to my account&quot; in the backup card.</p>\n<h3>Who sees what</h3>\n<p>The app owner sees your email and a summary of your check-ins (last check-in and the number of gym and rest days), and reviews the transfer image to activate your subscription. Your training assistant sees your workout log and weights if you turn on sync with them. Other members only see your name in the challenge ranking. Only you can see your backup copy.</p>\n<h3>The transfer image</h3>\n<p>It is stored in a private space as proof of payment. No other member can see it, and only the app owner reviews it. Send the transfer image itself, and cover any other details that are not needed.</p>\n<h3>The nutrition doctor</h3>\n<p>Your question and the summary of your data above pass through the app's server and then to Google's Gemini service to generate the reply. The server records only how many questions you ask per day, not their text.</p>\n<h3>Meal photos</h3><p>When you take a photo of your meal, the app sends the image to the app's server and then to Google's Gemini service to estimate the dish and the grams. The photo is not stored with us or in the app after the reply. The server records only the number of photos per day. Google provides this service for free, which means Google may use the photos and replies to improve its products, and its staff may review them. Do not photograph your face, papers with your details, or anything other than food. The result is an estimate, and you edit it before logging.</p>\n<h3>Where is it stored?</h3>\n<p>Account data is stored on the Supabase service, and the app page is hosted on GitHub Pages. There are no ads and no trackers, and we do not sell your data.</p>\n<h3>External services</h3>\n<p>The page loads the Tajawal font from Google Fonts, so Google may receive your IP address and browser type like any website. If you use the barcode scanner, the barcode number is sent to the open Open Food Facts database to fetch the nutrition values.</p>\n<h3>Your data is yours</h3>\n<p>You can download a copy of your account data from the \"My account\" card at the top of this page. You can also delete what is on your device with the button below. That button clears your device only, not your account.</p>\n<button class=\"btn out\" id=\"wipeBtn\" onclick=\"wipe()\">Clear device data</button>\n<div id=\"wipeMsg\" class=\"note\"></div>\n<h3>Backup on your account</h3><p>The profile page has a &quot;Backup on your account&quot; card. When you tap &quot;Save to my account&quot;, we store a copy of your workout log, weight, measurements and plan in a row on your account, so you can bring it back on any device if your phone is lost or replaced. This is a manual copy, not automatic sync: nothing is saved until you tap the button. It is separate from coach sync, only you can see it from the app, and it is not sent to any other service. If you delete your account it is deleted with it.</p><h3>Deleting your account</h3>\n<p>To delete your account and its data, email <a href=\"mailto:mohamedelmasry129129@gmail.com\">mohamedelmasry129129@gmail.com</a> from the same email as the account, and we will delete it.</p>\n<h3>If something changes</h3>\n<p>If we change how we handle data, we will update this page and the date above.</p>\n<h3>Contact</h3>\n<p>If you turn on notifications, our server stores your phone's notification address, the reminder times and your time zone so it can reach you while the app is closed. It holds no health data. You can stop them at any time from the reminders page.</p><p>For any privacy question, contact the app owner: Mohamed Elmasry.</p><p>Support and development: <a href=\"mailto:mohamedelmasry129129@gmail.com\">mohamedelmasry129129@gmail.com</a> \u00b7 <a href=\"tel:01005891879\" dir=\"ltr\">01005891879</a></p>";

  function legal() {
    var d = Array.prototype.filter.call(document.querySelectorAll('#v4 details.acc'), function (x) { return x.id !== 'cbCard'; });
    if (d.length < 2) return;
    if (!d[0].getAttribute('data-enclean')) { d[0].innerHTML = ABOUT; d[0].setAttribute('data-enclean', '1'); }
    if (!d[1].getAttribute('data-enclean')) { d[1].innerHTML = PRIV; d[1].setAttribute('data-enclean', '1'); }
  }
  function cut(s) {
    var m = s.match(/^(.*?)\s+[\u2014\-]\s+/);
    if (m && m[1] && !AR.test(m[1])) return m[1];
    return null;
  }
  var skipTag = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, INPUT: 1 };
  /* v160: نص كتبه المستخدم (ملاحظات المجموعات، الأوسمة، كروت الإضافات) ميتترجمش وميتقصّش */
  var USER_SEL = '[data-pmp],[data-usertext],.snWrap,.snList,.stList,.nhBox,#pxSup,#pmpRec,#pmpBF,#pxBr';
  function fixText(n) {
    var v = n.nodeValue; if (!v || !AR.test(v)) return;
    var p = n.parentElement; if (!p || skipTag[p.tagName]) return;
    if (p.closest && p.closest(USER_SEL)) return;
    if (p.id === 'lgb' || p.id === 'in_lg' || (p.closest && p.closest('#lgb,#in_lg'))) return;
    var core = v.trim();
    if (core.length <= 2) return;
    var lead = v.match(/^\s*/)[0], tail = v.match(/\s*$/)[0];
    if (MAP[core]) { n.nodeValue = lead + MAP[core] + tail; return; }
    var c = cut(core);
    if (c) n.nodeValue = lead + c + tail;
    else window.__enLeft = (window.__enLeft || 0) + 1;
  }
  var ATTRS = ['aria-label', 'title', 'placeholder', 'alt'];
  function fixAttrs(root) {
    var els = root.querySelectorAll ? root.querySelectorAll('[aria-label],[title],[placeholder],[alt]') : [];
    for (var i = 0; i < els.length; i++) {
      if (els[i].closest && els[i].closest(USER_SEL)) continue;
      for (var j = 0; j < ATTRS.length; j++) {
        var v = els[i].getAttribute(ATTRS[j]);
        if (v && AR.test(v)) {
          var t = MAP[v.trim()] || cut(v.trim()) || '';
          if (t || ATTRS[j] !== 'placeholder') els[i].setAttribute(ATTRS[j], t);
        }
      }
    }
  }
  var busy = false;
  function sweep(root) {
    if (busy || !EN()) return;
    busy = true;
    try {
      legal();
      var r = root || document.body;
      var w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT, null, false), n, list = [];
      while ((n = w.nextNode())) { if (AR.test(n.nodeValue)) list.push(n); }
      for (var i = 0; i < list.length; i++) fixText(list[i]);
      fixAttrs(r);
    } catch (e) {} finally { busy = false; }
  }
  function boot() {
    if (!EN()) return;
    sweep();
    var t = null;
    new MutationObserver(function () { if (busy) return; clearTimeout(t); t = setTimeout(function () { sweep(); }, 250); })
      .observe(document.body, { childList: true, subtree: true, characterData: true });
    setTimeout(sweep, 1200); setTimeout(sweep, 3000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

;
/* v101-cloud-backup.js - one saved copy of the member's training data on their account.
   v99 saves a file; nobody remembers to export. This keeps one row per account in pump_backups
   (see supabase/migrations/20261209_user_cloud_backup.sql) and restores it on any device.
   It writes only the same whitelisted keys v99 writes, checks the payload before touching anything,
   and does nothing at all when the member is not signed in or the table is not there yet. */
(function () {
  'use strict';
  if (window.__pumpCloudBk) return; window.__pumpCloudBk = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  var KEYS = ['gymawi', 'gymawi_log', 'gymawi_prog', 'gymawi_gym', 'gymawi_ramadan', 'gymawi_shop', 'gymawi_chl',
    'gymawi_custom', 'gymawi_badges', 'gymawi_smart', 'gymawi_remind', 'gymawi_lw_rest', 'gymawi_rest', 'gymawi_w',
    'gymawi_h', 'gymawi_d', 'gymawi_water', 'cust', 'gymawi_checkin'];
  var MAX = 512 * 1024;
  var AT = 'pump_cloud_bk_at';

  function $(id) { return document.getElementById(id); }
  function say(t, ok) { var m = $('cbMsg'); if (!m) return; m.textContent = t; m.style.color = ok ? '' : '#e0624a'; }
  function cfg() { return (typeof GCFG !== 'undefined' && GCFG && GCFG.url) ? GCFG : null; }
  function tok() { try { return (typeof pwTok === 'function') ? pwTok() : null; } catch (e) { return null; } }
  function uid(t) {
    try {
      var p = String(t).split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      while (p.length % 4) p += '=';
      var o = JSON.parse(atob(p));
      return o && o.sub;
    } catch (e) { return null; }
  }
  function collect() {
    var data = {}, n = 0;
    KEYS.forEach(function (k) { var v = null; try { v = localStorage.getItem(k); } catch (e) {} if (typeof v === 'string') { data[k] = v; n++; } });
    return { data: data, n: n };
  }
  function when(ts) {
    if (!ts) return T('لسه مفيش نسخة على السيرفر', 'No copy on the server yet');
    var d = new Date(ts), now = new Date(), mins = Math.round((now - d) / 60000);
    var rel = mins < 1 ? T('دلوقتي', 'just now') : mins < 60 ? T('من ' + mins + ' دقيقة', mins + ' min ago')
      : mins < 1440 ? T('من ' + Math.round(mins / 60) + ' ساعة', Math.round(mins / 60) + ' h ago')
        : T('من ' + Math.round(mins / 1440) + ' يوم', Math.round(mins / 1440) + ' d ago');
    return T('آخر نسخة: ', 'Last copy: ') + rel;
  }
  function paint(at) {
    var l = $('cbAt'); if (!l) return;
    if (at === undefined) { try { at = localStorage.getItem(AT); } catch (e) { at = null; } }
    l.textContent = when(at ? Number(at) : null);
    var r = $('cbRestore'); if (r) r.style.display = at ? '' : 'none';
  }
  function guard() {
    var c = cfg();
    if (!c) { say(T('مش قادر أوصل للسيرفر.', 'Cannot reach the server.'), false); return Promise.resolve(null); }
    return Promise.resolve(tok()).then(function (t) {
      if (!t) { say(T('سجّل دخولك الأول عشان النسخة تتحفظ على حسابك.', 'Sign in first so the copy can be saved to your account.'), false); return null; }
      var u = uid(t);
      if (!u) { say(T('جلسة الدخول مش مظبوطة، جرّب تسجل خروج ودخول.', 'Your session looks off. Sign out and in again.'), false); return null; }
      return { c: c, t: t, u: u };
    }, function () {
      say(T('مش قادر أوصل للسيرفر.', 'Cannot reach the server.'), false); return null;
    });
  }
  function save() {
    var b = collect();
    if (!b.n) { say(T('مفيش بيانات على الجهاز لسه.', 'There is nothing on this device yet.'), false); return; }
    var text = JSON.stringify(b.data);
    if (text.length > MAX) { say(T('البيانات أكبر من الحد المسموح.', 'The data is over the size limit.'), false); return; }
    say(T('بيتحفظ…', 'Saving…'), true);
    guard().then(function (g) {
      if (!g) return;
      fetch(g.c.url + '/rest/v1/pump_backups', {
        method: 'POST',
        headers: {
          'apikey': g.c.anon || '', 'Authorization': 'Bearer ' + g.t, 'Content-Type': 'application/json',
          'Prefer': 'resolution=merge-duplicates,return=minimal'
        },
        body: JSON.stringify({ user_id: g.u, data: b.data, app_v: 1 })
      }).then(function (r) {
        if (r.status === 404) { say(T('النسخ على السيرفر مش مفعّل لسه.', 'Server backup is not switched on yet.'), false); return; }
        if (!r.ok) { say(T('مش قادر أحفظ. جرّب تاني.', 'Could not save. Try again.'), false); return; }
        try { localStorage.setItem(AT, String(Date.now())); } catch (e) {}
        paint(); say(T('اتحفظت على حسابك ✓', 'Saved to your account ✓'), true);
      }).catch(function () { say(T('الشبكة وقعت. جرّب تاني.', 'Network failed. Try again.'), false); });
    });
  }
  function restore() {
    var r = $('cbRestore');
    if (r && r.getAttribute('data-arm') !== '1') {
      r.setAttribute('data-arm', '1'); r.textContent = T('متأكد؟ ده هيستبدل بيانات الجهاز', "Sure? This replaces this device's data");
      setTimeout(function () { if (r) { r.removeAttribute('data-arm'); r.textContent = T('استرجع من السيرفر', 'Restore from the server'); } }, 6000);
      return;
    }
    if (r) { r.removeAttribute('data-arm'); r.textContent = T('استرجع من السيرفر', 'Restore from the server'); }
    say(T('بيجيب النسخة…', 'Fetching…'), true);
    guard().then(function (g) {
      if (!g) return;
      fetch(g.c.url + '/rest/v1/pump_backups?select=data,updated_at&limit=1', {
        headers: { 'apikey': g.c.anon || '', 'Authorization': 'Bearer ' + g.t }
      }).then(function (r2) { return r2.ok ? r2.json() : null; }).then(function (rows) {
        if (!rows || !rows.length || !rows[0].data) { say(T('مفيش نسخة على حسابك.', 'No copy on your account.'), false); return; }
        var data = rows[0].data, n = 0;
        if (typeof data !== 'object' || !data) { say(T('النسخة مش سليمة.', 'That copy is not valid.'), false); return; }
        var safe = {};
        KEYS.forEach(function (k) { if (typeof data[k] === 'string' && data[k].length < 4 * 1024 * 1024) { safe[k] = data[k]; n++; } });
        if (!n) { say(T('النسخة فاضية.', 'That copy is empty.'), false); return; }
        try { KEYS.forEach(function (k) { if (safe[k] !== undefined) localStorage.setItem(k, safe[k]); }); }
        catch (e) { say(T('مش قادر أكتب على الجهاز.', 'Could not write to this device.'), false); return; }
        say(T('رجعت ✓ بيعيد التحميل…', 'Restored ✓ reloading…'), true);
        setTimeout(function () { location.reload(); }, 700);
      }).catch(function () { say(T('الشبكة وقعت. جرّب تاني.', 'Network failed. Try again.'), false); });
    });
  }
  function build() {
    var v4 = $('v4'); if (!v4 || $('cbCard')) return;
    var d = document.createElement('details');
    d.className = 'card acc'; d.id = 'cbCard';
    d.innerHTML = '<summary>' + T('نسخة احتياطية على حسابك', 'Backup on your account') + '</summary>' +
      '<p class="note" id="cbAt"></p>' +
      '<p>' + T('بتتحفظ نسخة من سجل التمارين والوزن والقياسات والخطة على حسابك، فلو ضاع الموبايل أو اتغير تقدر ترجعها على أي جهاز. مفيش حاجة بتتبعت لحد تاني.',
        'A copy of your workout log, weight, measurements and plan is saved on your account, so a lost or replaced phone does not mean a lost history. Nothing is sent to anyone else.') + '</p>' +
      '<button class="btn" id="cbSave" style="box-sizing:border-box">' + T('احفظ على حسابي', 'Save to my account') + '</button> ' +
      '<button class="btn out" id="cbRestore" style="display:none;box-sizing:border-box">' + T('استرجع من السيرفر', 'Restore from the server') + '</button>' +
      '<div class="note" id="cbMsg"></div>';
    var anchor = v4.querySelector('details.acc');
    if (anchor && anchor.parentNode === v4) v4.insertBefore(d, anchor); else v4.insertBefore(d, v4.firstChild);
    $('cbSave').addEventListener('click', save);
    $('cbRestore').addEventListener('click', restore);
    paint();
  }
  function boot() {
    build();
    var t = null;
    new MutationObserver(function () { clearTimeout(t); t = setTimeout(build, 300); })
      .observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

;
/* v102-pay-watch.js - the member's payment status outside the paywall, and what happens next.
   After a receipt is uploaded the only place that said "under review" was the paywall itself, so a
   member who closed the app saw nothing, and an approval arrived silently. This keeps one card on the
   home screen and on the account page:
     new       under review, with a cancel button (once the cancel function exists) and, after 24h, a
               way to reach the owner
     approved  active, with the date the paid period runs to
     rejected  rejected, with the reason the admin wrote
   While a request is under review the plan cards are hidden so nobody pays twice. It reads the
   server's own answer (my_payment_status) and never changes money, the price or a decision. */
(function () {
  'use strict';
  if (window.__pumpPayWatch) return; window.__pumpPayWatch = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  var SUPPORT = '01005891879';
  var MAIL = 'mohamedelmasry129129@gmail.com';
  var st = null, timer = null, flip = null;

  function tok() { try { var s = (typeof pwSess === 'function') ? pwSess() : null; return s && s.t ? s.t : null; } catch (e) { return null; } }
  function cfg() { try { return (typeof GCFG !== 'undefined' && GCFG && GCFG.url) ? GCFG : null; } catch (e) { return null; } }

  function fmt(ts) {
    try {
      var d = new Date(ts);
      var m = EN() ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
        : ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
      return d.getDate() + ' ' + m[d.getMonth()] + ' ' + d.getFullYear();
    } catch (e) { return ''; }
  }
  function hours(ts) { try { return (Date.now() - new Date(ts).getTime()) / 3600000; } catch (e) { return 0; } }

  function model(j) {
    if (!j || !j.ok) return null;
    var r = j.request || null;
    if (!r) return null;
    if (r.status === 'approved') {
      return { tone: 'done', icon: '<span style="color:#7ac77a;font-weight:900">✓</span>', id: 'pwCard',
        title: T('اشتراكك شغال', 'Your subscription is active'),
        body: j.pro_until ? T('باقتك شغالة لحد ' + fmt(j.pro_until) + '.', 'Active until ' + fmt(j.pro_until) + '.')
          : T('اشتراكك اتفعّل.', 'Your subscription is active.') };
    }
    if (r.status === 'rejected') {
      return { tone: 'bad', icon: '⚠️', id: 'pwCard',
        title: T('طلب الدفع اترفض', 'Your payment request was rejected'),
        body: (r.note ? T('السبب: ' + r.note + '. ', 'Reason: ' + r.note + '. ') : '') +
          T('افتح صفحة الاشتراك وتقدر ترفع صورة تحويل تانية.', 'Open the subscription page and you can upload another transfer image.') };
    }
    if (r.status !== 'new') return null;
    if (hours(r.created_at) >= 24) {
      return { tone: 'warn', icon: '⏳', id: 'pwCard', cancel: r.id,
        title: T('طلبك لسه قيد المراجعة', 'Your request is still under review'),
        body: T('عدّى أكتر من 24 ساعة على طلبك' + (r.ref ? ' (' + r.ref + ')' : '') + '. كلّمنا على ' + SUPPORT + ' أو ' + MAIL + ' وهنظبطه على طول.',
          'It has been over 24 hours since your request' + (r.ref ? ' (' + r.ref + ')' : '') + '. Contact us on ' + SUPPORT + ' or ' + MAIL + ' and we will sort it out.') };
    }
    return { tone: 'ok', icon: '⏳', id: 'pwCard', cancel: r.id,
      title: T('طلبك قيد المراجعة', 'Your request is under review'),
      body: T('بعتته في ' + fmt(r.created_at) + '. بنفعّل الاشتراك خلال 24 ساعة، ومش محتاج تبعت تاني.',
        'Sent on ' + fmt(r.created_at) + '. We activate within 24 hours, and you do not need to send it again.') };
  }

  /* does cancel_payment_request exist yet? a zero uuid can never match a row, so the probe is inert */
  function probeCancel(c, t) {
    var cached = null, at = 0;
    try { cached = localStorage.getItem('pump_cancel_ok'); at = +(localStorage.getItem('pump_cancel_ok_at') || 0); } catch (e) {}
    if (cached !== null && (Date.now() - at) < 300000) return Promise.resolve(cached === '1');
    return fetch(c.url + '/rest/v1/rpc/cancel_payment_request', {
      method: 'POST',
      headers: { 'apikey': c.anon || '', 'Authorization': 'Bearer ' + t, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_id: '00000000-0000-0000-0000-000000000000' })
    }).then(function (r) {
      var ok = r.status !== 404;
      try { localStorage.setItem('pump_cancel_ok', ok ? '1' : '0'); localStorage.setItem('pump_cancel_ok_at', String(Date.now())); } catch (e) {}
      return ok;
    }).catch(function () { return false; });
  }

  function hidePlans(on) {
    try {
      var root = document.documentElement;
      if (on) root.setAttribute('data-pay-pending', '1'); else root.removeAttribute('data-pay-pending');
      if (!document.getElementById('pwPlanCss')) {
        var s = document.createElement('style');
        s.id = 'pwPlanCss';
        s.textContent = 'html[data-pay-pending] .pw .v73c{display:none!important}';
        document.head.appendChild(s);
      }
    } catch (e) {}
  }

  function openPay() {
    var b = Array.prototype.filter.call(document.querySelectorAll('button,a'), function (x) {
      return /ابدأ التجربة|اشترك|Try Pro|Start free trial|Start the trial|Subscribe/.test(x.textContent || '') && x.getClientRects().length;
    });
    if (b.length) { b[0].click(); return; }
    try { tab(9); } catch (e) {}
  }

  function card(m) {
    var c = document.createElement('div');
    c.className = 'card'; c.id = 'pwCard';
    var border = m.tone === 'bad' ? 'rgba(224,98,74,.55)' : m.tone === 'warn' ? 'rgba(233,197,101,.5)'
      : m.tone === 'done' ? 'rgba(122,199,122,.5)' : 'var(--line)';
    c.style.cssText = 'margin:0 0 12px;border:1px solid ' + border + ';';
    /* the cancel button only exists when the server function answers; otherwise a plain contact line */
    var btn = (m.cancel && m.cancelOk) ? '<button class="btn out" type="button" data-act="cancel" style="box-sizing:border-box;margin:8px 0 0;padding:9px 12px;font-size:13px">'
      + T('إلغاء الطلب', 'Cancel the request') + '</button>'
      : (m.cancel ? '<div class="note" style="margin:2px 0 0">' + T('محتاج تلغي أو تعدّل الطلب؟ كلّمنا على ' + SUPPORT + '.', 'Need to cancel or change the request? Contact us on ' + SUPPORT + '.') + '</div>' : '');
    c.innerHTML = '<div style="display:flex;gap:10px;align-items:flex-start">' +
      '<div style="font-size:20px;line-height:1.2">' + m.icon + '</div>' +
      '<div style="flex:1"><div style="font-weight:800;font-size:14.5px;margin-bottom:4px">' + m.title + '</div>' +
      '<div class="note" style="margin:0 0 8px">' + m.body + '</div>' +
      (m.tone === 'done' ? '' : '<button class="btn out" type="button" data-act="open" style="box-sizing:border-box;margin:0;padding:9px 12px;font-size:13px">'
        + T('افتح صفحة الاشتراك', 'Open the subscription page') + '</button>') +
      btn + '<div class="note" id="pwMsg" style="margin:8px 0 0"></div></div></div>';
    c.addEventListener('click', function (ev) {
      var b = ev.target && ev.target.closest ? ev.target.closest('button') : null;
      if (!b) return;
      var act = b.getAttribute('data-act');
      if (act === 'open') openPay();
      if (act === 'cancel') cancel(m.cancel, b);
    });
    return c;
  }

  function say(t, bad) {
    var m = document.getElementById('pwMsg'); if (!m) return;
    m.textContent = t; m.style.color = bad ? '#e0624a' : '';
  }

  function cancel(id, btn) {
    var c = cfg(), t = tok();
    if (!c || !t) return;
    if (btn && btn.getAttribute('data-arm') !== '1') {
      btn.setAttribute('data-arm', '1'); btn.textContent = T('متأكد؟ الإلغاء مش هيرجّع فلوس', 'Sure? Cancelling does not refund');
      setTimeout(function () { if (btn) { btn.removeAttribute('data-arm'); btn.textContent = T('إلغاء الطلب', 'Cancel the request'); } }, 6000);
      return;
    }
    fetch(c.url + '/rest/v1/rpc/cancel_payment_request', {
      method: 'POST',
      headers: { 'apikey': c.anon || '', 'Authorization': 'Bearer ' + t, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_id: id })
    }).then(function (r) {
      if (r.status === 404) { say(T('الإلغاء هيتفعّل قريب. كلّمنا على ' + SUPPORT + ' لو محتاج تلغي دلوقتي.', 'Cancelling is not switched on yet. Contact us on ' + SUPPORT + ' if you need it now.'), true); return; }
      return r.json().then(function (j) {
        if (j && j.ok) { say(T('اتلغى ✓', 'Cancelled ✓')); setTimeout(load, 800); }
        else say(T('مش قادر ألغي الطلب ده دلوقتي.', 'Could not cancel this request now.'), true);
      });
    }).catch(function () { say(T('الشبكة وقعت. جرّب تاني.', 'Network failed. Try again.'), true); });
  }

  function place(m) {
    var home = document.getElementById('v1');
    if (home && !home.querySelector('#pwCard')) { var a = card(m); home.insertBefore(a, home.firstChild); }
    var acct = document.getElementById('v4');
    if (acct && !acct.querySelector('#pwCard')) { var b = card(m); acct.insertBefore(b, acct.firstChild); }
  }

  function load() {
    var c = cfg(), t = tok();
    if (!c || !t) { hidePlans(false); return; }
    fetch(c.url + '/rest/v1/rpc/my_payment_status', {
      method: 'POST',
      headers: { 'apikey': c.anon || '', 'Authorization': 'Bearer ' + t, 'Content-Type': 'application/json' },
      body: '{}'
    }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      st = model(j);
      if (!st) {
        hidePlans(false);
        var gone = document.querySelectorAll('#pwCard');
        for (var gi = 0; gi < gone.length; gi++) gone[gi].parentNode.removeChild(gone[gi]);
        return;
      }
      var ready = (st.cancel ? probeCancel(c, t) : Promise.resolve(false));
      ready.then(function (ok) {
        st.cancelOk = ok;
        hidePlans(!!st.cancel);
        var old = document.getElementById('pwCard');
        var fresh = card(st);
        if (old) old.parentNode.replaceChild(fresh, old);
        place(st);
        if (!timer) timer = setInterval(load, 20000);
        /* the 24 hour promise: flip the card the moment the clock passes it, not up to 20s later */
        if (st.cancel && !flip) {
          var left = 24 * 3600000 - (Date.now() - new Date(j.request.created_at).getTime()) + 1500;
          if (left > 0 && left < 26 * 3600000) flip = setTimeout(function () { flip = null; load(); }, left);
        }
      });
    }).catch(function () {});
  }

  function boot() {
    load();
    try {
      var of = window.fetch;
      window.fetch = function (u, o) {
        var url = String(u && u.url || u || '');
        var p = of.apply(this, arguments);
        if (/\/rest\/v1\/payment_requests/.test(url) && o && String(o.method || '').toUpperCase() === 'POST') {
          p.then(function () { setTimeout(load, 1500); }).catch(function () {});
        }
        return p;
      };
    } catch (e) {}
    try {
      new MutationObserver(function () { if (st) place(st); }).observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
    setTimeout(function () { if (st) place(st); }, 3000);
    setTimeout(function () { if (st) place(st); }, 6000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

;
/* v103-auth-msg.js - say something when signing in or signing up fails.
   The sign-in form sent the request and showed nothing when it failed: a wrong password or an empty
   field left the button looking dead (verified: 400 from the auth server, no message on screen).
   This watches the auth calls the form already makes and prints one plain line under the buttons.
   It never decides who is right and never reveals whether an email is already registered. */
(function () {
  'use strict';
  if (window.__pumpAuthMsg) return; window.__pumpAuthMsg = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  var el = null;

  function show(text, ok) {
    var acct = document.querySelector('.v73acct');
    var h = acct || document.querySelector('.pw');
    if (!h) return;
    if (!el || !el.parentNode) {
      el = document.createElement('div');
      el.id = 'authMsg';
      el.style.cssText = 'display:block;width:100%;box-sizing:border-box;margin:12px 0 0;padding:0 4px;font-size:13px;line-height:1.7;font-weight:600';
      if (acct && acct.parentNode) acct.parentNode.insertBefore(el, acct.nextSibling);
      else h.appendChild(el);
    }
    el.textContent = text;
    el.style.color = ok ? '#7ac77a' : '#e0624a';
  }
  function clear() { if (el) el.textContent = ''; }
  function val(sel) {
    var e = Array.prototype.filter.call(document.querySelectorAll(sel), function (x) { return x.getClientRects().length; })[0];
    return e ? String(e.value || '').trim() : '';
  }

  var of = window.fetch;
  window.fetch = function (u, o) {
    var url = String(u && u.url || u || '');
    var p = of.apply(this, arguments);
    try {
      if (/\/auth\/v1\/token\?grant_type=password/.test(url)) {
        p.then(function (r) {
          if (r.status === 400 || r.status === 401) {
            show(T('كلمة السر غلط، أو مفيش حساب بالبيانات دي. جرّب تاني أو استخدم «نسيت كلمة السر؟».',
              'Wrong password, or no account with those details. Try again or use "Forgot password?".'));
          } else if (r.status === 429) {
            show(T('محاولات كتير في وقت قصير. استنى دقيقة وجرّب تاني.', 'Too many attempts. Wait a minute and try again.'));
          }
        }).catch(function () {
          show(T('الشبكة وقعت. اتأكد من النت وجرّب تاني.', 'The network failed. Check your connection and try again.'));
        });
      } else if (/\/auth\/v1\/signup/.test(url)) {
        p.then(function (r) {
          if (r.status >= 400) {
            show(T('مش قادرين نعمل الحساب بالبيانات دي. لو عندك حساب، استخدم «دخول». أو جرّب إيميل/رقم تاني.',
              'We could not create the account with these details. If you already have one, use "Sign in", or try another email or number.'));
          }
        }).catch(function () {
          show(T('الشبكة وقعت. اتأكد من النت وجرّب تاني.', 'The network failed. Check your connection and try again.'));
        });
      }
    } catch (e) {}
    return p;
  };

  document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('button') : null;
    if (!b || !b.closest('.pw') || !/^pwAuth\(/.test(b.getAttribute('onclick') || '')) return;
    var label = (b.textContent || '').trim();
    var fields = window.pumpAuthFields(b);
    var id = fields.identifier, pw = fields.password;
    if (!id) { ev.preventDefault(); ev.stopPropagation(); show(T('اكتب رقم موبايلك أو إيميلك الأول.', 'Enter your phone number or email first.')); return; }
    if (!pw) { ev.preventDefault(); ev.stopPropagation(); show(T('اكتب كلمة السر.', 'Enter your password.')); return; }
    if (pw.length < 6 && !/حساب جديد|New account|Create account/i.test(label)) { ev.preventDefault(); ev.stopPropagation(); show(T('كلمة السر 8 حروف على الأقل.', 'The password is at least 8 characters.')); return; }
    clear();
  }, true);

  document.addEventListener('input', function (ev) {
    if (ev.target && ev.target.closest && ev.target.closest('.pw')) clear();
  }, true);
})();

;
/* v104-onboarding.js — أول تجربة في بمب: ٦ أسئلة، سؤال واحد في الشاشة، وبعدها الخطة.
   ليه: build() كان بيشتغل أول فتح بالقيَم الافتراضية في الفورم (٢٥ سنة / ٧٥ كجم / ١٧٥ سم /
   نشاط ١.٥٥ / تضخيم)، فاي حد جديد كان بيلاقي خطة ٣٠٢٠ سعرة مش بتاعته. دلوقتي مفيش أي حساب
   قبل ما يجاوب، والأرقام كلها صفر لحد ما يدخل بياناته. اللي عنده بيانات محفوظة زي ما هو:
   restore() بيرجّع خطته، والشاشة دي مابتظهرلوش. */
(function () {
  'use strict';
  if (window.__pumpOnb) return;
  window.__pumpOnb = 1;

  var PKEY = 'gymawi';        /* الملف الشخصي + الخطة (نفس مفتاح التطبيق) */
  var OKEY = 'gymawi_onb';    /* تفضيلات الأسئلة: بيتمرن فين + الأكل اللي بيحبه */

  function en() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, b) { return en() ? b : a; }
  function $(id) { return document.getElementById(id); }
  function num(v) { var n = parseFloat(String(v == null ? '' : v).replace(/[^\d.]/g, '')); return isFinite(n) ? n : NaN; }
  function readProfile() { try { return JSON.parse(localStorage.getItem(PKEY) || 'null'); } catch (e) { return null; } }
  function readOnb() { try { var o = JSON.parse(localStorage.getItem(OKEY) || 'null'); return (o && o.v === 1) ? o : null; } catch (e) { return null; } }
  function writeOnb(o) { try { o.v = 1; o.at = Date.now(); localStorage.setItem(OKEY, JSON.stringify(o)); } catch (e) {} }

  function hasPlan() {
    var g = readProfile();
    return !!(g && g.p && g.T && g.T.cal > 0 && g.plan && g.plan.length);
  }
  function hasRealData() {
    var g = readProfile();
    if (!g || !g.p) return false;
    return num(g.p.w) > 0 && num(g.p.h) > 0 && num(g.p.age) > 0;
  }

  /* v394: عضو عنده سجل على السيرفر مش «عضو جديد» — الأونبوردينج ميفتحش عليه.
     v29-5 بيحط __pumpNeedOnboard لما مفيش خطة محليًا، وكان بيفتح «وزنك كام؟»
     لعضو عنده سجل كامل بس مفيش خطة على السيرفر. */
  function hasLogHistory() {
    try { if (sessionStorage.getItem('pump_old_member') === '1') return true; } catch (e) {}
    try { if (sessionStorage.getItem('pump_has_log') === '1') return true; } catch (e) {}
    try { return (localStorage.getItem('gymawi_log') || '').length > 200; } catch (e) { return false; }
  }
  function knownSex() {
    var g = readProfile();
    return (g && g.p && (g.p.sex === 'm' || g.p.sex === 'f')) ? g.p.sex : null;
  }

  /* ---------- الأكل اللي نعرضه في السؤال السادس (من قايمة الأكل بتاعتنا) ---------- */
  var FOODS = [
    ['chicken', 'فراخ', 'Chicken'],
    ['beef', 'لحمة', 'Beef'],
    ['fish', 'سمك', 'Fish'],
    ['tuna', 'تونة', 'Tuna'],
    ['egg', 'بيض', 'Eggs'],
    ['qareesh', 'جبنة قريش', 'Cottage cheese'],
    ['yogurt', 'زبادي', 'Yogurt'],
    ['milk', 'لبن', 'Milk'],
    ['rice', 'رز', 'Rice'],
    ['pasta', 'مكرونة', 'Pasta'],
    ['potato', 'بطاطس', 'Potato'],
    ['bread', 'عيش', 'Bread'],
    ['oats', 'شوفان', 'Oats'],
    ['foul', 'فول', 'Fava beans'],
    ['adas', 'عدس', 'Lentils'],
    ['banana', 'موز', 'Banana'],
    ['salad', 'سلطة', 'Salad'],
    ['whey', 'واي بروتين', 'Whey']
  ];

  /* ---------- تفضيلات الأكل: بتتطبّق على اختيار الوجبات ---------- */
  function prefs() {
    var o = readOnb();
    return {
      like: (o && o.like) || [],
      dislike: (o && o.dislike) || []
    };
  }
  function mealHas(meal, keys) {
    if (!meal || !meal[2]) return false;
    for (var i = 0; i < meal[2].length; i++) {
      if (keys.indexOf(meal[2][i][0]) > -1) return true;
    }
    return false;
  }
  function hideMeals(all, keep) {
    /* بنشيل الوجبة من الاختيار من غير ما نغيّر ترتيب المصفوفة، عشان أرقام الوجبات
       اللي محفوظة في الخطة (M) تفضل صح. بنرجّعها في الآخر. */
    var saved = [];
    for (var i = 0; i < all.length; i++) {
      if (keep(all[i])) continue;
      saved.push([i, all[i][2]]);
      all[i][2] = [[null, 0]];
    }
    return function () { for (var j = 0; j < saved.length; j++) all[saved[j][0]][2] = saved[j][1]; };
  }
  function wrapPicker() {
    if (typeof window.pickMeal !== 'function' || window.pickMeal.__onb) return;
    var orig = window.pickMeal;
    var wrapped = function (slot, cal, pro, taken, mk, ex) {
      var all = window.MEALS;
      if (!all || !all.length) return orig.apply(this, arguments);
      var p = prefs();
      var args = arguments;
      function pass(keep) {
        if (!keep) return orig.apply(null, args);
        var un = hideMeals(all, keep), r = null;
        try { r = orig.apply(null, args); } finally { un(); }
        return r;
      }
      var r = null;
      if (p.like.length && (slot === 'l' || slot === 'd')) {
        /* الأول: من غير الأكل اللي مش بيحبه، وبالأكل اللي بيحبه في الغدا والعشا */
        r = pass(function (m) {
          if (p.dislike.length && mealHas(m, p.dislike)) return false;
          return m[0] !== slot || mealHas(m, p.like);
        });
      }
      if (!r && p.dislike.length) r = pass(function (m) { return !mealHas(m, p.dislike); });
      if (!r) r = pass(null);
      return r;
    };
    wrapped.__onb = 1;
    window.pickMeal = wrapped;
  }
  function targets() { try { return (typeof window.T !== 'undefined' && window.T) ? window.T : null; } catch (e) { return null; } }

  /* ---------- ستايل الشاشة ---------- */
  function injectCss() {
    if ($('onbCss')) return;
    var s = document.createElement('style');
    s.id = 'onbCss';
    s.textContent = [
      '#onb{position:fixed;inset:0;z-index:190;display:none;flex-direction:column;color:#f5f2ea;overflow:hidden;',
      'background:radial-gradient(130% 50% at 50% -8%,rgba(233,197,101,.17),rgba(233,197,101,0) 60%),radial-gradient(90% 55% at 50% 106%,rgba(62,207,178,.07),rgba(62,207,178,0) 60%),linear-gradient(180deg,#080c0a,#050806 72%);',
      'padding:calc(env(safe-area-inset-top,0px) + 14px) 20px calc(env(safe-area-inset-bottom,0px) + 14px);font-family:"Tajawal",Tahoma,sans-serif}',
      '#onb.on{display:flex}',
      '#onb::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.5;',
      'background-image:radial-gradient(rgba(255,255,255,.05) 1px,transparent 1px);background-size:3px 3px}',
      '#onb .ob-top{position:relative;display:flex;align-items:center;gap:12px;margin:2px 0 24px}',
      '#onb .ob-back{width:38px;height:38px;flex:0 0 38px;border-radius:12px;border:1px solid rgba(255,255,255,.10);',
      'background:rgba(255,255,255,.05);color:#f5f2ea;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:opacity .2s}',
      '#onb .ob-back svg{width:18px;height:18px}',
      '#onb[dir="rtl"] .ob-back svg{transform:scaleX(-1)}',
      '#onb .ob-back.ghost{opacity:0;pointer-events:none}',
      '#onb .ob-skip{min-width:44px;min-height:44px;flex:0 0 auto;border:0;background:none;color:#8b9791;font-family:inherit;font-size:11.5px;font-weight:800;cursor:pointer;padding:0 6px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;-webkit-tap-highlight-color:transparent;touch-action:manipulation}',
      '#onb .ob-bars{display:flex;gap:5px;flex:1}',
      '#onb .ob-bars i{flex:1;height:4px;border-radius:99px;background:rgba(255,255,255,.10);transition:background .3s,box-shadow .3s}',
      '#onb .ob-bars i.on{background:linear-gradient(90deg,#c99b3f,#f6e2ac);box-shadow:0 0 12px rgba(233,197,101,.35)}',
      '#onb .ob-n{font-size:11.5px;font-weight:800;color:#c9a455;letter-spacing:.5px;font-variant-numeric:tabular-nums;flex:0 0 auto;margin-inline-start:2px;margin-inline-end:8px}',
      '#onb .ob-body{position:relative;flex:1;display:flex;flex-direction:column;justify-content:center;min-height:0;overflow:auto;padding:6px 0 24px}',
      '#onb .ob-body::-webkit-scrollbar{display:none}',
      '#onb .ob-step{animation:obIn .32s cubic-bezier(.2,.7,.2,1)}',
      '@keyframes obIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}',
      '#onb .ob-eyebrow{margin:0 0 10px;font-size:10.5px;font-weight:800;letter-spacing:.16em;color:#c9a455}',
      '#onb h2.ob-q{font-family:"Alexandria","Tajawal",sans-serif;margin:0 0 10px;font-size:30px;line-height:1.24;font-weight:800;letter-spacing:-.6px;color:#fbf8f1}',
      '#onb .ob-sub{margin:0 0 22px;font-size:13.5px;line-height:1.75;color:#8b9791;max-width:34ch}',
      '#onb .ob-flabel{margin:0 0 8px;font-size:11.5px;font-weight:800;color:#8b9791;letter-spacing:.2px}',
      '#onb .ob-sex{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:18px}',
      '#onb .ob-sexc{display:flex;align-items:center;justify-content:center;gap:9px;padding:15px 10px;border-radius:16px;',
      'border:1.5px solid rgba(255,255,255,.10);background:rgba(255,255,255,.035);color:#f5f2ea;font-family:inherit;font-weight:800;font-size:15px;cursor:pointer;transition:.18s}',
      '#onb .ob-sexc svg{width:20px;height:20px;fill:none;stroke:#8b9791;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}',
      '#onb .ob-sexc.on{border-color:rgba(233,197,101,.55);background:linear-gradient(180deg,rgba(233,197,101,.20),rgba(233,197,101,.05));color:#f8e8ba;box-shadow:0 0 0 3px rgba(233,197,101,.10)}',
      '#onb .ob-sexc.on svg{stroke:#e9c565}',
      '#onb .ob-numwrap{display:flex;align-items:center;justify-content:center;gap:12px;border-radius:22px;',
      'border:1.5px solid rgba(255,255,255,.10);background:linear-gradient(180deg,rgba(255,255,255,.055),rgba(255,255,255,.02));',
      'padding:16px 18px;transition:border-color .2s,box-shadow .2s}',
      '#onb .ob-numwrap:focus-within{border-color:rgba(233,197,101,.55);box-shadow:0 0 0 4px rgba(233,197,101,.10)}',
      '#onb .ob-in{flex:1;min-width:0;width:100%;box-sizing:border-box;border:0!important;background:none!important;box-shadow:none!important;border-radius:0!important;margin:0!important;padding:0!important;color:#fff;font-family:"Alexandria","Tajawal",sans-serif;',
      'font-size:44px;font-weight:800;text-align:center;letter-spacing:-1.2px;outline:none;font-variant-numeric:tabular-nums;padding:0}',
      '#onb .ob-in::placeholder{color:rgba(255,255,255,.16)}',
      '#onb .ob-in::-webkit-outer-spin-button,#onb .ob-in::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}',
      '#onb .ob-in{-moz-appearance:textfield;appearance:textfield}',
      '#onb .ob-unit{flex:0 0 auto;font-size:12.5px;font-weight:800;color:#c9a455;background:rgba(233,197,101,.12);',
      'border:1px solid rgba(233,197,101,.22);padding:7px 13px;border-radius:999px;white-space:nowrap}',
      '#onb .ob-list{display:flex;flex-direction:column;gap:10px}',
      '#onb .ob-opt{display:flex;align-items:center;gap:14px;padding:15px 16px;border-radius:18px;border:1.5px solid rgba(255,255,255,.09);',
      'background:rgba(255,255,255,.035);color:#f5f2ea;font-family:inherit;text-align:start;cursor:pointer;width:100%;transition:.18s}',
      '#onb .ob-opt .ob-ic{flex:0 0 44px;height:44px;border-radius:14px;display:flex;align-items:center;justify-content:center;',
      'background:rgba(233,197,101,.10);border:1px solid rgba(233,197,101,.18)}',
      '#onb .ob-opt .ob-ic svg{width:22px;height:22px;fill:none;stroke:#e9c565;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}',
      '#onb .ob-opt .ob-txt{flex:1;min-width:0}',
      '#onb .ob-opt .ob-txt b{display:block;font-family:"Alexandria","Tajawal",sans-serif;font-size:16px;font-weight:800;letter-spacing:-.2px}',
      '#onb .ob-opt .ob-d{display:block;font-size:12.5px;color:#8b9791;margin-top:3px}',
      '#onb .ob-opt .ob-radio{flex:0 0 22px;width:22px;height:22px;border-radius:50%;border:1.5px solid rgba(255,255,255,.18);',
      'display:flex;align-items:center;justify-content:center;transition:.18s}',
      '#onb .ob-opt.on{border-color:rgba(233,197,101,.55);background:linear-gradient(180deg,rgba(233,197,101,.16),rgba(233,197,101,.04));box-shadow:0 0 0 3px rgba(233,197,101,.08)}',
      '#onb .ob-opt.on .ob-radio{border-color:#e9c565;background:#e9c565}',
      '#onb .ob-opt.on .ob-radio::after{content:"";width:8px;height:8px;border-radius:50%;background:#1a1408}',
      '#onb .ob-chips{display:flex;flex-wrap:wrap;gap:8px;max-height:44vh;overflow:auto;padding:2px}',
      '#onb .ob-chip{border:1.5px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#f5f2ea;font-family:inherit;',
      'font-weight:700;font-size:13.5px;padding:10px 15px;border-radius:999px;cursor:pointer;transition:transform .12s,background .18s,border-color .18s}',
      '#onb .ob-chip:active{transform:scale(.96)}',
      '#onb .ob-chip.like{border-color:rgba(67,217,138,.55);background:rgba(67,217,138,.15);color:#bff5d6}',
      '#onb .ob-chip.bad{border-color:rgba(224,98,74,.5);background:rgba(224,98,74,.14);color:#ffc9c0;text-decoration:line-through}',
      '#onb .ob-leg{display:flex;gap:16px;margin-top:14px;font-size:11.5px;color:#8b9791;font-weight:700}',
      '#onb .ob-leg i{display:inline-block;width:9px;height:9px;border-radius:99px;margin-inline-end:6px;vertical-align:0}',
      '#onb .ob-foot{position:relative;margin-top:14px}',
      '#onb .ob-next{width:100%;height:56px;border:0;border-radius:18px;display:flex;align-items:center;justify-content:center;gap:10px;',
      'background:linear-gradient(180deg,#f8e8ba,#e4c37c 56%,#cfa54c);color:#191207;font-family:"Alexandria","Tajawal",sans-serif;',
      'font-weight:800;font-size:16.5px;cursor:pointer;transition:transform .14s,filter .2s;',
      'box-shadow:0 20px 38px -22px rgba(233,197,101,.75),0 1px 0 rgba(255,255,255,.6) inset}',
      '#onb .ob-next:active{transform:scale(.99);filter:brightness(.98)}',
      '#onb .ob-next svg{width:20px;height:20px}',
      '#onb[dir="rtl"] .ob-next svg{transform:scaleX(-1)}',
      '#onb .ob-next[disabled]{background:rgba(255,255,255,.055);color:rgba(245,242,234,.30);box-shadow:none;border:1px solid rgba(255,255,255,.07)}',
      '#onb .ob-hint{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:12px;font-size:11.5px;color:#6f7c75;font-weight:700}',
      '#onb .ob-later{border:0;background:none;color:#c9a455;font-family:inherit;font-size:11.5px;font-weight:800;padding:4px 2px;cursor:pointer;text-decoration:underline;text-underline-offset:3px}',
      '#onb .ob-err{color:#ff9d8d;font-size:12.5px;font-weight:700;margin-top:10px;min-height:16px}',
      '#zero .ob-cta{width:100%;margin-top:4px}',
      '#tw .twrow{display:flex;justify-content:space-between;gap:10px;padding:11px 0;border-top:1px solid rgba(255,255,255,.07);font-size:14px}',
      '#tw .twrow:first-of-type{border-top:0}',
      '#tw .twrow b{font-weight:800}',
      '#tw .twrow span{color:#8b9791;white-space:nowrap}'
    ].join('');
    document.head.appendChild(s);
  }

  /* ---------- حالة الصفر: مفيش خطة قبل البيانات ---------- */
  function zeroCard(msg) {
    return '<div class="card" id="zero">' +
      '<div class="zr"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#e9c565" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c3.6 3.2 6 6.2 6 9.4A6 6 0 0 1 6 12.4C6 9.2 8.4 6.2 12 3z"/><path d="M12 9.4v5M9.6 11.9h4.8"/></svg></div>' +
      '<h3 class="zh">' + T('خطتك لسه مش متحسبة', "Your plan isn\'t calculated yet") + '</h3>' +
      '<p class="zp">' + T('٦ أسئلة سريعة عن جسمك وهدفك، وبعدها سعراتك وخطتك وأكل النهارده جاهزين.', 'Six quick questions about your body and goal, then your calories, plan and today\'s food are ready.') + '</p>' +
      '<div class="zdots"><i class="on"></i><i></i><i></i><i></i><i></i><i></i></div>' +
      (msg ? '<div class="ob-err" style="margin:0 0 12px">' + msg + '</div>' : '') +
      '<button class="btn" onclick="' + (readDraft() ? 'pumpOnbResume()' : 'pumpOnbStart()') + '">'
        + (readDraft()
            ? T('كمّل من حيث ما وقفت — خطوة ' + (Math.min(5, Math.max(0, (readDraft().i || 0))) + 1) + ' من ٦', 'Continue where you left off — step ' + (Math.min(5, Math.max(0, (readDraft().i || 0))) + 1) + ' of 6')
            : T('ابدأ الأسئلة', 'Start the questions'))
        + '</button>' +
      '<div class="note" style="margin-top:12px">' + T('أقل من دقيقة · مفيش أي حساب من غير بياناتك.', 'Under a minute · nothing is calculated without your data.') + '</div>' +
      '</div>';
  }
  function zeroState(msg) {
    var out = $('out');
    if (out) out.innerHTML = zeroCard(msg || '');
    setZeroSub();
  }
  function setZeroSub() {
    var ds = $('dsub');
    if (!ds) return;
    var t = targets();
    if (t && t.cal > 0) return;
    ds.textContent = T('خطتك بتظهر بعد ٦ أسئلة', 'Your plan appears after 6 questions');
  }

  /* ---------- تمرين النهارده ---------- */
  var HOME_W = [
    ['ضغط (بوش أب)', 'Push-up', 3, '8–12', '8–12'],
    ['سكوات بوزن الجسم', 'Bodyweight squat', 3, '12–15', '12–15'],
    ['لانجز', 'Lunges', 3, '10 لكل رجل', '10 each leg'],
    ['جسر المؤخرة', 'Glute bridge', 3, '15', '15'],
    ['بلانك', 'Plank', 3, '30–45 ثانية', '30–45 sec']
  ];
  var START_W = [
    ['مشي سريع', 'Brisk walk', 1, '20 دقيقة', '20 min'],
    ['ضغط على الحيط', 'Wall push-up', 2, '10', '10'],
    ['سكوات للكرسي', 'Chair squat', 2, '10', '10'],
    ['بلانك', 'Plank', 2, '20 ثانية', '20 sec']
  ];
  function exRow(name, sets, reps) {
    return '<div class="twrow"><b>' + name + '</b><span dir="ltr" style="unicode-bidi:isolate">' + sets + ' × ' + reps + '</span></div>';
  }
  function workoutData() {
    var o = readOnb() || {};
    var place = o.place || 'gym';
    var d = new Date().getDay();
    if (place === 'home') return { title: T('تمرين البيت', 'Home workout'), rows: HOME_W.map(function (x) { return exRow(en() ? x[1] : x[0], x[2], en() ? x[4] : x[3]); }) };
    if (place === 'none') return { title: T('بداية خفيفة', 'A light start'), rows: START_W.map(function (x) { return exRow(en() ? x[1] : x[0], x[2], en() ? x[4] : x[3]); }) };
    var split = ['push', 'pull', 'legs'][d % 3];
    var label = { push: T('دفع: صدر + كتف + تراي', 'Push: chest, shoulder, triceps'), pull: T('سحب: ضهر + باي', 'Pull: back, biceps'), legs: T('رجل', 'Legs') }[split];
    var keys = (window.DAYS && window.DAYS[split]) || [];
    var rows = [];
    for (var i = 0; i < keys.length; i++) {
      var e = (window.EXD || {})[keys[i]];
      if (!e) continue;
      var reps = e[2] && e[3] ? (e[2] + '–' + e[3]) : (e[2] || '');
      rows.push(exRow(e[0], e[1], reps));
    }
    if (!rows.length) return null;
    return { title: label, rows: rows };
  }
  function insertWorkout() {
    var out = $('out');
    if (!out) return;
    var old = $('tw');
    if (old) old.parentNode.removeChild(old);
    if (!readOnb()) return;
    var tg = targets();
    if (!(tg && tg.cal > 0)) return;
    var w = workoutData();
    if (!w) return;
    var card = document.createElement('div');
    card.className = 'card';
    card.id = 'tw';
    card.innerHTML = '<div class="dh"><b>' + T('تمرين النهارده', "Today's workout") + '</b><span class="note">' + w.title + '</span></div>' +
      w.rows.join('') +
      '<div class="note" style="margin-top:10px">' + T('اقتراح من مكتبة التمارين. البرنامج الكامل واللوج في «تمريني».', 'A suggestion from the exercise library. The full program and log are in Workouts.') + '</div>' +
      '<button class="btn out" style="margin-top:10px" onclick="tab(7)">' + T('البرنامج الكامل في «تمريني»', 'Full program in Workouts') + '</button>';
    /* بعد كارت «احتياجك اليومي» على طول، قبل وجبات الخطة */
    var cards = out.querySelectorAll('.card');
    if (cards.length > 1) out.insertBefore(card, cards[1]);
    else out.appendChild(card);
  }

  /* ---------- الشاشة ---------- */
  var st = { i: 0, sex: null, w: '', h: '', age: '', goal: '', place: '', like: [], dislike: [], tried: {} };
  /* v354: إجابات الأونبوردينج بتتحفظ أول بأول في مساحة العضو، فلو الصفحة اتعملها reload
     في نص الأسئلة بيرجع لنفس الخطوة بنفس الإجابات بدل ما يبدأ من الأول. */
  var DKEY = 'gymawi_onb_draft';
  function saveDraft() {
    try {
      localStorage.setItem(DKEY, JSON.stringify({ v: 1, at: Date.now(), i: st.i, sex: st.sex, w: st.w, h: st.h,
        age: st.age, goal: st.goal, place: st.place, like: st.like, dislike: st.dislike }));
    } catch (e) {}
  }
  function readDraft() {
    try {
      var d = JSON.parse(localStorage.getItem(DKEY) || 'null');
      if (!d || d.v !== 1) return null;
      if (!(Date.now() - (+d.at || 0) < 7 * 86400000)) return null;
      return d;
    } catch (e) { return null; }
  }
  function clearDraft() { try { localStorage.removeItem(DKEY); } catch (e) {} }
  var el = null;

  function limits() {
    return {
      w: [35, 250], h: [120, 230], age: [13, 90]
    };
  }
  function valid(i) {
    var L = limits();
    if (i === 0) return st.w !== '' && num(st.w) >= L.w[0] && num(st.w) <= L.w[1] && (st.sex === 'm' || st.sex === 'f');
    if (i === 1) return st.h !== '' && num(st.h) >= L.h[0] && num(st.h) <= L.h[1];
    if (i === 2) return st.age !== '' && num(st.age) >= L.age[0] && num(st.age) <= L.age[1];
    if (i === 3) return !!st.goal;
    if (i === 4) return !!st.place;
    return true;
  }
  function errFor(i) {
    if (i === 0) {
      if (st.sex !== 'm' && st.sex !== 'f') return T('اختار النوع الأول.', 'Pick your sex first.');
      if (st.w === '') return '';
      if (num(st.w) < 35 || num(st.w) > 250) return T('الوزن لازم يكون بين ٣٥ و٢٥٠ كيلو.', 'Weight should be 35 to 250 kg.');
    }
    if (i === 1 && st.h !== '' && (num(st.h) < 120 || num(st.h) > 230)) return T('الطول لازم يكون بين ١٢٠ و٢٣٠ سم.', 'Height should be 120 to 230 cm.');
    if (i === 2 && st.age !== '' && (num(st.age) < 13 || num(st.age) > 90)) return T('السن لازم يكون بين ١٣ و٩٠ سنة.', 'Age should be 13 to 90.');
    return '';
  }

  var IC = {
    male: '<circle cx="12" cy="8.6" r="4.3"/><path d="M12 12.9V21M8.4 21h7.2"/>',
    female: '<circle cx="12" cy="8.4" r="4.4"/><path d="M12 12.8V21M8.4 17.2h7.2"/>',
    cut: '<path d="M12 3c3.6 3.2 6 6.2 6 9.4A6 6 0 0 1 6 12.4C6 9.2 8.4 6.2 12 3z"/><path d="M12 9v5"/>',
    keep: '<path d="M12 4v15"/><path d="M5.5 8.5h13"/><path d="M7.8 8.5a4.2 4.2 0 0 0 8.4 0"/><path d="M8 19h8"/>',
    bulk: '<path d="M3.5 9h2.2v6H3.5zM18.3 9h2.2v6h-2.2z"/><path d="M5.7 6.8h2.6v10.4H5.7zM15.7 6.8h2.6v10.4h-2.6z"/><path d="M8.3 11h7.4v2H8.3z"/>',
    gym: '<path d="M3.5 9h2.2v6H3.5zM18.3 9h2.2v6h-2.2z"/><path d="M5.7 6.8h2.6v10.4H5.7zM15.7 6.8h2.6v10.4h-2.6z"/><path d="M8.3 11h7.4v2H8.3z"/>',
    home: '<path d="M4 11.4 12 4l8 7.4"/><path d="M6.6 10.4V20h10.8v-9.6"/><path d="M10.2 20v-4.8h3.6V20"/>',
    walk: '<circle cx="13.2" cy="4.6" r="1.7"/><path d="M11.8 8.2 9.2 11l1.6 3.2-1.4 5.6"/><path d="M11.8 8.2l2.9.8 1.9 3.3"/><path d="M10.8 14.2 14.1 16l1 3.8"/>'
  };
  function icon(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'; }
  var ARN = ['١', '٢', '٣', '٤', '٥', '٦'];
  function eyebrow(i) {
    return '<p class="ob-eyebrow">' + T('الخطوة ' + ARN[i] + ' من ٦', 'Step ' + (i + 1) + ' of 6') + '</p>';
  }
  function numField(val, unit, mode, min, max, step) {
    return '<div class="ob-numwrap"><input class="ob-in" id="obIn" type="number" inputmode="' + mode + '"' +
      (step ? ' step="' + step + '"' : '') + ' min="' + min + '" max="' + max + '" placeholder="00" value="' + (val || '') + '"' +
      ' oninput="pumpOnbVal(this.value)"><span class="ob-unit">' + unit + '</span></div>';
  }

  function stepHtml() {
    var i = st.i, h = '';
    if (i === 0) {
      h += '<div class="ob-step">';
      h += eyebrow(i);
      h += '<h2 class="ob-q">' + T('وزنك كام؟', "What's your weight?") + '</h2>';
      h += '<p class="ob-sub">' + T('الرقم اللي على الميزان الصبح، من غير هدوم تقيلة.', 'The number on the scale in the morning.') + '</p>';
      if (!knownSex()) {
        h += '<div class="ob-flabel">' + T('النوع', 'Sex') + '</div>';
        h += '<div class="ob-sex">' +
          '<button type="button" class="ob-sexc' + (st.sex === 'm' ? ' on' : '') + '" onclick="pumpOnbSex(\'m\')">' + icon(IC.male) + '<b>' + T('ذكر', 'Male') + '</b></button>' +
          '<button type="button" class="ob-sexc' + (st.sex === 'f' ? ' on' : '') + '" onclick="pumpOnbSex(\'f\')">' + icon(IC.female) + '<b>' + T('أنثى', 'Female') + '</b></button>' +
          '</div>';
      }
      h += '<div class="ob-flabel">' + T('الوزن', 'Weight') + '</div>';
      h += numField(st.w, T('كجم', 'kg'), 'decimal', 35, 200, '0.1');
      h += '<div class="ob-err">' + ((st.tried[i] || (st.w !== '' && st.sex !== 'm' && st.sex !== 'f')) ? errFor(i) : '') + '</div></div>';
    } else if (i === 1) {
      h += '<div class="ob-step">';
      h += eyebrow(i);
      h += '<h2 class="ob-q">' + T('طولك كام؟', 'How tall are you?') + '</h2>';
      h += '<p class="ob-sub">' + T('بالسنتيمتر، من غير كسور.', 'In centimetres, whole number.') + '</p>';
      h += '<div class="ob-flabel">' + T('الطول', 'Height') + '</div>';
      h += numField(st.h, T('سم', 'cm'), 'numeric', 130, 220, null);
      h += '<div class="ob-err">' + (st.tried[i] ? errFor(i) : '') + '</div></div>';
    } else if (i === 2) {
      h += '<div class="ob-step">';
      h += eyebrow(i);
      h += '<h2 class="ob-q">' + T('سنك كام؟', 'How old are you?') + '</h2>';
      h += '<p class="ob-sub">' + T('بالسنين.', 'In years.') + '</p>';
      h += '<div class="ob-flabel">' + T('السن', 'Age') + '</div>';
      h += numField(st.age, T('سنة', 'years'), 'numeric', 14, 80, null);
      h += '<div class="ob-err">' + (st.tried[i] ? errFor(i) : '') + '</div></div>';
    } else if (i === 3) {
      h += '<div class="ob-step">';
      h += eyebrow(i);
      h += '<h2 class="ob-q">' + T('هدفك إيه؟', "What's your goal?") + '</h2>';
      h += '<p class="ob-sub">' + T('ده اللي بيحدد سعراتك.', 'This sets your calories.') + '</p>';
      h += '<div class="ob-list">' +
        opt('cut', IC.cut, T('تخسيس', 'Cutting'), T('سعرات أقل من احتياجك', 'Fewer calories than you burn'), st.goal === 'cut') +
        opt('keep', IC.keep, T('تثبيت', 'Maintaining'), T('تاكل زي احتياجك بالظبط', 'Eat exactly what you burn'), st.goal === 'keep') +
        opt('bulk', IC.bulk, T('تضخيم', 'Bulking'), T('سعرات أعلى شوية', 'A bit more calories'), st.goal === 'bulk') +
        '</div></div>';
    } else if (i === 4) {
      h += '<div class="ob-step">';
      h += eyebrow(i);
      h += '<h2 class="ob-q">' + T('بتتمرن فين؟', 'Where do you train?') + '</h2>';
      h += '<p class="ob-sub">' + T('ده بيحدد نشاطك اليومي.', 'This sets your daily activity.') + '</p>';
      h += '<div class="ob-list">' +
        opt('gym', IC.gym, T('جيم', 'Gym'), T('أوزان وأجهزة', 'Weights and machines'), st.place === 'gym') +
        opt('home', IC.home, T('بيت', 'Home'), T('وزن الجسم', 'Bodyweight'), st.place === 'home') +
        opt('none', IC.walk, T('مش بتمرن', "I don't train"), T('هبدأ من الأول', 'Starting from zero'), st.place === 'none') +
        '</div></div>';
    } else {
      h += '<div class="ob-step">';
      h += eyebrow(i);
      h += '<h2 class="ob-q">' + T('أكل بتحبه أو مش بتحبه؟', 'Food you like or dislike?') + '</h2>';
      h += '<p class="ob-sub">' + T('دوسة = بتحبه، دوسة تانية = مش بتحبه، وتالتة ترجّع. اختياري.', 'One tap = you like it, second = you don\'t, third = back. Optional.') + '</p>';
      h += '<div class="ob-chips">';
      for (var f = 0; f < FOODS.length; f++) {
        var k = FOODS[f][0], cls = st.like.indexOf(k) > -1 ? 'like' : (st.dislike.indexOf(k) > -1 ? 'bad' : '');
        h += '<button type="button" class="ob-chip ' + cls + '" onclick="pumpOnbFood(\'' + k + '\')">' + (en() ? FOODS[f][2] : FOODS[f][1]) + '</button>';
      }
      h += '</div>';
      h += '<div class="ob-leg"><span><i style="background:#43d98a"></i>' + T('بحبه', 'I like it') + '</span><span><i style="background:#e0624a"></i>' + T("مش بحبه", "I don't") + '</span></div>';
      h += '</div>';
    }
    return h;
  }
  function opt(v, ic, title, sub, on) {
    return '<button type="button" class="ob-opt ' + (on ? 'on' : '') + '" onclick="pumpOnbPick(\'' + v + '\')">' +
      '<span class="ob-ic">' + icon(ic) + '</span>' +
      '<span class="ob-txt"><b>' + title + '</b><span class="ob-d">' + sub + '</span></span>' +
      '<span class="ob-radio" aria-hidden="true"></span></button>';
  }

  function render() {
    if (!el) return;
    el.setAttribute('dir', en() ? 'ltr' : 'rtl');
    var bars = '';
    for (var i = 0; i < 6; i++) bars += '<i class="' + (i <= st.i ? 'on' : '') + '"></i>';
    var last = st.i === 5;
    var arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M12.5 5.8 18.8 12l-6.3 6.2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    el.innerHTML =
      '<div class="ob-top">' +
        (st.i === 0
          ? '<button class="ob-skip" type="button" onclick="pumpOnbLater()">' + T('بعدين', 'Later') + '</button>'
          : '<button class="ob-back" type="button" onclick="pumpOnbBack()" aria-label="' + T('رجوع', 'Back') + '">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H6M11.5 5.8 5.2 12l6.3 6.2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            '</button>') +
        '<span class="ob-n">' + (st.i + 1) + '/6</span>' +
        '<div class="ob-bars">' + bars + '</div>' +
      '</div>' +
      '<div class="ob-body">' + stepHtml() + '</div>' +
      '<div class="ob-foot">' +
        '<button class="ob-next" id="obNext" type="button" ' + (valid(st.i) ? '' : 'disabled') + ' onclick="pumpOnbNext()">' +
          '<span>' + (last ? T('جهّز خطتي', 'Build my plan') : T('التالي', 'Next')) + '</span>' + arrow +
        '</button>' +
        '<div class="ob-hint"><span>' + (last ? T('دقيقة واحدة وتشوف خطتك', 'One minute to your plan') : T('٦ أسئلة بس · أقل من دقيقة', 'Just 6 questions · under a minute')) + '</span></div>' +
      '</div>';
    var inp = $('obIn');
    if (inp && !('ontouchstart' in window)) setTimeout(function () { try { inp.focus(); } catch (e) {} }, 60);
  }

  function sync() {
    var b = $('obNext');
    if (b) b.disabled = !valid(st.i);
    var e = el && el.querySelector('.ob-err');
    if (!e) return;
    /* v283: the range line shows the moment a number is typed, not only after a tap on a
       disabled button (which a member cannot tap, so he never saw why he was stuck). */
    var m = errFor(st.i);
    if (m && m.indexOf('اختار') === 0 && !st.tried[st.i]) m = '';
    e.textContent = m || '';
  }

  window.pumpOnbVal = function (v) {
    if (st.i === 0) st.w = v;
    else if (st.i === 1) st.h = v;
    else if (st.i === 2) st.age = v;
    saveDraft();
    sync();
  };
  window.pumpOnbSex = function (s) {
    st.sex = s;
    saveDraft();
    var seg = el && el.querySelectorAll('.ob-sexc');
    if (seg && seg.length === 2) {
      seg[0].className = 'ob-sexc' + (s === 'm' ? ' on' : '');
      seg[1].className = 'ob-sexc' + (s === 'f' ? ' on' : '');
    }
    sync();
  };
  window.pumpOnbPick = function (v) {
    if (st.i === 3) st.goal = v; else st.place = v;
    saveDraft();
    render();
    setTimeout(function () { window.pumpOnbNext(); }, 160);
  };
  window.pumpOnbFood = function (k) {
    var li = st.like.indexOf(k), di = st.dislike.indexOf(k);
    if (li > -1) { st.like.splice(li, 1); st.dislike.push(k); }
    else if (di > -1) { st.dislike.splice(di, 1); }
    else { st.like.push(k); }
    saveDraft();
    var chips = el.querySelectorAll('.ob-chip');
    for (var i = 0; i < FOODS.length; i++) {
      var cls = st.like.indexOf(FOODS[i][0]) > -1 ? 'ob-chip like' : (st.dislike.indexOf(FOODS[i][0]) > -1 ? 'ob-chip bad' : 'ob-chip');
      chips[i].className = cls;
    }
  };
  window.pumpOnbBack = function () { if (st.i > 0) { st.i--; saveDraft(); render(); } };
  window.pumpOnbNext = function () {
    if (!valid(st.i)) { st.tried[st.i] = true; sync(); return; }
    if (st.i < 5) { st.i++; st.tried[st.i] = false; saveDraft(); render(); return; }
    finish();
  };
  window.pumpOnbLater = function () { close(); zeroState(); };

  function applyToForm() {
    var s = $('sex'); if (s) s.value = st.sex || 'm';
    var w = $('w'); if (w) w.value = st.w;
    var h = $('h'); if (h) h.value = st.h;
    var a = $('age'); if (a) a.value = st.age;
    var g = $('goal'); if (g) g.value = st.goal;
    var act = $('act'); if (act) act.value = st.place === 'gym' ? '1.55' : (st.place === 'home' ? '1.375' : '1.2');
  }
  function finish() {
    writeOnb({ place: st.place, like: st.like, dislike: st.dislike, sex: st.sex || 'm' });
    clearDraft();
    applyToForm();
    close();
    wrapPicker();
    try { if (typeof build === 'function') build(); } catch (e) {}
    setTimeout(function () {
      var out = $('out');
      if (out && out.scrollIntoView) { try { out.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { out.scrollIntoView(); } }
    }, 260);
  }

  function open() {
    injectCss();
    if (!el) {
      el = document.createElement('div');
      el.id = 'onb';
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-modal', 'true');
      document.body.appendChild(el);
    }
    var g = readProfile();
    var _d = readDraft();
    if (_d) {
      if (typeof _d.i === 'number') st.i = Math.max(0, Math.min(5, _d.i));
      if (_d.sex) st.sex = _d.sex;
      if (_d.w != null && _d.w !== '') st.w = _d.w;
      if (_d.h != null && _d.h !== '') st.h = _d.h;
      if (_d.age != null && _d.age !== '') st.age = _d.age;
      if (_d.goal) st.goal = _d.goal;
      if (_d.place) st.place = _d.place;
      if (Array.isArray(_d.like)) st.like = _d.like;
      if (Array.isArray(_d.dislike)) st.dislike = _d.dislike;
    }
    st.sex = st.sex || knownSex();
    st.w = st.w || (g && g.p && g.p.w ? g.p.w : '');
    el.classList.add('on');
    document.documentElement.style.overflow = 'hidden';
    render();
  }
  function close() {
    if (el) el.classList.remove('on');
    document.documentElement.style.overflow = '';
  }
  /* v359: لو العضو عمل حساب وهو في نص الأسئلة، الويزارد بيكمّل من نفس الخطوة،
     ولو إجاباته كاملة الخطة بتتولد وتتحفظ من غير أي دوسة زيادة. */
  window.pumpOnbResume = function () {
    var d = readDraft();
    if (!d) return false;
    if (hasPlan()) { clearDraft(); return false; }   /* v363: عنده خطة → الرئيسية على طول */
    if (el && el.classList.contains('on')) return false;
    var done = d.w && d.h && d.age && d.goal && d.place;
    st.i = done ? 5 : Math.max(0, Math.min(5, typeof d.i === 'number' ? d.i : 0));
    st.sex = d.sex || null; st.w = d.w || ''; st.h = d.h || ''; st.age = d.age || '';
    st.goal = d.goal || ''; st.place = d.place || '';
    st.like = Array.isArray(d.like) ? d.like : []; st.dislike = Array.isArray(d.dislike) ? d.dislike : [];
    if (done) { finish(); return true; }
    open();
    return true;
  };
  window.pumpOnbStart = function () { st.i = 0; open(); };
  window.pumpOnbOpen = open;

  /* ---------- ربط الشاشة بالتطبيق ---------- */
  function hook() {
    /* draw() بتعيد رسم #out، فبنرجّع كارت تمرين النهارده بعدها */
    if (typeof window.draw === 'function' && !window.draw.__onb) {
      var d = window.draw;
      var wd = function () { var r = d.apply(this, arguments); try { insertWorkout(); } catch (e) {} return r; };
      wd.__onb = 1;
      window.draw = wd;
    }
    /* hDraw بتكتب سطر الهدف فوق الحلقات */
    if (typeof window.hDraw === 'function' && !window.hDraw.__onb) {
      var hd = window.hDraw;
      var wh = function () { var r = hd.apply(this, arguments); try { setZeroSub(); } catch (e) {} return r; };
      wh.__onb = 1;
      window.hDraw = wh;
    }
    /* build: من غير بيانات صح مفيش حساب */
    if (typeof window.build === 'function' && !window.build.__onb) {
      var b = window.build;
      var wb = function () {
        var L = limits(), wv = num($('w') && $('w').value), hv = num($('h') && $('h').value), av = num($('age') && $('age').value);
        var bad = !(wv >= L.w[0] && wv <= L.w[1] && hv >= L.h[0] && hv <= L.h[1] && av >= L.age[0] && av <= L.age[1]);
        if (bad && !hasPlan()) { zeroState(T('اكتب الوزن والطول والسن الأول.', 'Enter weight, height and age first.')); return; }
        return b.apply(this, arguments);
      };
      wb.__onb = 1;
      window.build = wb;
    }
    /* «امسح بيانات الجهاز» يرجّع الشاشة لحالة الصفر من غير خطة قديمة */
    if (typeof window.wipe === 'function' && !window.wipe.__onb) {
      var wp = window.wipe;
      var ww = function () {
        var had = null;
        try { had = localStorage.getItem(PKEY); } catch (e) {}
        var r = wp.apply(this, arguments);
        try {
          if (had && !localStorage.getItem(PKEY)) {
            localStorage.removeItem(OKEY);
            window.T = null;
            window.plan = [];
            zeroState();
          }
        } catch (e) {}
        return r;
      };
      ww.__onb = 1;
      window.wipe = ww;
    }
    /* تغيير اللغة بيعيد رسم الكروت بتاعتنا */
    if (typeof window.langNext === 'function' && !window.langNext.__onb) {
      var l = window.langNext;
      var wl = function () {
        var r = l.apply(this, arguments);
        try {
          if (el && el.classList.contains('on')) render();
          var tg = targets();
          if (!(tg && tg.cal > 0)) zeroState();
          insertWorkout();
        } catch (e) {}
        return r;
      };
      wl.__onb = 1;
      window.langNext = wl;
    }
  }

  function hookAuth() {
    if (typeof window.applyPro !== 'function' || window.applyPro.__onbResume) return;
    var ap = window.applyPro;
    var w = function () {
      var r = ap.apply(this, arguments);
      setTimeout(function () { try { if (!hasPlan()) window.pumpOnbResume(); } catch (e) {} }, 600);
      return r;
    };
    w.__onbResume = 1;
    window.applyPro = w;
  }
  function boot() {
    injectCss();
    hook();
    hookAuth();
    try { if (hasPlan() && readDraft()) clearDraft(); } catch (e) {}
    setTimeout(function () {
      try { if (!hasPlan() && readDraft()) window.pumpOnbResume(); } catch (e) {}
    }, 1800);
    var need = window.__pumpNeedOnboard;
    if (need) {
      if (hasRealData()) {
        /* عنده بيانات محفوظة بس الخطة ناقصة: بنحسب من بياناته زي الأول، من غير أسئلة */
        try { if (typeof build === 'function') build(); } catch (e) {}
      } else if (hasLogHistory()) {
        /* v394: عنده سجل — مش عضو جديد، فمنفتحش الأسئلة ونخليه يدخل على طول */
      } else {
        zeroState();
        /* بنفتح الأسئلة بعد ما شاشة الدخول تتقفل */
        var waitIntro = function () {
          var intro = $('intro');
          if (intro && !intro.classList.contains('gone') && intro.style.display !== 'none') { setTimeout(waitIntro, 350); return; }
          setTimeout(function () { if (!hasRealData() && !hasLogHistory() && !readOnb()) open(); }, 420);
        };
        waitIntro();
      }
    } else {
      var tg = targets();
      if (!(tg && tg.cal > 0)) zeroState();
      insertWorkout();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
