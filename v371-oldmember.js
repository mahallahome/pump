/* v371-oldmember.js — العضو القديم (عنده خطة بمعنى خطة: سعرات > 0) ميشوفش لا intro ولا أونبوردينج.
   v372: (١) بنقرا الخطة من أي مفتاح متاح (gymawi أو gymawi@u:<uid> أو أي مفتاح جوّاه plan) بدل مفتاح واحد.
   (٢) plan_get بنقبل أي شكل رد معروف. (٣) defineProperty جوه try. (٤) المراقب بيخفي مش بيشيل،
   ومحدود بعدد محاولات، عشان ميعملش لف لا نهائي لو التطبيق بيعيد رسم الـintro. */
(function () {
  'use strict';
  if (window.__pump371) return; window.__pump371 = 1;
  var old = false, acts = 0;
  function planCal() {
    var best = 0;
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i) || '';
        if (!/(^|:)gymawi(@u:.*)?$/.test(k)) continue;
        var v = null; try { v = localStorage.getItem(k); } catch (e) { continue; }
        if (typeof v !== 'string' || !v) continue;
        try { var g = JSON.parse(v); var c = g && g.T && +g.T.cal; if (c > best) best = c; } catch (e2) {}
      }
    } catch (e) {}
    return best;
  }
  function sess() { try { return JSON.parse(localStorage.getItem('gymawi_sb') || 'null'); } catch (e) { return null; } }
  function okPlan(j) {
    if (!j) return false;
    var d = j.data || j.p_data || null;
    if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e) { return false; } }
    if (d && typeof d === 'object' && (d.gymawi || (d.p_data && d.p_data.gymawi))) return true;
    return false;
  }
  function hideIntro() {
    try {
      var I = document.getElementById('intro');
      if (I) { I.classList.add('gone'); I.style.display = 'none'; }
      if (document.body) document.body.classList.remove('intro-lock');
    } catch (e) {}
  }
  function hideOnb() {
    try {
      var o = document.getElementById('onb');
      if (o) { o.classList.remove('on'); o.style.display = 'none'; }
    } catch (e) {}
  }
  function mark() {
    if (old) return;
    old = true; window.__pumpOldMember = 1;
    hideIntro(); hideOnb();
  }
  function serverCheck() {
    var s = sess(), c = null;
    try { c = (typeof GCFG !== 'undefined' && GCFG && GCFG.url) ? GCFG : null; } catch (e) { c = null; }
    if (!c || !s || !s.t) return;
    try {
      fetch(c.url + '/rest/v1/rpc/plan_get', { method: 'POST',
        headers: { apikey: c.anon || '', Authorization: 'Bearer ' + s.t, 'Content-Type': 'application/json' },
        body: '{}' }).then(function (r) { return r.json(); }).then(function (j) {
        window.__pumpPlanRaw = j;
        if (j && j.ok && okPlan(j)) mark();
      }).catch(function () {});
    } catch (e) {}
  }
  function boot() {
    if (planCal() > 0) mark();
    try {
      var start = window.pumpOnbStart;
      Object.defineProperty(window, 'pumpOnbStart', {
        configurable: true,
        get: function () { return old ? function () {} : start; },
        set: function (v) { start = v; }
      });
    } catch (e) {}
    try {
      var t = 0;
      new MutationObserver(function () {
        if (!old || acts > 60) return;
        clearTimeout(t);
        t = setTimeout(function () { acts++; hideIntro(); hideOnb(); }, 150);
      }).observe(document.documentElement, { childList: true, subtree: true });
    } catch (e) {}
    serverCheck();
    setTimeout(function () { if (!old && planCal() > 0) mark(); }, 1200);
    setTimeout(function () { if (!old) serverCheck(); }, 3000);
    setTimeout(function () { if (!old) serverCheck(); }, 8000);
    setTimeout(function () { if (!old && planCal() > 0) mark(); }, 14000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
