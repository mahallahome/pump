/* v240-lib-warm.js — مكتبة التمارين تتجهّز في وقت فراغ، مش وقت الضغط.
   نداء pumpDrawLibrary بيرسم 195 كارت + رسوماتهم مرة واحدة (قِسناها ~3 ثواني على موبايل).
   كان بيحصل لحظة الضغط على «كل التمارين» فالتاب يتجمّد. هنا بنعمله بعد ما التطبيق يخلص تحميل
   وفي وقت فراغ المتصفح، فلو المستخدم فتح المكتبة بعدين بتفتح فورًا. لو ضغط قبل كده، السكربت
   بيسيب المسار القديم يعمل شغله زي ما هو. */
(function () {
  'use strict';
  if (window.__pumpLibWarm240) return;
  window.__pumpLibWarm240 = 1;

  function grid() { return document.getElementById('exg'); }
  function ready() {
    var g = grid();
    if (!g) return false;
    if (g.children.length) return true;
    if (typeof window.pumpDrawLibrary !== 'function') return false;
    try { window.pumpDrawLibrary(); } catch (e) { return false; }
    return true;
  }
  function schedule() {
    var idle = window.requestIdleCallback;
    var run = function () { try { ready(); } catch (e) {} };
    if (typeof idle === 'function') idle(run, { timeout: 4000 });
    else setTimeout(run, 1200);
  }
  function boot() {
    /* بعد الإقلاع بشوية، وبس لو التطبيق مش في نص شغل (مفيش overlay مفتوح) */
    setTimeout(function () {
      if (document.getElementById('p221lib')) return;
      schedule();
    }, 6000);
  }
  if (document.readyState === 'complete') boot();
  else window.addEventListener('load', boot);
})();
