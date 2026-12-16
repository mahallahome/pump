/* v418-guest-log.js — الزائر في «سجلي» لازم يشوف سجل تمارينه (فاضي أو اللي على الجهاز)
   وكارت «جرّب برو» بعده. قبل كده CSS بتاع pro-off كان بيخفي .pro في #v9 كله،
   فالسجل مكانش بيترندر أصلًا للزائر. هنا بنسمح بـ.pro في #v9 بس — باقي الأقسام زي ما هي. */
(function () {
  'use strict';
  if (window.__pumpGuestLog418) return; window.__pumpGuestLog418 = 1;

  var css = 'body.pro-off #v9 .pro{display:block !important}'
          + 'body.pro-off #v9 .pro > *{opacity:1}';
  function inject() {
    try {
      if (document.getElementById('gl418')) return;
      var st = document.createElement('style');
      st.id = 'gl418';
      st.textContent = css;
      (document.head || document.documentElement).appendChild(st);
    } catch (e) {}
  }
  function drawLog() {
    try {
      var v9 = document.getElementById('v9');
      if (!v9 || v9.classList.contains('hide')) return;
      if (typeof window.wlDraw === 'function') window.wlDraw();
    } catch (e) {}
  }
  function tick() { inject(); drawLog(); }
  inject();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tick);
  else tick();
  setInterval(tick, 2000);
  try {
    var t = window.tab;
    if (typeof t === 'function' && !t.__gl418) {
      var w = function (n) { var r = t.apply(this, arguments); if (+n === 9) { inject(); setTimeout(drawLog, 80); setTimeout(drawLog, 500); } return r; };
      w.__gl418 = 1;
      window.tab = w;
    }
  } catch (e) {}
})();
