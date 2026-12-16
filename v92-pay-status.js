/* v92-pay-status.js — what happened to my payment?
   approve_request() already activates instantly on the server (status = approved, pro_until
   extended in the same transaction). The member just could not see any of it: the screen said
   "we review within 24 hours" forever, a rejection was silent, and after approval the app kept
   showing the paywall until the cached get_my_pro expired.
   This file adds one card on the payment screen:
     • waiting  — sent on <date>, we activate within 24 hours, the page refreshes itself
     • approved — "باقتك شغالة لحد <date>" and the app flips to PRO without a manual reload
     • rejected — the reason (when the admin typed one) and a way to send a new receipt
   plus the "عندك كود تفعيل؟" entry, which calls activate_code. The approval flow itself never
   shows a code: the server extends the period, nothing is handed to the member. */
(function () {
  'use strict';
  if (window.__pumpPayStatus) return; window.__pumpPayStatus = 1;
  var SUPA = 'https://gipkthnbydelqnfwpjao.supabase.co';
  var APIKEY = 'sb_publishable_ZQ4w9gc5DG9a6E7Sb4rluw_T8-tRcUz';
  var RPC_CACHE = 'pump_rpc_cache_v1';
  var POLL = 30000;
  var S = { req: null, until: null, isPro: false, loaded: false, msg: '', codeOpen: false, timer: null };

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(ar, en) { return EN() ? en : ar; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function tok() { try { if (typeof pwTok === 'function') { var t = pwTok(); if (t) return Promise.resolve(t); } } catch (e) {} return Promise.resolve(null); }
  function day(iso) {
    if (!iso) return '';
    try {
      var d = new Date(iso);
      if (isNaN(d.getTime())) return String(iso).slice(0, 10);
      return d.toLocaleDateString(EN() ? 'en-GB' : 'ar-EG-u-nu-latn', { day: '2-digit', month: 'long', year: 'numeric' });
    } catch (e) { return String(iso).slice(0, 10); }
  }
  function post(fn, body, t) {
    return fetch(SUPA + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: { apikey: APIKEY, authorization: 'Bearer ' + t, 'content-type': 'application/json' },
      body: JSON.stringify(body || {})
    }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
  }

  /* ---------------------------------------------------------------- data -- */
  var lastTry = 0, trying = false;
  window.__v92 = S;
  function load(force) {
    /* before sign-in there is no token; leave loaded=false so the tick retries */
    if (trying) return Promise.resolve(null);
    if (!force && Date.now() - lastTry < 2500) return Promise.resolve(null);
    lastTry = Date.now(); trying = true;
    return tok().then(function (t) {
      if (!t) { trying = false; return null; }
      return post('my_payment_status', {}, t).then(function (d) {
        trying = false;
        if (!d || d.ok === false) { S.loaded = true; paint(); return null; }
        var was = S.req && S.req.status;
        S.req = d.request || null;
        S.until = d.pro_until || null;
        S.isPro = !!d.is_pro;
        S.loaded = true;
        paint();
        if (S.req && S.req.status === 'new') later();
        return d;
      });
    });
  }
  function later() {
    if (S.timer) return;
    S.timer = setTimeout(function () { S.timer = null; load(); }, POLL);
  }

  /* the paid period is live on the server: drop the cached answer and re-verify, but keep the
     paywall on screen so the member reads "باقتك شغالة لحد ..." and taps the button */
  function refreshPro() {
    try { localStorage.removeItem(RPC_CACHE); } catch (e) {}
    try { if (typeof window.__proVerifyNow === 'function') window.__proVerifyNow(); } catch (e) {}
  }
  /* the button: now really open the app */
  function activate() {
    try { localStorage.removeItem(RPC_CACHE); } catch (e) {}
    var p = (typeof window.__proVerifyNow === 'function') ? window.__proVerifyNow() : Promise.resolve(null);
    return Promise.resolve(p).then(function (u) {
      var ok = u && !isNaN(Date.parse(u)) && Date.parse(u) > Date.now();
      if (!ok) return;
      try { if (typeof window.applyPro === 'function') window.applyPro(); } catch (e) {}
      setTimeout(function () {
        if (!document.querySelector('.pw')) return;      /* the app already dropped the paywall */
        try {
          if (sessionStorage.getItem('pump_v92_reloaded')) return;   /* never loop */
          sessionStorage.setItem('pump_v92_reloaded', '1');
        } catch (e) {}
        location.reload();
      }, 1500);
    });
  }

  /* ---------------------------------------------------------------- view -- */
  function card() {
    if (!S.loaded || !S.req) return '';
    var r = S.req, st = r.status;
    if (st === 'new') {
      return '<div class="v92c v92wait"><b>' + T('طلبك وصل وهو قيد المراجعة', 'Your request arrived and is under review') + '</b>'
        + '<span>' + T('بعتته في ', 'Sent on ') + esc(day(r.created_at))
        + T(' — بنفعّل خلال 24 ساعة، والصفحة دي بتتحدث لوحدها.', ' — we activate within 24 hours, and this page updates itself.') + '</span>'
        + '<button type="button" onclick="v92Refresh(this)">' + T('تحديث الحالة', 'Refresh status') + '</button></div>';
    }
    if (st === 'approved') {
      return '<div class="v92c v92ok"><b>' + T('تم التفعيل ✓', 'Activated ✓') + '</b>'
        + '<span>' + (S.until ? T('باقتك شغالة لحد ', 'Your plan runs until ') + esc(day(S.until)) : T('باقتك اتفعّلت.', 'Your plan is active.')) + '</span>'
        + '<button type="button" onclick="v92Go(this)">' + T('يلا نبدأ', "Let's start") + '</button></div>';
    }
    return '<div class="v92c v92no"><b>' + T('الطلب ده اترفض', 'This request was rejected') + '</b>'
      + '<span>' + (r.note ? T('السبب: ', 'Reason: ') + esc(r.note)
        : T('الصورة مش واضحة أو المبلغ مش مطابق. ارفع صورة تانية من تحت.', 'The receipt was unclear or the amount did not match. Upload a new one below.')) + '</span>'
      + '<button type="button" onclick="v92Again(this)">' + T('ارفع صورة تانية', 'Upload another') + '</button></div>';
  }
  function codeBlock() {
    if (S.isPro) return '';
    if (!S.codeOpen) {
      return '<div class="v92code"><button type="button" class="v92lnk" onclick="v92Code(this)">'
        + T('عندك كود تفعيل؟', 'Have an activation code?') + '</button></div>';
    }
    return '<div class="v92code"><div class="v92row"><input class="v92in" dir="ltr" autocomplete="off" spellcheck="false" placeholder="'
      + T('اكتب الكود', 'Enter the code') + '"><button type="button" onclick="v92Act(this)">'
      + T('فعّل', 'Activate') + '</button></div><div class="v92m">' + esc(S.msg) + '</div></div>';
  }
  function paint() {
    try {
    var pws = document.querySelectorAll('.pw');
    for (var i = 0; i < pws.length; i++) {
      var a = pws[i].querySelector('.v92st'); if (a) a.innerHTML = card();
      var b = pws[i].querySelector('.v92code'); if (b) b.innerHTML = codeBlock();
    }
    } catch (e) { window.__v92err = String(e && e.stack || e); }
  }
  function boxes(pw) {
    if (!pw) return;
    if (!pw.querySelector('.v92st')) {
      var box = document.createElement('div'); box.className = 'v92st'; box.innerHTML = card();
      /* right under the title, above the feature list: the status is the first thing to read,
         and up there it is never behind the fixed tab bar */
      var feat = pw.querySelector('.pwf');
      if (feat && feat.parentNode === pw) pw.insertBefore(box, feat);
      else {
        var anchor = pw.querySelector('.pwp.v73c') || pw.querySelector('.pwp');
        if (anchor && anchor.parentNode === pw) pw.insertBefore(box, anchor.nextSibling);
        else pw.insertBefore(box, pw.firstChild);
      }
      if (!S.loaded) load();
    }
    if (!pw.querySelector('.v92code')) {
      var cb = document.createElement('div'); cb.className = 'v92code'; cb.innerHTML = codeBlock();
      /* right under the status card, never at the very end where the fixed tab bar sits */
      var anchor2 = pw.querySelector('.v92st');
      if (anchor2 && anchor2.parentNode === pw) pw.insertBefore(cb, anchor2.nextSibling);
      else pw.appendChild(cb);
    }
  }

  window.v92Refresh = function (b) { if (b) b.disabled = true; load(); };
  window.v92Go = function () { activate(); };
  window.v92Again = function () {
    var u = document.querySelector('.pwup');
    if (u) { u.scrollIntoView({ block: 'center', behavior: 'smooth' }); var i = u.querySelector('input'); if (i) i.click(); }
  };
  function cardOf(el) { try { return el && el.closest ? el.closest('.pw') : null; } catch (e) { return null; } }
  window.v92Code = function (el) { S.codeOpen = true; paint(); var c = cardOf(el) || document.querySelector('.pw'); var i = c && c.querySelector('.v92in'); if (i) i.focus(); };
  window.v92Act = function (btn) {
    var c0 = cardOf(btn) || document.querySelector('.pw');
    var el = c0 && c0.querySelector('.v92in');
    var v = el ? String(el.value || '').trim() : '';
    if (v.length < 6) { S.msg = T('الكود قصير.', 'That code is too short.'); paint(); return; }
    S.msg = T('بنتحقق…', 'Checking…'); paint();
    tok().then(function (t) {
      if (!t) { S.msg = T('سجّل دخول الأول.', 'Sign in first.'); paint(); return; }
      return post('activate_code', { p_code: v }, t).then(function (d) {
        if (d && d.ok) {
          S.msg = d.until ? T('تم التفعيل. باقتك لحد ', 'Activated. Your plan runs until ') + day(d.until) : T('تم التفعيل.', 'Activated.');
          S.isPro = true;
          paint();
          activate();
          return;
        }
        var map = {
          bad_code: T('الكود غلط. راجع الحروف والأرقام.', 'That code is wrong. Check the letters and numbers.'),
          used: T('الكود ده اتستخدم قبل كده.', 'That code was already used.'),
          expired: T('الكود ده انتهت صلاحيته.', 'That code has expired.'),
          no_session: T('سجّل دخول الأول.', 'Sign in first.'),
          bad_days: T('الكود مش سليم.', 'That code is not valid.'),
          no_profile: T('مش لاقيين حسابك. سجّل دخول تاني.', 'We could not find your account. Sign in again.')
        };
        var e = (d && d.error) || 'bad_code';
        S.msg = map[e] || T('مش عارفين نفعّل الكود ده.', 'We could not activate that code.');
        paint();
      });
    });
  };

  /* ------------------------------------------------------------- wiring -- */
  var o = window.pwHTML;
  if (typeof o === 'function') {
    window.pwHTML = function () {
      var h = o.apply(this, arguments);
      try {
        var d = document.createElement('div'); d.innerHTML = h;
        boxes(d.querySelector('.pw'));
        return d.innerHTML;
      } catch (e) { return h; }
    };
  }
  function tick() {
    try {
      boxes(document.querySelector('.pw'));
      if (!S.loaded && document.querySelector('.pw')) load();
    } catch (e) {}
  }
  setTimeout(tick, 0); setTimeout(tick, 600); setTimeout(tick, 1800); setTimeout(tick, 4000);
  document.addEventListener('DOMContentLoaded', tick);
  setInterval(tick, 1500);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && S.req && S.req.status === 'new') load();
  });

  var st = document.createElement('style');
  st.textContent = ''
    + '.pw .v92c{display:flex;flex-direction:column;gap:6px;padding:14px 16px;border-radius:16px;margin:0 0 14px;font-size:14px;line-height:1.7;border:1px solid var(--line);background:var(--card)}'
    + '.pw .v92c b{font-size:15px;font-weight:800}'
    + '.pw .v92c span{opacity:.85}'
    + '.pw .v92c button{align-self:flex-start;margin-top:6px;padding:9px 18px;border-radius:999px;border:1px solid var(--line);background:transparent;color:var(--ink);font-family:inherit;font-weight:700;font-size:13px}'
    + '.pw .v92wait{border-color:rgba(233,197,101,.45)}'
    + '.pw .v92ok{border-color:rgba(88,200,120,.55);background:linear-gradient(170deg,rgba(88,200,120,.12),transparent)}'
    + '.pw .v92ok b{color:#7ee2a0}'
    + '.pw .v92ok button{background:#7ee2a0;color:#08170d;border-color:transparent}'
    + '.pw .v92no{border-color:rgba(230,120,120,.5)}'
    + '.pw .v92no b{color:#f09a9a}'
    + '.pw .v92code{margin:6px 0 4px}'
    + '.pw .v92lnk{background:none;border:0;color:var(--ink);opacity:.7;text-decoration:underline;font-family:inherit;font-size:13px;padding:6px 0}'
    + '.pw .v92row{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center}'
    + '.pw .v92row input{min-height:46px;border-radius:12px;font-size:15px;padding:0 12px;text-transform:uppercase;letter-spacing:.5px}'
    + '.pw .v92row button{min-height:46px;padding:0 18px;border-radius:12px;border:1px solid var(--line);background:transparent;color:var(--ink);font-family:inherit;font-weight:700}'
    + '.pw .v92m{font-size:13px;opacity:.8;margin-top:6px;min-height:1em}';
  document.head.appendChild(st);
})();
