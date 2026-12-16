/* v336-signup-msg.js — رسالة فشل التسجيل كانت عامة («مش قادرين نعمل الحساب بالبيانات دي»)
   حتى لما السبب معروف (الشبكة عليها ضغط، الإيميل مسجل، الباسورد ضعيف…). هنا بنقرا رد
   /functions/v1/signup وبنقول السبب الحقيقي + الخطوة اللي بعدها. */
(function () {
  'use strict';
  if (window.__pump336) return; window.__pump336 = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function card() {
    var cards = [].slice.call(document.querySelectorAll('.pws')).filter(function (c) { return c.getClientRects().length && c.querySelector('input.pwk'); });
    return cards[cards.length - 1] || null;
  }
  function say(text) {
    var c = card(); if (!c) return;
    var m = c.querySelector('.pwm');
    if (!m) { m = document.createElement('div'); m.className = 'pwm'; c.appendChild(m); }
    m.textContent = text;
    m.style.display = 'block';
  }
  function msgFor(j) {
    var code = (j && (j.error || '')) + '';
    if (code === 'exists') return T('الإيميل/الرقم ده مسجل عندنا بالفعل. اضغط «دخول» بنفس البيانات، أو استخدم «نسيت كلمة السر؟».',
      'This email/number is already registered. Tap "Log in" with the same details, or use "Forgot password?".');
    if (code === 'limit') return T('الشبكة اللي انت عليها عملت حسابات كتير النهاردة، فالتسجيل مقفول مؤقتًا. جرّب بعد شوية، أو ادخل بحسابك القديم، أو استخدم كود العضو لو معاك واحد.',
      'This network created too many accounts today, so sign-up is paused for now. Try later, log in with your existing account, or use your member code.');
    if (code === 'weak') return T('الباسورد قصير — لازم ٨ حروف على الأقل.', 'The password is too short — at least 8 characters.');
    if (code === 'handle') return T('اكتب موبايل مصري صحيح (010/011/012/015 و٨ أرقام) أو إيميل صحيح.', 'Type a valid Egyptian mobile (010/011/012/015 + 8 digits) or a valid email.');
    if (code === 'created_no_session') return T('الحساب اتعمل بس الدخول ماعملش. اضغط «دخول» بنفس البيانات.', 'The account was created but sign-in failed. Tap "Log in" with the same details.');
    if (j && (j.msg_ar || j.msg)) return EN() ? (j.msg_en || j.msg) : (j.msg_ar || j.msg);
    return T('مش قادرين نعمل الحساب دلوقتي. جرّب تاني بعد شوية.', 'We cannot create the account right now. Try again shortly.');
  }
  var of = window.fetch;
  if (typeof of !== 'function') return;
  window.fetch = function (u, o) {
    var url = String((u && u.url) || u || '');
    var p = of.apply(this, arguments);
    try {
      if (/\/functions\/v1\/signup/.test(url)) {
        p.then(function (r) {
          if (!r) return;
          /* v338: الرد ممكن يكون 200 أو 429 — لازم نقرا الجسم في الحالتين */
          r.clone().json().then(function (j) {
            if (j && (j.ok === false || j.error)) say(msgFor(j));
          }).catch(function () {});
        }).catch(function () {});
      }
    } catch (e) {}
    return p;
  };
})();
