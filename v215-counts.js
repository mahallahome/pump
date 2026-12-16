/* v215-counts.js — مصدر واحد للأرقام: نمنع التكرار اللي بيتولد في وضع الإنجليزي،
   وبعدها نحسب التمارين/الأطباق/الوجبات من المصفوفات الفعلية ونكتبها في PUMP_COUNTS
   ومنه تتغذى أرقام الصفحة الأولى. */
(function () {
  'use strict';
  if (window.__pumpCounts215) return;
  window.__pumpCounts215 = 1;

  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/[\u064B-\u065F\u0640]/g, '')
      .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }

  function compute() {
    /* المصدر الواحد هو counts.json (اتحسب وقت البناء). ممنوع نكتب فوقه بأطوال المصفوفات
       وقت التشغيل: في وضع الإنجليزي التطبيق بيعيد بناء المحتوى فالأطوال بتختلف. */
    var C = window.PUMP_COUNTS || {};
    if (!C.ex || !C.dishes || !C.meals) {
      C = { ex: (window.EX || []).length, dishes: Object.keys(window.F || {}).length, meals: (window.RMEALS || []).length };
      window.PUMP_COUNTS = C;
    }
    return C;
  }

  function paint() {
    var C = window.PUMP_COUNTS || {};
    var box = document.getElementById('bstat');
    if (!box) return;
    var bs = box.querySelectorAll('b');
    var vals = [C.meals, C.dishes, C.ex];
    for (var i = 0; i < bs.length && i < vals.length; i++) {
      var v = String(vals[i]);
      if (bs[i].textContent !== v) bs[i].textContent = v;
    }
  }

  
  function run() {
    compute();
    paint();
  }

  function boot() {
    run();
    setTimeout(run, 800);
    setTimeout(run, 2200);
    setTimeout(run, 4500);
    setTimeout(run, 7000);
    setTimeout(run, 11000);
    /* v222: الأرقام بتترجع لأطوال المصفوفات بعد أي إعادة رسم أو تبديل لغة، فبنعيد الطلاء */
    var ticks = 0;
    var iv = setInterval(function () { paint(); if (++ticks > 60) clearInterval(iv); }, 700);
    window.addEventListener('click', function () { setTimeout(paint, 120); }, true);
    window.__pumpCounts215Stats = function () {
      return { counts: window.PUMP_COUNTS };
    };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
