/* v139-lib-lazy.js — مكتبة التمارين تترسم أول مرة تتفتح، مش وقت الإقلاع
   المكتبة (162 كارت + قاموس العضلات) جوه <details> مقفول في شاشة النصائح، ومحدش شايفها
   وقت الفتح. كانت بتترسم مع الإقلاع وبتاكل حوالي ثانية كاملة من أول تحميل.
   هنا بنستنى لحد ما تتفتح، وبعدها بننده نفس الدوال بالظبط: exDraw2() و libDraw().
   نفس الكود، نفس الشكل، نفس الرسومات المتحركة — بس في وقتها. */
(function () {
  'use strict';
  if (window.__pumpLibLazy139) return; window.__pumpLibLazy139 = 1;

  var drawn = false;

  function grid() { return document.getElementById('exg'); }
  function visible(el) { return !!(el && (el.offsetWidth || el.offsetHeight || el.getClientRects().length)); }

  function drawNow() {
    if (drawn) return;
    var g = grid();
    if (!g) return;
    drawn = true;
    window.__pumpLibDrawn = 1;
    /* v113 بيعيد الرسم بنفسه (exDraw2 + شرائح العضلات + التلميحات)، فبنستخدمه لو موجود */
    try {
      if (typeof window.__pumpV113DrawLib === 'function') window.__pumpV113DrawLib();
      else if (typeof window.exDraw2 === 'function') window.exDraw2();
      else if (typeof window.exDraw === 'function') window.exDraw();
    } catch (e) {}
    /* أول نداء للرسم بيرجّع عدد ناقص لو المكتبة كانت لسه مقفولة؛ بنعيده مرة واحدة لو الناقص */
    var want = (window.EX || []).length;
    if (g && want && g.children.length < want) {
      try { if (typeof window.exDraw2 === 'function') window.exDraw2(); } catch (e) {}
    }
    try { if (typeof window.libDraw === 'function') window.libDraw(); } catch (e) {}
    try { if (typeof window.pumpDemoDecorate === 'function') window.pumpDemoDecorate(g); } catch (e) {}
  }
  window.pumpDrawLibrary = drawNow;

  /* أول ما الـ details بتفتح */
  document.addEventListener('toggle', function (e) {
    var t = e.target;
    if (!t || t.tagName !== 'DETAILS' || !t.open) return;
    if (t.contains(grid())) drawNow();
  }, true);

  /* احتياطي: أي ضغطة على عنوان تفصيلة، أو أي تنقّل، بنشوف إذا المكتبة بقت ظاهرة */
  function check() { if (!drawn && visible(grid())) drawNow(); }
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (t && t.closest && t.closest('summary')) setTimeout(check, 80);
  }, true);
  if (typeof window.tab === 'function') {
    var _tab = window.tab;
    window.tab = function () { var r = _tab.apply(this, arguments); setTimeout(check, 120); return r; };
  }
})();
