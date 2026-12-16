/* v324-signup-delegate.js — زرار «دخول/حساب جديد» بيتبلع أحيانًا لأن الكارت بيتعاد رسمه
   أثناء الضغط، فالـonclick المضمّن مابيوصلش. هنا بنمسك الضغط على مستوى الصفحة (delegation).
   v368: (١) بنمسك في مرحلة capture ونوقف انتشار الحدث، فالـonclick المضمّن مابيتنفذش
   تاني — قبل كده pwAuth كانت بتتنادى مرتين لكل ضغطة. (٢) مابنشيلش الـonclick من الزرار
   خلاص: كان بيخلي الزرار ميت لو أول نداء مارجعش بجلسة (تسجيل فاشل = ضغطات بعدها بتتبلع
   بصمت). (٣) لو الضغط اتأخر بسبب نداء شغال، بنقول للمستخدم بدل ما نبلع الضغطة. */
(function () {
  'use strict';
  if (window.__pump324) return; window.__pump324 = 1;
  var busy = false;
  function say(b, txt) {
    try {
      var card = b && b.closest ? b.closest('.pws') : null;
      var m = card && card.querySelector('.pwm');
      if (!m && card) { m = document.createElement('div'); m.className = 'pwm'; card.appendChild(m); }
      if (m) { m.textContent = txt; m.style.display = 'block'; }
    } catch (e) {}
  }
  document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('button') : null;
    if (!b) return;
    var oc = b.getAttribute('onclick') || '';
    if (oc.indexOf('pwAuth(') < 0) return;
    var isNew = /pwAuth\(\s*this\s*,\s*1\s*\)/.test(oc);
    ev.stopPropagation(); ev.preventDefault();
    if (busy) { say(b, 'استنى شوية… بنجهّز طلبك.'); return; }
    busy = true;
    setTimeout(function () { busy = false; }, 5000);
    try { window.pwAuth(b, isNew ? 1 : 0); } catch (e) { busy = false; say(b, 'حصل خطأ. جرّب تاني.'); }
  }, true);
})();
