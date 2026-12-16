/* v272-gymsub.js — الجيم هو اللي بيدفع: اشتراك الجيم يفعّل أعضاؤه.
   الفكرة: لكل جيم اشتراك بتاريخ (gym_subs.pro_until) بيتظبط يدويًا بعد ما الفلوس توصل،
   زي اشتراك PRO الفردي بالظبط. العضو اللي داخل بكود جيم شغال بياخد نفس صلاحية المشترك
   (get_my_pro() بقى بياخد أكبر تاريخ من: الاشتراك الفردي، التجربة، اشتراك الجيم)،
   وبيقدر يزامن سجله من غير ما يدفع. لما اشتراك الجيم يخلص، الصلاحية بترجع لوحدها
   والبيانات بتفضل زي ما هي. اللي عنده اشتراك فردي أو تجربة مش بيتأثر بأي حاجة.
   الشكل: كارت في تبويب «جيمي» بيقول إنه مفعّل من الجيم لحد تاريخ كذا، وكارت كود صغير
   في شاشة الاشتراك عشان العضو يقدر يدخل الكود قبل ما يكون مشترك. */
(function () {
  'use strict';
  if (window.__pumpGymSub) return; window.__pumpGymSub = 1;
  var SUPA = 'https://gipkthnbydelqnfwpjao.supabase.co';
  var APIKEY = 'sb_publishable_ZQ4w9gc5DG9a6E7Sb4rluw_T8-tRcUz';
  var S = { info: null, loaded: false, busy: false, msg: '' };

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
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

  /* ------------------------------------------------------------- server -- */
  function load(force) {
    if (S.busy) return Promise.resolve(S.info);
    S.busy = true;
    return tok().then(function (t) {
      if (!t) { S.busy = false; return null; }
      return post('get_my_gym', {}, t).then(function (d) {
        S.busy = false;
        S.info = d || null;
        S.loaded = true;
        /* the server says this account is in a gym: keep the device flag in step so the
           existing sync/leave card works on a new phone without re-entering the code */
        try {
          if (S.info && S.info.name && !localStorage.getItem('gymawi_gym')) {
            localStorage.setItem('gymawi_gym', JSON.stringify({ name: S.info.name, joined: (typeof ckDay === 'function' ? ckDay() : new Date().toISOString().slice(0, 10)) }));
            if (typeof window.gmDraw === 'function') window.gmDraw();
          }
        } catch (e) {}
        paint();
        return S.info;
      });
    });
  }

  /* --------------------------------------------------------------- view -- */
  function statusHTML() {
    var i = S.info;
    if (!i) return '';
    if (i.active) {
      return '<div class="card" id="gmstatus" style="border-color:rgba(88,200,120,.5)">'
        + '<p class="sub" style="margin:0">' + T('مفعّل من جيم ', 'Activated by ') + '<b>' + esc(i.name) + '</b>'
        + T(' لحد ', ' until ') + '<b>' + esc(day(i.until)) + '</b></p>'
        + '<p class="sub" style="margin:6px 0 0;opacity:.75">' + T('الجيم بيدفع عنك — مفيش حاجة تدفعها بنفسك.', 'Your gym covers this — nothing for you to pay.') + '</p></div>';
    }
    return '<div class="card" id="gmstatus" style="border-color:rgba(233,197,101,.5)">'
      + '<p class="sub" style="margin:0">' + T('اشتراك جيم ', 'Your gym subscription for ') + '<b>' + esc(i.name) + '</b>'
      + (i.until ? T(' خلص يوم ', ' ended on ') + '<b>' + esc(day(i.until)) + '</b>' : T(' مش ساري', ' is not active'))
      + '</p>'
      + '<p class="sub" style="margin:6px 0 0;opacity:.75">' + T('بياناتك كلها زي ما هي. جدد من الجيم أو اشترك بنفسك.', 'All your data is still here. Renew with the gym or subscribe yourself.') + '</p></div>';
  }

  function joinHTML() {
    var h = '<h2>' + T('عندك كود جيم؟', 'Have a gym code?') + '</h2>';
    if (S.info) {
      h += '<p class="sub" style="margin:0 0 10px">' + (S.info.active
        ? T('مفعّل من جيم ', 'Activated by ') + '<b>' + esc(S.info.name) + '</b>' + T(' لحد ', ' until ') + '<b>' + esc(day(S.info.until)) + '</b>'
        : T('انت عضو في جيم ', 'You are a member of ') + '<b>' + esc(S.info.name) + '</b>'
          + (S.info.until ? T('، بس اشتراكه خلص يوم ', ', but its subscription ended on ') + '<b>' + esc(day(S.info.until)) + '</b>' : '')
          + T('. كلم الجيم يجددهولك.', '. Ask the gym to renew it.')) + '</p>';
    } else {
      h += '<p class="sub" style="margin:0 0 10px">' + T('لو جيمك مشترك، اكتب الكود اللي ادّاهولك وهتتفعّل من غير ما تدفع حاجة.', 'If your gym is subscribed, enter the code it gave you and you get access without paying.') + '</p>';
    }
    h += '<input id="gmjcode" dir="ltr" autocomplete="off" spellcheck="false" placeholder="ABC-1234" maxlength="8" style="text-transform:uppercase;direction:ltr;text-align:center;font-weight:700;letter-spacing:2px">'
      + '<button class="btn" type="button" onclick="gymSubJoin(this)">' + T('فعّل الكود', 'Activate code') + '</button>'
      + '<div class="sub" id="gmjmsg" style="min-height:1em;margin-top:6px">' + esc(S.msg) + '</div>';
    return h;
  }

  function paintStatus() {
    var box = document.getElementById('gmbox');
    if (!box) return;
    var old = document.getElementById('gmstatus');
    if (old) old.remove();
    if (!S.loaded || !S.info) return;
    var tmp = document.createElement('div');
    tmp.innerHTML = statusHTML();
    var el = tmp.firstChild;
    if (el) box.insertBefore(el, box.children[1] || null);
    /* already a member on the server: drop the "join your gym" input, the status card says it */
    var code = document.getElementById('gmcode');
    if (code) {
      var jc = code.closest ? code.closest('.card') : null;
      if (jc && jc !== el) jc.remove();
    }
  }

  function paint() {
    try { paintStatus(); } catch (e) {}
    var sec = document.getElementById('v11');
    if (!sec) return;
    var pw = sec.querySelector('.paywall');
    if (!pw) return;
    var j = document.getElementById('gmjoin');
    if (j) j.remove();
    var proOn = false;
    try { proOn = document.body.classList.contains('pro-on'); } catch (e) {}
    if (proOn) return;
    if (!pwSessNow()) return;
    var tmp = document.createElement('div');
    tmp.innerHTML = '<div class="card" id="gmjoin">' + joinHTML() + '</div>';
    var card = tmp.firstChild;
    if (!card) return;
    pw.appendChild(card);
  }

  function pwSessNow() {
    try { return typeof pwSess === 'function' ? !!pwSess() : true; } catch (e) { return true; }
  }

  /* the server already says the gym covers this account: flip the app to PRO in place */
  function refreshPro(tries) {
    tries = tries || 0;
    var p = null;
    try { p = (typeof window.__proVerifyNow === 'function') ? window.__proVerifyNow() : null; } catch (e) { p = null; }
    return Promise.resolve(p).then(function (u) {
      var ok = u && !isNaN(Date.parse(u)) && Date.parse(u) > Date.now();
      if (!ok) {
        if (tries < 1) return new Promise(function (r) { setTimeout(r, 1200); }).then(function () { return refreshPro(tries + 1); });
        return false;
      }
      try { window.PRO = true; } catch (e) {}
      try { if (typeof window.applyPro === 'function') window.applyPro(); } catch (e) {}
      try { if (typeof window.gmDraw === 'function') window.gmDraw(); } catch (e) {}
      paint();
      return true;
    });
  }

  /* --------------------------------------------------------------- join -- */
  window.gymSubJoin = function (btn) {
    var el = document.getElementById('gmjcode');
    var code = el ? String(el.value || '').trim().toUpperCase() : '';
    if (!/^[A-Z0-9]{3}-[A-Z0-9]{4}$/.test(code)) { S.msg = T('اكتب كود الجيم اللي الجيم ادّاهولك.', 'Enter the gym code your gym gave you.'); paint(); return; }
    if (btn) btn.disabled = true;
    S.msg = T('بنشيك على الكود…', 'Checking the code…'); paint();
    tok().then(function (t) {
      if (!t) { S.msg = T('سجّل دخول الأول.', 'Sign in first.'); paint(); return; }
      return fetch(SUPA + '/rest/v1/rpc/join_gym', {
        method: 'POST',
        headers: { apikey: APIKEY, authorization: 'Bearer ' + t, 'content-type': 'application/json' },
        body: JSON.stringify({ p_code: code })
      }).then(function (r) { return r.json(); }).then(function (name) {
        if (!(typeof name === 'string' && name)) {
          S.msg = T('الكود ده مش صح — اتأكد منه مع الجيم.', 'That code is not valid — check it with the gym.');
          paint();
          return;
        }
        try {
          localStorage.setItem('gymawi_gym', JSON.stringify({ name: name, joined: (typeof ckDay === 'function' ? ckDay() : new Date().toISOString().slice(0, 10)) }));
        } catch (e) {}
        return load(true).then(function (info) {
          if (info && info.active) {
            S.msg = T('تم التفعيل. الجيم بيدفع عنك لحد ' + day(info.until), 'Activated. Your gym covers you until ' + day(info.until));
            return refreshPro().then(function (done) {
              if (done) return;
              /* the in-place flip did not take: reload once, the app opens straight in PRO */
              setTimeout(function () {
                try { if (!document.body.classList.contains('pro-on')) location.reload(); } catch (e) {}
              }, 1200);
            });
          }
          S.msg = T('انت في ' + name + '، بس اشتراك الجيم مش ساري دلوقتي — كلم الجيم.', 'You joined ' + name + ', but the gym subscription is not active right now — talk to the gym.');
          paint();
        });
      });
    }).catch(function () {
      S.msg = T('مشكلة في الاتصال — جرب تاني.', 'Connection problem — try again.');
      paint();
    });
  };

  /* ------------------------------------------------------------- wiring -- */
  var _gmDraw = window.gmDraw;
  if (typeof _gmDraw === 'function') {
    window.gmDraw = function () {
      var r = _gmDraw.apply(this, arguments);
      paintStatus();
      return r;
    };
  }
  var _applyPro = window.applyPro;
  if (typeof _applyPro === 'function') {
    window.applyPro = function () {
      var r = _applyPro.apply(this, arguments);
      paint();
      return r;
    };
  }
  var _tab = window.tab;
  if (typeof _tab === 'function') {
    window.tab = function (n) {
      var r = _tab.apply(this, arguments);
      if (+n === 11) { load(); paint(); }
      return r;
    };
  }
  window.__gymSubReload = load;
  setTimeout(function () { load(); paint(); }, 1200);
  setTimeout(function () { load(); paint(); }, 4000);
  document.addEventListener('DOMContentLoaded', function () { load(); paint(); });
  var lastTry = 0;
  setInterval(function () {
    var v11 = document.getElementById('v11');
    if (!v11 || v11.classList.contains('hide')) return;
    paint();
    /* a PRO member can join from the gym tab's own card (v32); when that sets the local
       flag we ask the server for the gym record so the status line appears right away */
    try {
      if (S.loaded && !S.info && localStorage.getItem('gymawi_gym') && Date.now() - lastTry > 12000) {
        lastTry = Date.now();
        load();
      }
    } catch (e) {}
  }, 2000);
})();
