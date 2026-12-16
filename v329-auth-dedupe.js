/* v329-auth-dedupe.js — الضغط الواحد على «دخول»/«حساب جديد» كان بيطلع طلبين متزامنين
   (inline onclick + delegate)، والطلبين بيتخانقوا على إنشاء نفس المستخدم فيطلع
   "Database error creating new user" ورسالة مربكة. هنا كل ضغطة = طلب واحد بس. */
(function () {
  'use strict';
  if (window.__pump329) return; window.__pump329 = 1;
  var orig = window.pwAuth;
  if (typeof orig !== 'function') return;
  var until = 0, key = '';
  window.pwAuth = function (btn, isNew) {
    var now = Date.now();
    var k = (btn && (btn.textContent || '').trim()) + '|' + (isNew ? 1 : 0);
    if (now < until && k === key) return;   /* نفس الضغطة مكررة: نتجاهلها */
    until = now + 2500; key = k;
    try { return orig.apply(this, arguments); } catch (e) {}
  };
})();
