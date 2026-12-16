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
    try { if (sessionStorage.getItem('pump_has_log') === '1') return true; } catch (e) {}
    try {
      var L2 = window.__pump352;
      var full = (L2 && L2.fullLog) ? (L2.fullLog() || '') : '';
      return full.length > 200 || (localStorage.getItem('gymawi_log') || '').length > 200;
    } catch (e) { return false; }
  }
  /* v382: منقررش قبل ما الاسترجاع يستقر — إشارة v328 نفسها اللي بتتكتب بعد ما السجل ينزل */
  function settled() {
    try { if (sessionStorage.getItem('pump_old_member') === '1') return true; } catch (e) {}
    try { return sessionStorage.getItem('pump_restore_settled') === '1'; } catch (e) { return false; }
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
      /* v385: settled() وحدها كفاية — restoreDone() كانت بتربط القرار بتوكن الجلسة، وأي refresh
         للتوكن بيغيّر المفتاح فيقفل الويزارد في وش العضو الجديد. */
      if (!force && !settled()) return;
      /* v384: العضو الجديد محتاج يدخل التطبيق الأول (الـintro بيقفل الطريق) وبعدها الويزارد */
      try {
        var I = document.getElementById('intro');
        if (I && !I.classList.contains('gone')) {
          if (typeof window.introEnter === 'function') window.introEnter();
          I.classList.add('gone'); I.style.display = 'none';
          if (document.body) document.body.classList.remove('intro-lock');
        }
      } catch (e) {}
      var el = document.getElementById('onb');
      if (el && el.classList.contains('on')) return;      /* مفتوح بالفعل */
      if (typeof window.pumpOnbStart !== 'function') return;
      window.pumpOnbStart();
    } catch (e) {}
  }
  function schedule() {
    /* v382: بنحاول كتير — القرار نفسه مربوط بإشارة «الاسترجاع استقر»، مش بعدد الثواني */
    [6000, 12000, 20000, 30000, 45000].forEach(function (d) { setTimeout(function () { openWizard(false); }, d); });
    setTimeout(function () { openWizard(true); }, 60000);
  }
  /* v386: الصفحة اللي بتقوم وجلسة موجودة أصلًا (بعد الريلود اللي بيحصل بعد التسجيل) مكنتش
     بتعمل schedule() خالص، فالويزارد مكنش بيفتح للعضو الجديد. */
  if (signed()) schedule();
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
