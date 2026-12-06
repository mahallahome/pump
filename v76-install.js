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

  var bip = null, pill = null, sheet = null;

  function css(el, s) { el.style.cssText = s; }

  function hide() { if (pill) pill.remove(); if (sheet) { sheet.remove(); sheet = null; } }

  function showSheet() {
    if (sheet) { sheet.remove(); sheet = null; }
    sheet = document.createElement('div');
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

  function showPill() {
    if (standalone() || ls('pump_install_hide') === '1' || pill) return;
    pill = document.createElement('button');
    pill.type = 'button';
    pill.id = 'pumpInstallBtn';
    css(pill, 'position:fixed;left:50%;transform:translateX(-50%);bottom:calc(76px + env(safe-area-inset-bottom));z-index:9997;'
      + 'display:flex;align-items:center;gap:8px;background:#E9C565;color:#141005;border:0;border-radius:999px;'
      + 'padding:11px 16px;font-weight:800;font-size:14px;box-shadow:0 10px 26px rgba(0,0,0,.45);font-family:inherit');
    pill.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#141005" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v11"/><path d="M7 10l5 5 5-5"/><path d="M4 20h16"/></svg>'
      + '<span>' + T('ثبّت بمب على موبايلك', 'Install Pump on your phone') + '</span>'
      + '<span id="pumpInstallX" style="opacity:.55;font-weight:700;padding:0 2px">✕</span>';
    pill.addEventListener('click', function (e) {
      if (e.target && e.target.id === 'pumpInstallX') {
        e.stopPropagation(); ls('pump_install_hide', '1'); hide(); return;
      }
      if (bip) {
        try {
          bip.prompt();
          Promise.resolve(bip.userChoice).then(function () { bip = null; hide(); }).catch(function () { bip = null; showSheet(); });
        } catch (err) { bip = null; showSheet(); }
      } else {
        showSheet();
      }
    });
    document.body.appendChild(pill);
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); bip = e;
    if (!standalone()) showPill();
  });
  window.addEventListener('appinstalled', function () { ls('pump_install_hide', '1'); hide(); });
  if (window.matchMedia) {
    try {
      var mq = window.matchMedia('(display-mode: standalone)');
      if (mq.addEventListener) mq.addEventListener('change', function (e) { if (e.matches) hide(); });
    } catch (e) {}
  }
  window.addEventListener('load', function () { setTimeout(showPill, 2200); });
})();
