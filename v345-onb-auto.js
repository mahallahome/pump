/* v345-onb-auto.js — بعد أي تسجيل/دخول ناجح من غير خطة، الأونبوردينج كان لازم يفتح لوحده
   بدل ما العضو يدوس «أدخل بيانات الخطة» من الرئيسية. هنا بنراقب ردود التسجيل والدخول،
   ولو الجلسة قامت والجهاز لسه مفيهوش خطة بنفتح الأونبوردينج تلقائيًا (بعد ما نستنى لحظة
   عشان استرجاع الخطة من السيرفر ياخد فرصته الأول). */
(function () {
  'use strict';
  if (window.__pump345) return; window.__pump345 = 1;
  function hasPlan() {
    try {
      var g = JSON.parse(localStorage.getItem('gymawi') || 'null');
      return !!(g && g.p && g.T && +g.T.cal > 0);
    } catch (e) { return false; }
  }
  function signed() { try { return !!localStorage.getItem('gymawi_sb'); } catch (e) { return false; } }
  /* v380: عضو عنده سجل قديم مش «جديد»، ومابنفتحش الأونبوردينج قبل ما الاسترجاع يخلص
     (plan_get/log_get غير متزامنين، فكان بيلاقي الجهاز فاضي ويفتح «وزنك كام؟»). */
  function hasHistory() {
    try { if (sessionStorage.getItem('pump_old_member') === '1') return true; } catch (e) {}
    try {
      var L2 = window.__pump352;
      var full = (L2 && L2.fullLog) ? (L2.fullLog() || '') : '';
      return full.length > 200 || (localStorage.getItem('gymawi_log') || '').length > 200;
    } catch (e) { return false; }
  }
  function restoreDone() {
    try {
      var s = JSON.parse(localStorage.getItem('gymawi_sb') || 'null');
      if (!s || !s.t) return false;
      return !!sessionStorage.getItem('pump_plan_rst_' + String(s.t).slice(-14));
    } catch (e) { return false; }
  }
  function openWizard(force) {
    try {
      if (!signed() || hasPlan() || hasHistory()) return;
      if (!force && !restoreDone()) return;
      var el = document.getElementById('onb');
      if (el && el.classList.contains('on')) return;      /* مفتوح بالفعل */
      if (typeof window.pumpOnbStart !== 'function') return;
      window.pumpOnbStart();
    } catch (e) {}
  }
  function schedule() {
    /* v381: أول محاولة بعد ٦ ثواني — قبل كده السجل لسه بيتحمّل من IDB فالتشيك بيلاقي الجهاز فاضي */
    setTimeout(function () { openWizard(false); }, 6000);
    setTimeout(function () { openWizard(false); }, 12000);
    setTimeout(function () { openWizard(false); }, 20000);
    setTimeout(function () { openWizard(true); }, 30000);
  }
  var of = window.fetch;
  if (typeof of !== 'function') return;
  window.fetch = function (u, o) {
    var url = String((u && u.url) || u || '');
    var p = of.apply(this, arguments);
    try {
      if (/\/functions\/v1\/signup/.test(url) || /\/auth\/v1\/token\?grant_type=password/.test(url)) {
        p.then(function (r) {
          if (!r || !r.ok) return;
          r.clone().json().then(function (j) {
            if (j && j.access_token) schedule();
          }).catch(function () {});
        }).catch(function () {});
      }
    } catch (e) {}
    return p;
  };
})();
