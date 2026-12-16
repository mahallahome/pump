/* v109-upgrade.js — حاجتين زيادة على المسار، من غير أي شيل:
   1) معاينة الخطة قبل التسجيل: بعد ما الزائر يجاوب الست أسئلة، بنديله كارت واضح
      فيه أرقامه (سعرات/بروتين/كارب) وسبب إنه يعمل حساب. قبل كده كان التطبيق
      بينطّر على كارت «احتياجك اليومي» من غير أي توديع ولا سبب للتسجيل.
   2) رسالة صريحة لما الجهاز يكون استهلك التجربة المجانية: البانر كان بيفضل يقول
      «جرّب برو 3 أيام مجانًا» لجهاز مستحيل يقبل تجربة تانية.
   مفيش أي تغيير في الحساب أو الدفع: بنقرا حالة الجهاز من نفس دالة السيرفر اللي
   v81-trial.js بتستخدمها، وبنعرض كلام. */
(function () {
  'use strict';
  if (window.__pumpUpg109) return; window.__pumpUpg109 = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function sess() { try { return (typeof pwSess === 'function') ? pwSess() : null; } catch (e) { return null; } }
  function signed() { var s = sess(); return !!(s && s.t); }
  function cfg() { try { return (typeof GCFG !== 'undefined' && GCFG && GCFG.url) ? GCFG : null; } catch (e) { return null; } }

  var CSS = ''
    + '#planPrev{margin:0 0 14px!important;padding:20px 16px 18px!important;'
    + 'background:radial-gradient(130% 80% at 50% -20%,rgba(233,197,101,.16),rgba(233,197,101,0) 62%),linear-gradient(180deg,#121b16,#0a0f0c)!important;'
    + 'border:1px solid rgba(233,197,101,.30)!important;border-radius:22px!important}'
    + '#planPrev .pp-badge{display:inline-flex;align-items:center;gap:6px;padding:5px 11px;border-radius:999px;'
    + 'background:rgba(233,197,101,.14);border:1px solid rgba(233,197,101,.40);color:#f0d492;'
    + 'font-size:10.5px;font-weight:800;letter-spacing:.12em;margin-bottom:12px}'
    + '#planPrev .pp-h{margin:0 0 14px!important;font-size:17px!important;font-weight:800!important;color:#f5f2ea!important;'
    + 'letter-spacing:-.3px;border:0!important;padding:0!important;display:block!important}'
    + '#planPrev .pp-h:before{display:none!important}'
    + '#planPrev .pp-hero{display:flex;align-items:baseline;gap:9px;margin:0 0 12px}'
    + '#planPrev .pp-hero b{font-size:40px;font-weight:900;color:#f0d492;letter-spacing:-1.6px;line-height:1;font-variant-numeric:tabular-nums}'
    + '#planPrev .pp-hero span{font-size:12.5px;font-weight:700;color:#94a09a}'
    + '#planPrev .pp-chips{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 13px}'
    + '#planPrev .pp-chips i{font-style:normal;font-size:11.5px;font-weight:800;color:#f5f2ea;'
    + 'background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.10);border-radius:999px;padding:6px 11px}'
    + 'html[data-theme="light"] #planPrev .pp-hero b{color:#7a5713}'
    + 'html[data-theme="light"] #planPrev .pp-chips i{background:rgba(24,34,28,.05);border-color:rgba(24,34,28,.10);color:#151d18}'
    + '#planPrev .pp-p{margin:0 0 4px!important;font-size:12.5px!important;line-height:1.8!important;color:#94a09a!important}'
    + '#planPrev .btn{margin-top:14px!important;width:100%!important}'
    + 'html[data-theme="light"] #planPrev{background:radial-gradient(130% 80% at 50% -20%,rgba(233,197,101,.30),rgba(233,197,101,0) 62%),linear-gradient(180deg,#fff,#fbf9f3)!important;'
    + 'border-color:rgba(163,120,32,.30)!important}'
    + 'html[data-theme="light"] #planPrev .pp-h{color:#151d18!important}'
    + 'html[data-theme="light"] #planPrev .pp-badge{background:rgba(233,197,101,.24);border-color:rgba(163,120,32,.34);color:#5d430c}';

  function css() {
    if (document.getElementById('upg109')) return;
    var s = document.createElement('style');
    s.id = 'upg109'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  /* ================= 1) معاينة الخطة قبل التسجيل ================= */
  function numbers() {
    var out = document.getElementById('out');
    if (!out) return null;
    var bs = out.querySelectorAll('.stats b');
    if (!bs || bs.length < 3) return null;
    var v = [];
    for (var i = 0; i < 3; i++) v.push((bs[i].textContent || '').trim());
    if (!/^\d+$/.test(v[0]) || +v[0] <= 0) return null;
    return v;
  }

  /* حقائق تانية من نفس الخطة، عشان الكارت ميكررش أرقام كارت «احتياجك اليومي» اللي تحته */
  function facts() {
    var out = [];
    try {
      var n = document.getElementById('n');
      if (n && n.value) out.push(T(n.value + ' وجبات في اليوم', n.value + ' meals a day'));
    } catch (e) {}
    try {
      var d = document.getElementById('pdays');
      if (d && d.value) out.push(T(d.value + ' أيام تمرين', d.value + ' training days'));
    } catch (e) {}
    try {
      var g = document.getElementById('goal');
      if (g && g.options && g.selectedIndex > -1) {
        var txt = (g.options[g.selectedIndex].textContent || '').trim();
        if (txt) out.push(txt);
      }
    } catch (e) {}
    var h = '';
    for (var i = 0; i < out.length; i++) h += '<i>' + out[i] + '</i>';
    return h;
  }

  function showPreview() {
    try {
      if (signed()) return;
      if (document.getElementById('planPrev')) return;
      var out = document.getElementById('out');
      var v = numbers();
      if (!out || !v) return;
      css();
      var card = document.createElement('div');
      card.id = 'planPrev';
      card.className = 'card';
      card.innerHTML =
        '<span class="pp-badge">' + T('خطتك جاهزة', 'Your plan is ready') + '</span>'
        + '<h2 class="pp-h">' + T('دي أرقامك اليومية', 'These are your daily numbers') + '</h2>'
        + '<div class="pp-hero"><b>' + v[0] + '</b><span>' + T('سعر حراري في اليوم', 'kcal a day') + '</span></div>'
        + '<div class="pp-chips">' + facts() + '</div>'
        + '<p class="pp-p">' + T(
          'الخطة دي محسوبة من وزنك وطولك وسنك وهدفك. لو عملت حساب هنحفظها ونفضل نتابع معاك على أي جهاز، وتقدر تسجّل أكلك وتمرينك من أول يوم.',
          'This plan is built from your weight, height, age and goal. With an account we save it, keep it on every device, and you can log food and workouts from day one.') + '</p>'
        + '<button class="btn" id="ppGo" type="button">' + T('احفظ خطتك وابدأ', 'Save your plan and start') + '</button>';
      out.insertBefore(card, out.firstChild);
      var go = document.getElementById('ppGo');
      if (go) go.onclick = function () {
        try { if (typeof tab === 'function') tab(9); } catch (e) {}
        setTimeout(function () { try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); } }, 60);
      };
      try { document.dispatchEvent(new CustomEvent('pump:planpreview')); } catch (e) {}
    } catch (e) {}
  }

  function hookOnb() {
    if (typeof window.pumpOnbNext !== 'function' || window.pumpOnbNext.__pp109) return;
    var orig = window.pumpOnbNext;
    var wrapped = function () {
      var r = orig.apply(this, arguments);
      setTimeout(function () {
        var onb = document.getElementById('onb');
        var closed = !onb || !onb.classList.contains('on');
        if (closed) setTimeout(showPreview, 350);
      }, 320);
      return r;
    };
    wrapped.__pp109 = 1;
    window.pumpOnbNext = wrapped;
  }

  /* لو الزائر كمّل الأسئلة قبل كده ولسه من غير حساب: نفس الكارت يظهر له */
  function maybeExisting() {
    if (signed()) return;
    var out = document.getElementById('out');
    if (!out) return;
    if (numbers()) showPreview();
  }

  /* ================= 2) رسالة «الجهاز ده استخدم التجربة» ================= */
  var USED_AR = 'التجربة المجانية اتستخدمت على الجهاز ده قبل كده. تقدر تشترك، أو تدخل بحسابك القديم وتكمل من مكانك.';
  var USED_EN = 'The free trial was already used on this device. You can subscribe, or sign in with your old account and pick up where you left off.';
  var used = false;

  function paintUsed() {
    if (!used) return;
    css();
    var notes = document.querySelectorAll('.paywall .pw > .note, .paywall .note');
    for (var i = 0; i < notes.length; i++) {
      var n = notes[i];
      var tx = n.textContent || '';
      if (n.getAttribute('data-trial-used') === '1') continue;
      if (tx.indexOf('3') > -1 && (tx.indexOf('جرّب') > -1 || tx.indexOf('trial') > -1 || tx.indexOf('Trial') > -1)) {
        n.setAttribute('data-trial-used', '1');
        n.setAttribute('data-trial-orig', tx);
        n.textContent = T(USED_AR, USED_EN);
        n.style.color = '#f0d492';
        n.style.background = 'rgba(233,197,101,.10)';
        n.style.borderColor = 'rgba(233,197,101,.26)';
      }
    }
    var tb = document.getElementById('trialbar');
    if (tb && tb.textContent && tb.textContent.indexOf('3') > -1 && !tb.getAttribute('data-trial-used')) {
      tb.setAttribute('data-trial-used', '1');
      var span = tb.querySelector('span') || tb;
      span.textContent = T('التجربة المجانية اتستخدمت على الجهاز ده', 'Free trial already used on this device');
    }
  }

  function checkDevice() {
    if (signed()) return;
    var c = cfg();
    var d = null;
    try { d = localStorage.getItem('gymawi_did'); } catch (e) {}
    if (!c || !d || d.length < 16) return;
    fetch(c.url + '/rest/v1/rpc/trial_check', {
      method: 'POST',
      headers: { apikey: c.anon || '', Authorization: 'Bearer ' + (c.anon || ''), 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_device: d })
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (j && j.ok && j.taken) { used = true; paintUsed(); }
    }).catch(function () {});
  }

  function boot() {
    hookOnb();
    setTimeout(maybeExisting, 900);
    setTimeout(function () { hookOnb(); maybeExisting(); }, 2200);
    setTimeout(checkDevice, 1500);
    setTimeout(checkDevice, 4000);
    setTimeout(paintUsed, 4600);
    /* شاشة الاشتراك بتترسم عند فتحها، فبنعيد الرسم بعد أي ضغطة */
    document.addEventListener('click', function () { setTimeout(paintUsed, 260); }, true);
    setTimeout(function () { try { document.dispatchEvent(new CustomEvent('pump:upg-ready')); } catch (e) {} }, 800);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
