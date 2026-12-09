/* v98-signup.js — signup screen skin (black & gold) + Male/Female choice that feeds profile sex */
(function () {
  'use strict';
  var MAN = 'hero-gym.jpg', WOMAN = 'hero-gym-w.jpg';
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
        var want = en ? 'Password (6+ characters)' : '\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 (6 \u062d\u0631\u0648\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644)';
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
