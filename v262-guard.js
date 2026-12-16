/* v262-guard.js — الحمايات اللي بتشتغل من المتصفح:
   ١) التسجيل يعدي على دالة السيرفر اللي بتتأكد إن الرقم رقم موبايل حقيقي،
      بدل ما أي نص يتقبل كحساب.
   ٢) الخروج يلغي الجلسة عند السيرفر (logout بالـrefresh token)، وبيفضل
      بينضف الجهاز لو النت قاطع. */
(function () {
  'use strict';
  if (window.__pumpGuard262) return;
  window.__pumpGuard262 = 1;

  /* ---------- ١) تسجيل عبر السيرفر ---------- */
  var origFetch = window.fetch;
  function failText(status, j) {
    var en = false;
    try { en = (typeof LANG !== 'undefined' && LANG === 'en'); } catch (e) {}
    var raw = String((j && (j.msg || j.error_description || j.message || j.error || '')) || '');
    var server = (j && ((en && j.msg_en) || (!en && j.msg_ar))) || '';
    if (status === 429 || /busy|limit|too many/i.test(raw)) {
      return en ? 'This network is busy right now, try again in a little while.'
                : 'الشبكة عليها ضغط دلوقتي، جرب تاني بعد شوية.';
    }
    if (server) return server;
    if (/already|registered|exists/i.test(raw)) {
      return en ? 'This email or number already has an account. Try signing in.'
                : 'الإيميل أو الرقم ده معمول بيه حساب قبل كده. جرب تدخل.';
    }
    if (/password/i.test(raw)) {
      return en ? 'Password must be at least 8 characters.' : 'كلمة السر 8 حروف على الأقل.';
    }
    if (/email|phone|handle|invalid/i.test(raw)) {
      return en ? 'Check the email or mobile number, it does not look right.'
                : 'اتأكد من الإيميل أو رقم الموبايل، شكله مش صح.';
    }
    if (status >= 500 || !status) {
      return en ? 'Something went wrong on our side. Try again in a little while.'
                : 'حصلت مشكلة عندنا. جرب تاني بعد شوية.';
    }
    return en ? 'Could not create the account right now. Try again.'
              : 'مش قادر أعمل الحساب دلوقتي. جرب تاني.';
  }
  if (typeof origFetch === 'function') {
    window.fetch = function (input, init) {
      var url = typeof input === 'string' ? input : (input && input.url) || '';
      var method = String((init && init.method) || (input && input.method) || 'GET').toUpperCase();
      var isSignup = method === 'POST' && (url.indexOf('/auth/v1/signup') > -1 || url.indexOf('/functions/v1/signup') > -1);
      if (!isSignup) return origFetch.apply(this, arguments);
      var go;
      if (url.indexOf('/auth/v1/signup') > -1 && window.GCFG && window.GCFG.url) {
        go = origFetch.call(this, window.GCFG.url + '/functions/v1/signup', {
          method: 'POST',
          headers: {
            'apikey': window.GCFG.anon,
            'Authorization': 'Bearer ' + window.GCFG.anon,
            'Content-Type': 'application/json'
          },
          body: init && init.body
        });
      } else {
        go = origFetch.apply(this, arguments);
      }
      return go.then(function (r) {
        try {
          if (r && r.status >= 400 && r.clone) {
            r.clone().json().catch(function () { return {}; })
              .then(function (j) { paintMsg(failText(r.status, j || {})); })
              .catch(function () { paintMsg(failText(r.status, {})); });
          }
        } catch (e) {}
        return r;
      }).catch(function (e) {
        try { paintMsg(L('مش قادر أوصل للسيرفر. اتأكد من النت وجرب تاني.', 'Cannot reach the server. Check your connection and try again.')); } catch (e2) {}
        throw e;
      });
    };
  }

  /* ---------- ٣) أي فشل في التسجيل يتقال لصاحبه بكلام مفهوم ---------- */
  function L(ar, en) {
    var isEn = false;
    try { isEn = (typeof LANG !== 'undefined' && LANG === 'en'); } catch (e) {}
    return isEn ? en : ar;
  }
  function msgBox(el) {
    var card = el && el.closest ? el.closest('.pws') : null;
    var box = (card && card.querySelector('.pwm')) || document.querySelector('.pws .pwm') || document.querySelector('.pwm');
    return box || null;
  }
  /* الرسالة بتترسم جوه كارت التسجيل اللي على الشاشة، مش في أي كارت تاني */
  function cardOf(el) {
    var c = null;
    try {
      c = el && el.closest ? (el.closest('.pws') || el.closest('.pw') || el.closest('.paywall') || el.closest('.card')) : null;
    } catch (e) {}
    if (c) return c;
    var ins = [].slice.call(document.querySelectorAll('input[type=password]')).filter(function (i) { return i.offsetParent !== null; });
    if (!ins.length) return null;
    var i0 = ins[0];
    return i0.closest('.pws') || i0.closest('.pw') || i0.closest('.paywall') || i0.closest('.card') || i0.parentElement;
  }
  function paintMsg(text, el) {
    if (!text) return;
    var paint = function () {
      var card = cardOf(el) || document.body;
      var d = document.getElementById('pumpSay');
      if (!d) {
        d = document.createElement('div');
        d.id = 'pumpSay';
        d.setAttribute('role', 'alert');
        d.style.cssText = 'margin:10px 0 0;padding:11px 13px;border-radius:12px;background:#2a1512;'
          + 'border:1px solid rgba(224,98,74,.55);color:#f4f2e8;font-size:13px;line-height:1.75;'
          + 'font-weight:600;text-align:start';
      }
      if (d.textContent !== text) d.textContent = text;
      var pw = card.querySelector('input[type=password]');
      var host = pw ? (pw.closest('label') || pw.parentElement) : null;
      var after = host || card.querySelector('.pwrow') || card.lastElementChild || card;
      if (d.previousElementSibling !== after || d.parentElement !== after.parentElement) {
        if (after.parentElement) after.parentElement.insertBefore(d, after.nextSibling);
        else card.appendChild(d);
      }
    };
    paint();
    if (paintMsg._iv) clearInterval(paintMsg._iv);
    var n = 0;
    paintMsg._iv = setInterval(function () {
      n++;
      paint();
      if (n > 40) { clearInterval(paintMsg._iv); paintMsg._iv = null; }
    }, 250);
  }
  function say(el, text) { paintMsg(text, el); return true; }
  function handleOf(el) {
    /* نستخدم نفس منطق pwAuth بالظبط عشان الاتنين ما يختلفوش */
    try {
      if (typeof window.pumpAuthFields === 'function') {
        var f = window.pumpAuthFields(el) || {};
        var hh = ((f.identifier || f.email || '') + '').trim();
        if (hh || f.password) return { handle: hh, pass: f.password || '', found: true };
      }
    } catch (e) {}
    var card = el && el.closest ? el.closest('.pws') : null;
    var scope = card || document;
    var tel = scope.querySelector('.pwph') || scope.querySelector('input[type=tel]');
    var mail = scope.querySelector('input.pwe:not([type=hidden])');
    var pwks = [].slice.call(scope.querySelectorAll('.pwk, input[type=password]'));
    var pw = pwks.filter(function (i) { return (i.value || '').trim(); })[0] || pwks[0] || null;
    var handle = ((tel && tel.value) || (mail && mail.value) || '').trim();
    /* v309: لو الكارت اللي فيه الزرار مش فيه القيمة، ندوّر على أي كارت فيه إيميل/رقم مكتوب */
    if (!handle) {
      var all = [].slice.call(document.querySelectorAll('.pws'));
      for (var i = all.length - 1; i >= 0; i--) {
        var em2 = all[i].querySelector('input.pwe:not([type=hidden]), .pwph, input[type=tel]');
        if (em2 && (em2.value || '').trim()) { handle = em2.value.trim(); tel = tel || em2; break; }
      }
    }
    return { tel: tel || mail, pw: pw, handle: handle, pass: (pw && pw.value) || '', found: !!(tel || mail || pw) };
  }
  /* التحقق المحلي قبل ما الطلب يطلع أصلاً */
  var NEW_TXT = ['new account', 'create account', 'sign up', 'signup', 'حساب جديد', 'إنشاء حساب', 'انشاء حساب'];
  document.addEventListener('click', function (ev) {
    var btn = ev.target && ev.target.closest ? ev.target.closest('button') : null;
    if (!btn) return;
    var oc = btn.getAttribute('onclick') || '';
    var txt = (btn.textContent || '').trim().toLowerCase();
    var looksAuth = /pwAuth/.test(oc) || NEW_TXT.indexOf(txt) > -1 || txt === 'دخول' || txt === 'sign in';
    if (!looksAuth) return;
    var isNew = /pwAuth\(\s*this\s*,\s*1\s*\)/.test(oc) || NEW_TXT.indexOf(txt) > -1;
    var v = handleOf(btn);
    /* v315: ممنوع نمنع الضغط لما الحقل فاضي — pwAuth بتطلع رسالة أوضح، والمنع هنا
       كان بيمنع تسجيل حقيقي لما الكارت بيتعاد رسمه والقيمة بتضيع */
    if (!v.handle) return;
    var digits = v.handle.replace(/[^0-9]/g, '');
    var looksPhone = !v.handle.includes('@');
    if (looksPhone && digits.length < 6) {
      ev.stopPropagation(); ev.preventDefault();
      say(btn, L('الرقم قصير — اكتب رقم موبايلك كامل.', 'That number is too short — type your full mobile number.'));
      return;
    }
    if (isNew && v.pass.length < 8) {
      ev.stopPropagation(); ev.preventDefault();
      say(btn, L('كلمة السر 8 حروف على الأقل.', 'Password must be at least 8 characters.'));
      return;
    }
  }, true);

  /* ---------- ٢) الخروج يلغي الجلسة ---------- */
  function session() {
    try { return JSON.parse(localStorage.getItem('gymawi_sb') || 'null'); } catch (e) { return null; }
  }
  function revoke() {
    var s = session();
    var cfg = window.GCFG;
    if (!s || !s.r || !cfg || !cfg.url) return;
    try {
      origFetch.call(window, cfg.url + '/auth/v1/logout?scope=local', {
        method: 'POST',
        headers: { 'apikey': cfg.anon, 'Authorization': 'Bearer ' + s.t, 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh_token: s.r }),
        keepalive: true
      }).catch(function () {});
    } catch (e) {}
  }
  function hook() {
    if (typeof window.pwOut !== 'function' || window.pwOut.__v262) return;
    var orig = window.pwOut;
    var wrapped = function () {
      revoke();
      return orig.apply(this, arguments);
    };
    wrapped.__v262 = 1;
    window.pwOut = wrapped;
  }
  hook();
  document.addEventListener('DOMContentLoaded', hook);
  window.addEventListener('load', hook);
})();
