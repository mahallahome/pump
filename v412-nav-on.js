/* v412-nav-on.js — تنضيف حالة الناف + أول دخول بيوصل «خطتي» فعلًا.
   ١) زر واحد بس بيكون عليه «on»: بنحسبه من القسم الظاهر (vN) مش من آخر ضغطة،
      فأي موديول بيلخبط الكلاس بيتصلّح في نفس اللحظة.
   ٢) بعد الدخول/الاسترجاع، الشاشة نفسها بتتحوّل لـ«خطتي» (tab(1)) — مش بس القيمة المتخزنة. */
(function () {
  'use strict';
  if (window.__pumpNav412) return; window.__pumpNav412 = 1;

  var BTN = [
    ['b1', 1], ['b2', 2], ['b9', 9], ['b7', 7], ['b5', 5], ['b8', 8]
  ];
  /* الأقسام اللي بتتفتح من شيت «المزيد» بتنوّر زر «المزيد» */
  var MORE_TABS = [3, 4, 6, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];

  function visiblePane() {
    for (var n = 1; n <= 19; n++) {
      var e = document.getElementById('v' + n);
      if (e && !e.classList.contains('hide')) return n;
    }
    return 0;
  }
  function norm() {
    try {
      var sheet = document.getElementById('bsheet');
      var sheetOpen = sheet && !sheet.classList.contains('hide');
      var pane = visiblePane();
      var want = '';
      for (var i = 0; i < BTN.length; i++) if (BTN[i][1] === pane) want = BTN[i][0];
      if (!want) {
        if (MORE_TABS.indexOf(pane) >= 0 || sheetOpen) want = 'bm';
      }
      var all = ['b1', 'b2', 'b9', 'b7', 'b5', 'b8', 'bm'];
      for (var j = 0; j < all.length; j++) {
        var el = document.getElementById(all[j]);
        if (!el) continue;
        var on = (all[j] === want);
        if (on && !el.classList.contains('on')) el.classList.add('on');
        if (!on && el.classList.contains('on')) el.classList.remove('on');
      }
      window.__pumpNav412Last = { pane: pane, on: want };
    } catch (e) {}
  }
  window.__pumpNav412Norm = norm;

  /* أي تغيير في التابات يمر من هنا */
  try {
    var t = window.tab;
    if (typeof t === 'function' && !t.__pump412) {
      var w = function () { var r = t.apply(this, arguments); setTimeout(norm, 30); setTimeout(norm, 400); return r; };
      w.__pump412 = 1;
      window.tab = w;
    }
  } catch (e) {}
  try {
    var bm = window.bMore;
    if (typeof bm === 'function' && !bm.__pump412) {
      var w2 = function () { var r = bm.apply(this, arguments); setTimeout(norm, 30); return r; };
      w2.__pump412 = 1;
      window.bMore = w2;
    }
  } catch (e) {}

  document.addEventListener('click', function () { setTimeout(norm, 60); setTimeout(norm, 500); }, true);
  setInterval(norm, 1500);

  /* ===== أول دخول: الشاشة تروح «خطتي» ===== */
  function hasSess() { try { return !!localStorage.getItem('gymawi_sb'); } catch (e) { return false; } }
  function uidNow() {
    try {
      var s = JSON.parse(localStorage.getItem('gymawi_sb') || 'null');
      if (!s || !s.t) return '';
      var p = String(s.t).split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      while (p.length % 4) p += '=';
      return JSON.parse(atob(p)).sub || '';
    } catch (e) { return ''; }
  }
  /* v413: بنكتب التاب المحفوظ نفسه «خطتي» قبل ما نحوّل الشاشة، عشان استرجاع التاب
     بعد الدخول (app278-rest) مايرجّعش الشاشة للتاب القديم تاني. */
  function goHome() {
    try {
      var u = uidNow();
      localStorage.setItem('pump_nav_v260', JSON.stringify({ t: 1, y: 0, at: Date.now(), u: u, acc: u ? 1 : 0 }));
    } catch (e) {}
    try { if (typeof window.tab === 'function') window.tab(1); } catch (e) {}
    setTimeout(function () { try { norm(); } catch (e) {} }, 120);
  }
  function forceOnce() {
    try {
      if (sessionStorage.getItem('pump_force_home') !== '1') return;
      sessionStorage.removeItem('pump_force_home');
      setTimeout(goHome, 900);
      setTimeout(goHome, 2200);
      setTimeout(goHome, 4000);
    } catch (e) {}
  }
  /* عند تحميل الصفحة (بعد الريلود اللي بيحصل بعد الدخول) */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(forceOnce, 300); });
  else setTimeout(forceOnce, 300);

  /* لحظة الدخول نفسها: بنعلّم إن لازم نروح «خطتي» وبنجرب فورًا كمان */
  try {
    var si = localStorage.setItem;
    if (typeof si === 'function' && !si.__pump412) {
      var w3 = function (k, v) {
        var r = si.apply(this, arguments);
        try {
          if (k === 'gymawi_sb' && v) {
            sessionStorage.setItem('pump_force_home', '1');
            setTimeout(goHome, 1200);
            setTimeout(goHome, 3000);
            setTimeout(goHome, 5500);
          }
        } catch (e) {}
        return r;
      };
      w3.__pump412 = 1;
      localStorage.setItem = w3;
    }
  } catch (e) {}
})();
