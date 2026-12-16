/* v242-invite-modal.js — دعوة الأصدقاء في مكان ثابت على الصفحة (شاشة «المزيد»)، مش جوه شيت.
   مودال بسيط: نص الدعوة جاهز في مربع، زرار «انسخ» بتوست، وزرار «مشاركة» لو المتصفح بيدعمها.
   مفيش window.open ومفيش شيت بيعيد الرسم، فالتجربة ثابتة وممكن تتجرب بدوسة واحدة. */
(function () {
  'use strict';
  if (window.__pumpInviteModal242) return;
  window.__pumpInviteModal242 = 1;

  function isEN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T_(ar, en) { return isEN() ? en : ar; }
  function ref() {
    try {
      var r = localStorage.getItem('gymawi_ref');
      if (!r) { r = 'PUMP' + Math.floor(1000 + Math.random() * 9000); localStorage.setItem('gymawi_ref', r); }
      return r;
    } catch (e) { return 'PUMP'; }
  }
  function inviteText() {
    var base = T_('جرّب تطبيق بمب: تمرينك وأكلك وخطتك في مكان واحد. سجّل من اللينك ده:',
                  'Try Pump: your workout, food and plan in one place. Sign up here:');
    return base + ' https://pump-app.pages.dev/?ref=' + ref();
  }

  var tEl = null, tT = 0;
  function toast(msg) {
    try {
      if (!tEl) {
        tEl = document.createElement('div');
        tEl.id = 'p242toast';
        tEl.style.cssText = 'position:fixed;left:50%;bottom:calc(96px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);' +
          'z-index:10005;max-width:88vw;padding:12px 16px;border-radius:14px;background:#1b1b1e;color:#f2f0ec;' +
          'border:1px solid rgba(233,197,101,.45);font:600 14px/1.5 system-ui,-apple-system,Segoe UI,sans-serif;text-align:center';
        document.body.appendChild(tEl);
      }
      tEl.textContent = msg;
      tEl.style.display = 'block';
      clearTimeout(tT);
      tT = setTimeout(function () { if (tEl) tEl.style.display = 'none'; }, 3000);
    } catch (e) {}
  }

  function copyText(txt) {
    window.__lastCopyOk = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(txt).then(function () { window.__lastCopyOk = true; return true; })
        .catch(function () { var ok = legacy(txt); window.__lastCopyOk = ok; return ok; });
    }
    var ok2 = legacy(txt); window.__lastCopyOk = ok2;
    return Promise.resolve(ok2);
  }
  function legacy(txt) {
    try {
      var ta = document.createElement('textarea');
      ta.value = txt;
      ta.style.cssText = 'position:fixed;left:-9999px;top:0';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  function openModal() {
    var old = document.getElementById('p242modal');
    if (old) old.parentNode.removeChild(old);
    var d = document.createElement('div');
    d.id = 'p242modal';
    d.style.cssText = 'position:fixed;inset:0;z-index:10004;background:rgba(0,0,0,.62);display:flex;align-items:center;justify-content:center;padding:18px';
    var box = document.createElement('div');
    box.style.cssText = 'background:#1b1b1e;border:1px solid rgba(233,197,101,.45);border-radius:18px;padding:16px;max-width:94vw;width:420px;color:#f2f0ec;font-family:inherit';
    var h = document.createElement('div');
    h.style.cssText = 'font:800 16px/1.5 inherit;margin-bottom:10px';
    h.textContent = T_('دعوة الأصدقاء', 'Invite friends');
    var ta = document.createElement('textarea');
    ta.value = inviteText();
    ta.readOnly = true;
    ta.style.cssText = 'width:100%;min-height:96px;background:#111;color:#f2f0ec;border:1px solid #333;border-radius:12px;padding:10px;font:500 13px/1.7 inherit;direction:rtl';
    var row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:8px;margin-top:10px';
    var copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.textContent = T_('انسخ', 'Copy');
    copyBtn.style.cssText = 'flex:1;padding:11px;border-radius:12px;border:0;background:#e9c565;color:#141414;font:800 14px inherit';
    copyBtn.onclick = function () {
      var done = false;
      var settle = function (ok) {
        if (done) return; done = true;
        if (ok) { toast(T_('اللينك اتنسخ — ابعته لأصحابك', 'Link copied — send it to your friends')); }
        else { try { ta.focus(); ta.select(); } catch (e) {} toast(T_('حدد النص وانسخه', 'Select the text and copy it')); }
      };
      try { copyText(ta.value).then(settle).catch(function () { settle(false); }); } catch (e) { settle(false); }
      setTimeout(function () { settle(!!window.__lastCopyOk); }, 700);
    };
    row.appendChild(copyBtn);
    if (navigator.share) {
      var shBtn = document.createElement('button');
      shBtn.type = 'button';
      shBtn.textContent = T_('مشاركة', 'Share');
      shBtn.style.cssText = 'flex:1;padding:11px;border-radius:12px;border:1px solid #3a3a3e;background:transparent;color:#f2f0ec;font:800 14px inherit';
      shBtn.onclick = function () {
        navigator.share({ title: 'Pump', text: inviteText() }).catch(function () {});
      };
      row.appendChild(shBtn);
    }
    var close = document.createElement('button');
    close.type = 'button';
    close.textContent = T_('تمام', 'Done');
    close.style.cssText = 'width:100%;margin-top:8px;padding:11px;border-radius:12px;border:1px solid #3a3a3e;background:transparent;color:#f2f0ec;font:800 14px inherit';
    close.onclick = function () { try { d.parentNode.removeChild(d); } catch (e) {} };
    box.appendChild(h); box.appendChild(ta); box.appendChild(row); box.appendChild(close);
    d.appendChild(box);
    d.addEventListener('click', function (e) { if (e.target === d) { try { d.parentNode.removeChild(d); } catch (x) {} } });
    document.body.appendChild(d);
    try { ta.focus(); ta.setSelectionRange(0, 0); } catch (e) {}
  }
  window.pumpInviteModal = openModal;

  /* المدخل: أول صف في شيت «المزيد» (#bsheet) — ظاهر على طول من غير سكرول،
     والصف القديم (اللي كان بيعتمد على window.open) بيتشال. */
  function mount() {
    var sheet = document.getElementById('bsheet');
    if (!sheet) return;
    var legacy = sheet.querySelector('button[onclick*="inviteFriends"]');
    if (legacy) { try { legacy.style.display = 'none'; var pr = legacy.parentNode; if (pr && pr.children.length === 1) pr.style.display = 'none'; } catch (e) {} }
    if (sheet.querySelector('#p242row')) return;
    var card = document.createElement('button');
    card.type = 'button';
    card.id = 'p242row';
    card.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;margin:0 0 10px;padding:14px 14px;border-radius:14px;border:1px solid rgba(233,197,101,.45);background:#1b1b1e;color:#f2f0ec;font:inherit;text-align:start';
    card.innerHTML = '<span><b style="font-size:15px">' + T_('دعوة الأصدقاء', 'Invite friends') + '</b>' +
      '<span style="display:block;font-size:12px;color:#8b9791;margin-top:2px">' + T_('لينك جاهز تنسخه أو تشاركه', 'A ready link to copy or share') + '</span></span>' +
      '<span style="padding:9px 14px;border-radius:12px;background:#e9c565;color:#141414;font-weight:800;font-size:13px">' + T_('افتح', 'Open') + '</span>';
    card.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); openModal(); });
    sheet.insertBefore(card, sheet.firstChild);
  }

  function watch() {
    try {
      new MutationObserver(function () { mount(); }).observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
    setInterval(mount, 1200);
  }

  function boot() {
    mount();
    watch();
    setTimeout(mount, 1500);
    setTimeout(mount, 4000);
    setTimeout(mount, 8000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
