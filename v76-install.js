/* v76-install.js — زرار تثبيت واضح جوه التطبيق.
   بيستخدم beforeinstallprompt لما يكون متاح، ولو مش متاح (آيفون أو متصفح مش مدعوم)
   بيعرض تعليمات التثبيت. بيختفي خالص لما التطبيق يبقى متثبت أو المستخدم يقفله. */
(function () {
  'use strict';
  if (window.__pumpInstall) return; window.__pumpInstall = 1;

  function standalone() {
    try {
      return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
    } catch (e) { return false; }
  }
  function ls(k, v) { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch (e) { return null; } }
  function T(ar, en) { try { return localStorage.getItem('gymawi_lang') === 'en' ? en : ar; } catch (e) { return ar; } }

  var bip = null, sheet = null, prompting = false;

  function css(el, s) { el.style.cssText = s; }

  function showSheet() {
    if (sheet) { sheet.remove(); sheet = null; }
    sheet = document.createElement('div');
    sheet.id = 'pumpInstallHelp';
    sheet.setAttribute('role','dialog');
    sheet.setAttribute('aria-modal','true');
    css(sheet, 'position:fixed;inset:0;z-index:99998;background:rgba(4,6,5,.72);display:flex;align-items:flex-end;justify-content:center;padding:16px 16px calc(16px + env(safe-area-inset-bottom))');
    var card = document.createElement('div');
    css(card, 'background:#0E1411;border:1px solid #24302a;border-radius:18px;padding:18px;max-width:420px;width:100%;color:#F4F2E8;font-family:inherit;box-shadow:0 18px 50px rgba(0,0,0,.5)');
    card.innerHTML =
      '<div style="font-weight:800;font-size:17px;margin-bottom:10px">' + T('ثبّت بمب على موبايلك', 'Install Pump on your phone') + '</div>' +
      '<div style="font-size:14px;line-height:1.7;opacity:.9">' +
      '<b>' + T('أندرويد (كروم)', 'Android (Chrome)') + ':</b> ' + T('اضغط ⋮ فوق يمين المتصفح ← «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».', 'Tap ⋮ in the browser menu, then "Install app" or "Add to Home screen".') + '<br><br>' +
      '<b>' + T('آيفون (سفاري)', 'iPhone (Safari)') + ':</b> ' + T('اضغط زر المشاركة ⬆ ← «إضافة إلى الشاشة الرئيسية».', 'Tap the Share button, then "Add to Home Screen".') +
      '</div>' +
      '<button type="button" style="margin-top:16px;width:100%;background:#E9C565;color:#111;border:0;border-radius:12px;padding:12px;font-weight:800;font-size:15px">' + T('تمام', 'Got it') + '</button>';
    sheet.appendChild(card);
    sheet.addEventListener('click', function (e) { if (e.target === sheet) { sheet.remove(); sheet = null; } });
    card.querySelector('button').addEventListener('click', function () { sheet.remove(); sheet = null; });
    document.body.appendChild(sheet);
  }

  function btnHTML() {
    return '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v11"/><path d="M7 10l5 5 5-5"/><path d="M4 20h16"/></svg>'
      + '<span>' + T('ثبّت التطبيق على موبايلك', 'Install the app on your phone') + '</span>';
  }
  var STYLE = 'display:flex;align-items:center;justify-content:center;gap:8px;width:100%;box-sizing:border-box;'
    + 'background:transparent;border:1.5px solid rgba(233,197,101,.55);color:#E9C565;border-radius:14px;'
    + 'padding:12px 14px;font-weight:800;font-size:15px;font-family:inherit;margin-top:10px;cursor:pointer';

  function fire(e) {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    if (standalone() || ls('pump_install_hide') === '1' || prompting) return;
    var pending = bip;
    if (!pending) { showSheet(); return; }
    bip = null;
    prompting = true;
    try {
      var shown = pending.prompt();
      Promise.resolve(shown).then(function (answer) {
        return answer && answer.outcome ? answer : pending.userChoice;
      }).then(function (answer) {
        prompting = false;
        if (answer && answer.outcome === 'accepted') { ls('pump_install_hide','1'); hideAll(); }
      }, function () { prompting = false; });
    } catch (err) { prompting = false; }
  }
  window.pwaInstall = fire;

  function hideAll() {
    var a = document.getElementById('pumpInstallHome'); if (a) a.remove();
    var m = document.getElementById('btnInstall'); if (m) m.classList.add('hide');
    if (sheet) { sheet.remove(); sheet = null; }
  }

  function place() {
    if (standalone()) { hideAll(); return; }
    if (ls('pump_install_hide') === '1') return;
    /* 1) الصفحة الأولى: تحت زرار «ادخل بمب» */
    var cta = document.querySelector('.in-cta');
    if (cta && cta.parentNode && !document.getElementById('pumpInstallHome')) {
      var b = document.createElement('button');
      b.type = 'button'; b.id = 'pumpInstallHome';
      b.style.cssText = STYLE;
      b.innerHTML = btnHTML();
      b.addEventListener('click', fire);
      var after = document.querySelector('#intro .pump-after184');
      if (after) after.insertBefore(b, after.firstChild);
      else cta.parentNode.insertBefore(b, cta.nextSibling);
    }
    /* 2) تبويب المزيد: نفس الزرار اللي موجود في الكود، بس ظاهر وبيشتغل صح */
    var m = document.getElementById('btnInstall');
    if (m) {
      try { if (m.parentNode && m.parentNode.firstElementChild !== m) m.parentNode.insertBefore(m, m.parentNode.firstElementChild); } catch (e) {}
      m.classList.remove('hide');
      m.style.cssText = STYLE + ';margin-top:6px';
      m.innerHTML = btnHTML();
      m.onclick = fire;
    }
  }

  function later() { setTimeout(place, 300); }
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); bip = e; later(); });
  window.addEventListener('appinstalled', function () { bip = null; prompting = false; ls('pump_install_hide', '1'); hideAll(); });
  if (window.matchMedia) {
    try {
      var mq = window.matchMedia('(display-mode: standalone)');
      if (mq.addEventListener) mq.addEventListener('change', function (e) { if (e.matches) hideAll(); });
    } catch (e) {}
  }
  window.addEventListener('load', function () {
    setTimeout(place, 900);
    setTimeout(place, 2600);
    try {
      var mo = new MutationObserver(function () { if (!document.getElementById('pumpInstallHome') && !standalone()) place(); });
      mo.observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  });
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('#bnav button') : null;
    if (t) later();
  }, true);
})();
