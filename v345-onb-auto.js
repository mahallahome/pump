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
  function openWizard() {
    try {
      if (!signed() || hasPlan()) return;
      var el = document.getElementById('onb');
      if (el && el.classList.contains('on')) return;      /* مفتوح بالفعل */
      if (typeof window.pumpOnbStart !== 'function') return;
      window.pumpOnbStart();
    } catch (e) {}
  }
  function schedule() {
    setTimeout(openWizard, 1500);
    setTimeout(openWizard, 4000);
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
