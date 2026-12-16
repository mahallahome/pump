/* v233-invite-fallback.js — «دعوة الأصدقاء» لازم تدّي نتيجة دايمًا.
   inviteFriends() بتعمل window.open على لينك واتساب. لو المتصفح منع النافذة (popup blocker)
   أو المستخدم داس من شيت المزيد، الكليك كان بيقفل الشيت وبس. هنا: لو window.open رجّع null
   أو رمى، بناخد نص الدعوة من اللينك، ننسخه، ونقول للمستخدم إنه اتنسخ. */
(function () {
  'use strict';
  if (window.__pumpInviteFallback233) return;
  window.__pumpInviteFallback233 = 1;

  function isEN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T_(ar, en) { return isEN() ? en : ar; }

  var tEl = null, tTimer = 0;
  function toast(msg) {
    try {
      if (!tEl) {
        tEl = document.createElement('div');
        tEl.id = 'p233toast';
        tEl.style.cssText = 'position:fixed;left:50%;bottom:calc(96px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);' +
          'z-index:10002;max-width:88vw;padding:12px 16px;border-radius:14px;background:#1b1b1e;color:#f2f0ec;' +
          'border:1px solid rgba(233,197,101,.45);font:600 14px/1.5 system-ui,-apple-system,Segoe UI,sans-serif;' +
          'text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.45)';
        document.body.appendChild(tEl);
      }
      tEl.textContent = msg;
      tEl.style.display = 'block';
      clearTimeout(tTimer);
      tTimer = setTimeout(function () { if (tEl) tEl.style.display = 'none'; }, 3200);
    } catch (e) {}
  }

  function shareText(url) {
    var s = String(url || '');
    var m = s.match(/[?&]text=([^&]*)/);
    if (!m) return '';
    try { return decodeURIComponent(m[1].replace(/\+/g, ' ')); } catch (e) { return ''; }
  }

  function copy(txt) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(txt).then(function () { return true; }).catch(function () { return legacy(txt); });
      }
    } catch (e) {}
    return Promise.resolve(legacy(txt));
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


  /* لو النسخ فشل (متصفح قديم أو من غير صلاحية): نعرض نص الدعوة في بوكس المستخدم يقدر يحدده */
  function panel(txt) {
    try {
      var old = document.getElementById('p233panel');
      if (old) old.parentNode.removeChild(old);
      var d = document.createElement('div');
      d.id = 'p233panel';
      d.style.cssText = 'position:fixed;inset:0;z-index:10003;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:18px';
      var box = document.createElement('div');
      box.style.cssText = 'background:#1b1b1e;border:1px solid rgba(233,197,101,.45);border-radius:16px;padding:16px;max-width:92vw;color:#f2f0ec;font:500 14px/1.7 system-ui,-apple-system,Segoe UI,sans-serif';
      var h = document.createElement('div');
      h.style.cssText = 'font-weight:700;margin-bottom:8px';
      h.textContent = T_('المتصفح منع النسخ — حدد النص ده وانسخه', 'The browser blocked copying — select this text and copy it');
      var ta = document.createElement('textarea');
      ta.value = txt;
      ta.readOnly = true;
      ta.style.cssText = 'width:100%;min-height:120px;background:#111;color:#f2f0ec;border:1px solid #333;border-radius:10px;padding:10px;font:500 13px/1.6 system-ui;direction:rtl';
      var close = document.createElement('button');
      close.textContent = T_('تمام', 'Done');
      close.style.cssText = 'margin-top:10px;width:100%;padding:10px;border-radius:12px;border:0;background:#e9c565;color:#141414;font-weight:800';
      close.onclick = function () { try { d.parentNode.removeChild(d); } catch (e) {} };
      box.appendChild(h); box.appendChild(ta); box.appendChild(close); d.appendChild(box);
      document.body.appendChild(d);
      ta.focus(); ta.select();
    } catch (e) {}
  }

  var origOpen = window.open;
  if (typeof origOpen === 'function') {
    window.open = function (url) {
      var txt = shareText(url);
      var copied = null;
      if (txt) {
        /* ننسخ داخل نفس الليك (gesture) قبل أي حاجة، عشان لو النافذة اتقفلت يبقى اللينك معاه */
        try { copied = copy(txt); } catch (e) { copied = null; }
      }
      var w = null;
      try { w = origOpen.apply(window, arguments); } catch (e) { w = null; }
      if (txt) {
        setTimeout(function () {
          var opened = false;
          try { opened = !!(w && !w.closed && typeof w.focus === 'function'); } catch (e) { opened = false; }
          if (opened) return;
          Promise.resolve(copied).then(function (ok) {
            if (ok === true) toast(T_('اللينك اتنسخ — ابعته لأصحابك', 'Link copied — send it to your friends'));
            else panel(txt);
          }).catch(function () { panel(txt); });
        }, 700);
      }
      return w;
    };
  }

  /* الكليك من شيت «المزيد» بيتبلع قبل ما يوصل للزرار (الشيت بيقفل في مرحلة الالتقاط).
     فبنسجّل في أسرع مرحلة (document + capture) وننفّذ الدعوة بنفسنا وبعدين نقفل الشيت. */
  var lastTap = 0;
  window.addEventListener('click', function (ev) {
    var n = ev.target, depth = 0;
    while (n && n !== document.body && depth++ < 8) {
      var t = (n.textContent || '').replace(/\s+/g, ' ').trim();
      if (t && t.length < 40 && /^(دعوة الأصدقاء|Invite friends)/i.test(t)) {
        if (Date.now() - lastTap < 700) return;
        lastTap = Date.now();
        ev.preventDefault();
        try { ev.stopImmediatePropagation(); } catch (e) {}
        try { if (typeof window.inviteFriends === 'function') window.inviteFriends(); } catch (e) {}
        setTimeout(function () { try { if (typeof window.bMore === 'function') window.bMore(1); } catch (e) {} }, 60);
        return;
      }
      n = n.parentNode;
    }
  }, true);
})();
