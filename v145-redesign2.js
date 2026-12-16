/* v145-redesign2.js — موف 4 و 5 من الريديزاين
   4) تاب التمرين: أول كارت تمرين أكبر، وزر «ابدأ التمرين المباشر» يفضل في متناول اليد وانت بتنزل.
   5) الرئيسية: بانر التجربة ينزل تحت كارت تمرين النهارده (مكانه مش بيتشال). */
(function () {
  'use strict';

  var CSS = ''
    /* ---- 4: تاب التمرين ---- */
    + '#v7 #lwbtn{position:sticky;top:0;z-index:30;margin:0 0 12px!important;padding:9px 0 12px!important;'
    + 'background:linear-gradient(180deg,#0a0a0a 74%,rgba(10,10,10,0))}'
    + '#v7 #lwbtn .btn{width:100%!important;padding:17px 14px!important;font-size:17.5px!important;font-weight:900!important;'
    + 'border:0!important;border-radius:16px!important;color:#141005!important;'
    + 'background:linear-gradient(180deg,#f0c25c,#dca93c)!important;'
    + 'box-shadow:0 10px 24px rgba(226,178,78,.26),0 1px 0 rgba(255,255,255,.35) inset!important}'
    + '#v7 #lwbtn .btn:active{transform:translateY(1px)}'
    + '#v7 #wex > .card:first-child{padding:15px 14px 16px!important;border-radius:20px!important;'
    + 'border:1px solid rgba(226,178,78,.34)!important;margin-bottom:14px!important;'
    + 'background:linear-gradient(165deg,rgba(226,178,78,.12),rgba(226,178,78,.02) 48%),#101010!important;'
    + 'box-shadow:0 10px 30px rgba(0,0,0,.45)!important}'
    + '#v7 #wex > .card:first-child .meal-h h2{font-size:22px!important;line-height:1.25}'
    + '#v7 #wex > .card:first-child .meal-h small{font-size:13px!important;color:#e8d7ab!important}'
    + '#v7 #wex > .card:first-child svg.an{height:178px!important;width:auto!important;max-width:100%!important}'
    + '#v7 #wex > .card:first-child .row input{padding:13px 8px!important;font-size:16px!important}'
    + '#v7 #wex > .card:first-child .btn{padding:13px 14px!important;font-size:15px!important}'
    /* ---- 5: بانر التجربة تحت الهيرو ---- */
    /* مؤقّت الراحة: زر واضح يدخّلك على المؤقّت اللي التطبيق بيعمله لوحده بعد كل مجموعة */
    + '#v7 #rdRest{margin:0 0 12px!important;width:100%;padding:12px 14px!important;border-radius:14px!important;'
    + 'background:rgba(255,255,255,.03)!important;border:1px solid rgba(226,178,78,.30)!important;'
    + 'color:#e2b24e!important;font-size:14px!important;font-weight:800!important;cursor:pointer!important}'
    + '#v7 #rdRest:active{transform:translateY(1px)}'
    + '#v1 > #trialbar{margin:12px 0 2px!important}';

  function style() {
    if (document.getElementById('rd2Css')) return;
    var s = document.createElement('style');
    s.id = 'rd2Css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  /* 5) البانر يمشي تحت كارت تمرين النهارده، جوه تاب الرئيسية */
  function moveTrial() {
    var tb = document.getElementById('trialbar');
    var v1 = document.getElementById('v1');
    var hero = document.getElementById('rdHero');
    if (!tb || !v1 || !hero) return;
    if (tb.parentElement === v1 && tb.previousElementSibling === hero) return;
    if (tb.nextElementSibling && tb.nextElementSibling.id === 'rdHero') return;
    try { hero.insertAdjacentElement('afterend', tb); } catch (e) {}
  }

  /* الأرقام دي (رسومات التمارين جوه الكروت) مابتترسمش في البيلد الحالي
     لأن anStart() مبقتش بتتنادى عند الإقلاع. بنشغّلها هنا بنفس طريقة الإنتاج. */
  function startAn() {
    try { if (window.anStart) window.anStart(); } catch (e) {}
  }

  /* مؤقّت الراحة موجود في التطبيق (v124-rest) بس مبيبانش غير بعد ما تحفظ مجموعة.
     الزر ده بيفتحه من غير ما تحفظ حاجة. */
  function restBtn() {
    var v7 = document.getElementById('v7');
    var lw = document.getElementById('lwbtn');
    if (!v7 || !lw || document.getElementById('rdRest')) return;
    var en = (typeof LANG !== 'undefined' && LANG === 'en');
    var b = document.createElement('button');
    b.id = 'rdRest';
    b.type = 'button';
    b.innerHTML = en ? '⏱ Rest timer' : '⏱ مؤقّت الراحة بين المجموعات';
    b.addEventListener('click', function () {
      try { if (window.rtOpen) return window.rtOpen(); } catch (e) {}
      try { tab(7); } catch (e) {}
    });
    lw.parentNode.insertBefore(b, lw.nextSibling);
  }

  function boot() {
    style();
    moveTrial();
    startAn();
    restBtn();
    var n = 0;
    var iv = setInterval(function () {
      n++;
      moveTrial();
      restBtn();
      if (!window.AN) startAn();
      if (n > 120) clearInterval(iv);
    }, 500);
    document.addEventListener('click', function () { setTimeout(function () { moveTrial(); restBtn(); }, 400); }, true);
    window.addEventListener('load', function () { setTimeout(moveTrial, 900); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
