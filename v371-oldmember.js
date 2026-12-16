/* v371-oldmember.js — العضو القديم (عنده خطة بمعنى خطة) ميشوفش لا intro ولا أونبوردينج.
   الشرط على وجود الخطة نفسها (سعرات > 0) محليًا أو من plan_get، مش على flag جلسة.
   بنشيل #intro و#onb من الـDOM، وبنخلي pumpOnbStart ما تعملش حاجة، وأي زرار
   «كمّل من حيث وقفت» يودّي للرئيسية. */
(function () {
  'use strict';
  if (window.__pump371) return; window.__pump371 = 1;
  var old = false;
  function planLocal() {
    try {
      var g = JSON.parse(localStorage.getItem('gymawi') || 'null');
      return !!(g && g.T && +g.T.cal > 0);
    } catch (e) { return false; }
  }
  function sess() { try { return JSON.parse(localStorage.getItem('gymawi_sb') || 'null'); } catch (e) { return null; } }
  function killIntro() {
    try {
      var I = document.getElementById('intro');
      if (I) { I.classList.add('gone'); I.style.display = 'none'; if (I.parentNode) I.parentNode.removeChild(I); }
      document.body.classList.remove('intro-lock');
    } catch (e) {}
  }
  function killOnb() {
    try {
      var o = document.getElementById('onb');
      if (o) { o.classList.remove('on'); o.style.display = 'none'; if (o.parentNode) o.parentNode.removeChild(o); }
    } catch (e) {}
  }
  function mark() {
    old = true; window.__pumpOldMember = 1;
    killIntro(); killOnb();
  }
  function serverCheck() {
    var s = sess(), c = null;
    try { c = (typeof GCFG !== 'undefined' && GCFG && GCFG.url) ? GCFG : null; } catch (e) { c = null; }
    if (!c || !s || !s.t) return;
    try {
      fetch(c.url + '/rest/v1/rpc/plan_get', { method: 'POST',
        headers: { apikey: c.anon || '', Authorization: 'Bearer ' + s.t, 'Content-Type': 'application/json' },
        body: '{}' }).then(function (r) { return r.json(); }).then(function (j) {
        if (j && j.ok && j.data && j.data.gymawi) mark();
      }).catch(function () {});
    } catch (e) {}
  }
  function boot() {
    if (planLocal()) mark();
    /* أي محاولة لفتح الأونبوردينج بعد ما نعرف إنه عضو قديم = مرفوضة */
    var start = window.pumpOnbStart;
    Object.defineProperty(window, 'pumpOnbStart', {
      configurable: true,
      get: function () { return old ? function () {} : start; },
      set: function (v) { start = v; }
    });
    /* أي إدخال جديد للـintro/الأونبوردينج في الـDOM بيتشال */
    try {
      new MutationObserver(function () { if (old) { killIntro(); killOnb(); } }).observe(document.documentElement, { childList: true, subtree: true });
    } catch (e) {}
    serverCheck();
    setTimeout(function () { if (!old && planLocal()) mark(); }, 1200);
    setTimeout(function () { if (!old) serverCheck(); }, 3000);
    setTimeout(function () { if (!old) serverCheck(); }, 8000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
