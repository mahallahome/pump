/* v308-member-code.js — كود العضو: ٨ حروف/أرقام يفتح خطة العضو وسجله على أي موبايل تاني.
   الكود هو المفتاح الوحيد: السيرفر بيرجّع نسخة البيانات لصاحب الكود بس، ومفيش أي قراءة عامة.
   البيانات بتفضل على سيرفر بمب، ومش بتتبعت لأي موديل. */
(function () {
  'use strict';
  if (window.__pump308) return; window.__pump308 = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function $(id) { return document.getElementById(id); }
  function cfg() { try { return (typeof GCFG !== 'undefined' && GCFG && GCFG.url) ? GCFG : null; } catch (e) { return null; } }
  function pickTok(s) {
    if (!s) return null;
    if (typeof s === 'string') return s;
    if (typeof s === 'object') return s.t || s.access_token || null;
    return null;
  }
  /* pwTok بيرجّع Promise في النسخة الحالية — لازم نستنى النتيجة */
  function tok() {
    try {
      var s = (typeof pwTok === 'function') ? pwTok() : null;
      if (s && typeof s.then === 'function') return s.then(pickTok).catch(function () { return null; });
      return Promise.resolve(pickTok(s));
    } catch (e) { return Promise.resolve(null); }
  }
  var KEYS = ['gymawi', 'gymawi_log', 'gymawi_prog', 'gymawi_gym', 'gymawi_ramadan', 'gymawi_shop', 'gymawi_chl',
    'gymawi_custom', 'gymawi_badges', 'gymawi_smart', 'gymawi_remind', 'gymawi_lw_rest', 'gymawi_rest', 'gymawi_w',
    'gymawi_h', 'gymawi_d', 'gymawi_water', 'cust', 'gymawi_checkin'];

  function rpc(name, body, auth) {
    var c = cfg();
    if (!c || !c.url) return Promise.resolve({ err: 'config' });
    return Promise.resolve(auth ? tok() : null).then(function (t) {
      if (auth && !t) return { err: 'nosession' };
      var h = { apikey: c.anon || '', 'Content-Type': 'application/json' };
      if (t) h.Authorization = 'Bearer ' + t;
      return fetch(c.url + '/rest/v1/rpc/' + name, { method: 'POST', headers: h, body: JSON.stringify(body || {}) })
        .then(function (r) { return r.json().then(function (j) { return { status: r.status, j: j }; }); })
        .catch(function () { return { err: 'net' }; });
    });
  }

  function card(html) {
    var d = document.createElement('div');
    d.className = 'pws';
    d.id = 'mcCard';
    d.style.cssText = 'margin-top:10px';
    d.innerHTML = html;
    return d;
  }
  function msg(el, t, ok) {
    var m = el && el.querySelector('.mcMsg');
    if (!m) return;
    m.textContent = t;
    m.style.color = ok ? '' : '#e0624a';
  }

  function signedIn() { try { return !!localStorage.getItem('gymawi_sb'); } catch (e) { return false; } }
  function mount() {
    var host = document.getElementById('v6');
    if (!host || !signedIn()) return;
    if ($('mcCard')) return;
    var c = card(
      '<div><b>' + T('كود العضو', 'Member code') + '</b>'
      + '<div class="note">' + T('افتح بيه خطتك وسجلك على أي موبايل تاني — من غير باسورد.', 'Use it to open your plan and log on any other phone — no password.') + '</div>'
      + '<div style="display:flex;gap:8px;align-items:center;margin-top:8px">'
      + '<b id="mcVal" dir="ltr" style="font:700 20px/1.2 ui-monospace,monospace;letter-spacing:2px">····</b>'
      + '<button type="button" class="btn out" id="mcCopy" style="flex:0 0 auto">' + T('انسخ الكود', 'Copy code') + '</button>'
      + '</div><div class="note mcMsg" style="min-height:18px"></div></div>'
    );
    host.insertBefore(c, host.firstChild);
    rpc('member_code_get', {}, true).then(function (r) {
      var v = $('mcVal');
      if (r && typeof r.j === 'string' && r.j) { v.textContent = r.j; v.setAttribute('data-code', r.j); }
      else if (v) v.textContent = '····';
    });
    $('mcCopy').onclick = function () {
      var v = $('mcVal'), code = v && v.getAttribute('data-code');
      if (!code) { msg(c, T('الكود لسه بيظهر، جرّب بعد لحظة.', 'The code is still loading, try in a moment.'), false); return; }
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code);
        else { var ta = document.createElement('textarea'); ta.value = code; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
        msg(c, T('اتنسخ ✓', 'Copied ✓'), true);
      } catch (e) { msg(c, code, true); }
    };
  }

  function mountClaim() {
    var host = document.getElementById('v6');
    if (!host || $('mcClaim')) return;
    var c = card(
      '<div><b>' + T('عندك كود؟', 'Have a code?') + '</b>'
      + '<div class="note">' + T('لو كنت مسجّل على موبايل تاني، اكتب كود العضو وهنرجّع خطتك وسجلك.', 'If you already use another phone, type your member code and we bring your plan and log back.') + '</div>'
      + '<div style="display:flex;gap:8px;margin-top:8px">'
      + '<input id="mcIn" dir="ltr" maxlength="8" placeholder="ABCD2345" style="flex:1;text-transform:uppercase;letter-spacing:2px">'
      + '<button type="button" class="btn" id="mcGo" style="flex:0 0 auto">' + T('استرجاع', 'Restore') + '</button>'
      + '</div><div class="note mcMsg" style="min-height:18px"></div></div>'
    );
    c.id = 'mcClaim';
    var codeCard = document.getElementById('mcCard');
    if (codeCard && codeCard.nextSibling) host.insertBefore(c, codeCard.nextSibling);
    else if (codeCard) host.appendChild(c);
    else host.insertBefore(c, host.firstChild);
    $('mcGo').onclick = function () {
      var code = ($('mcIn').value || '').trim().toUpperCase();
      if (!/^[A-HJ-NP-Z2-9]{8}$/.test(code)) { msg(c, T('الكود ٨ حروف/أرقام بالظبط.', 'The code is exactly 8 letters/numbers.'), false); return; }
      msg(c, T('بنجيب بياناتك…', 'Fetching your data…'), true);
      rpc('member_claim', { p_code: code }, false).then(function (r) {
        var j = (r && r.j) || {};
        if (j.ok && j.data) {
          try {
            KEYS.forEach(function (k) { if (j.data[k] != null) localStorage.setItem(k, typeof j.data[k] === 'string' ? j.data[k] : JSON.stringify(j.data[k])); });
          } catch (e) {}
          msg(c, T('رجعت بياناتك ✓ بنعيد تحميل الصفحة…', 'Your data is back ✓ reloading…'), true);
          setTimeout(function () { location.reload(); }, 900);
          return;
        }
        if (j.error === 'not_found') msg(c, T('مفيش عضو بالكود ده. راجع الحروف وجرّب تاني.', 'No member with that code. Check the letters and try again.'), false);
        else if (j.error === 'empty') msg(c, T('الكود صح بس مفيش نسخة محفوظة على السيرفر لسه — افتح التطبيق على الموبايل الأصلي وسجّل بياناتك مرة.', 'The code is right but there is no saved copy yet — open the app on the original phone and save once.'), false);
        else if (j.error === 'too_many') msg(c, T('محاولات كتير. استنى ساعة وجرّب تاني.', 'Too many tries. Wait an hour and try again.'), false);
        else msg(c, T('مقدرتش أسترجع دلوقتي. جرّب تاني.', 'Could not restore right now. Try again.'), false);
      });
    };
  }

  function boot() { try { mount(); mountClaim(); } catch (e) {} }
  document.addEventListener('DOMContentLoaded', boot);
  window.addEventListener('load', boot);
  setInterval(boot, 2000);
})();
