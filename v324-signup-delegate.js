/* v324-signup-delegate.js — زرار «دخول/حساب جديد» بيتبلع أحيانًا لأن الكارت بيتعاد رسمه
   أثناء الضغط، فالـonclick المضمّن مابيوصلش. هنا بنمسك الضغط على مستوى الصفحة (delegation)
   وبنشيل الـonclick قبل ما ننادي pwAuth عشان مايحصلش نداء مزدوج. */
(function () {
  'use strict';
  if (window.__pump324) return; window.__pump324 = 1;
  var busy = false;
  document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('button') : null;
    if (!b) return;
    var oc = b.getAttribute('onclick') || '';
    if (oc.indexOf('pwAuth(') < 0) return;
    var isNew = /pwAuth\(\s*this\s*,\s*1\s*\)/.test(oc);
    b.removeAttribute('onclick');
    if (busy) return;
    busy = true;
    setTimeout(function () { busy = false; }, 5000);
    try { window.pwAuth(b, isNew ? 1 : 0); } catch (e) {}
  }, false);
})();
