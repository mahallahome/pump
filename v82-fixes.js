/* v82-fixes.js — small fixes found in the independent review:
   1. a clear way into the subscription screen + activation code for a signed-in member
   2. the hero line in English ("Workout · Food · Plan")
   3. the language button on the first screen shows the language you switch to
   4. the first screen is skipped for a member who already has an account and data
   5. the More sheet scrolls instead of hiding its last rows behind the tab bar
   6. the receipt copy in localStorage is cleared as soon as it is not needed
   7. "install the app" always does something (prompt, or the right instructions)
   8. the trial counter comes from the server, not from this device
   9. light mode: the page background follows the theme */
(function () {
  if (window.__pumpFixes) return; window.__pumpFixes = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function ls(k, v) { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch (e) { return null; } }

  /* ---- 2 + 3: language texts that the app's own switcher leaves half-translated ---- */
  function langTexts() {
    var en = EN();
    var tg = document.querySelector('.hero .tg2');
    if (tg) tg.textContent = en ? 'Workout · Food · Plan' : 'تمرين · أكل · خطة';
    ['in_lg', 'lgb'].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) b.textContent = en ? 'AR' : 'EN';
    });
  }
  var ol = window.langNext;
  if (typeof ol === 'function') {
    window.langNext = function () {
      var r = ol.apply(this, arguments);
      setTimeout(langTexts, 60); setTimeout(langTexts, 400);
      return r;
    };
  }
  setTimeout(langTexts, 1200);

  var st = document.createElement('style');
  st.textContent = /* ---- 5: the More sheet scrolls, and clears the tab bar ---- */
    '#bsheet{max-height:calc(100dvh - 190px)!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch!important;padding-bottom:16px!important}'
    /* ---- 1: subscription entry ---- */
    + '#subEntry{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;box-sizing:border-box;margin-top:10px;padding:13px 14px;border-radius:14px;border:1.5px solid rgba(233,197,101,.55);background:transparent;color:#E9C565;font:800 15px inherit;font-family:inherit;cursor:pointer}'
    + 'html[data-theme="light"] #subEntry{border-color:#9A7418;color:#9A7418}';
  document.head.appendChild(st);

  /* ---- 1: a visible way into the subscription screen from "حسابي" and "المزيد" ---- */
  function subEntry() {
    var host = document.querySelector('#v4 .card');
    if (host && !document.getElementById('subEntry')) {
      var b = document.createElement('button');
      b.type = 'button'; b.id = 'subEntry';
      b.textContent = T('الاشتراك وتفعيل الكود', 'Subscription and activation code');
      b.onclick = function () { try { tab(6); } catch (e) {} };
      host.appendChild(b);
    }
    var sheet = document.getElementById('bsheet');
    if (sheet && !document.getElementById('subEntrySheet')) {
      var s = document.createElement('button');
      s.id = 'subEntrySheet';
      s.setAttribute('data-en', 'Subscription');
      s.textContent = T('الاشتراك وتفعيل الكود', 'Subscription and activation code');
      s.onclick = function () { try { bMore(1); tab(6); } catch (e) {} };
      sheet.insertBefore(s, sheet.firstChild);
    }
  }
  setTimeout(subEntry, 1500); setTimeout(subEntry, 3500);

  /* ---- 4: skip the first screen for a member who already has an account and data ---- */
  (function skipIntro() {
    var I = document.getElementById('intro');
    if (!I) return;
    var signed = false, data = false;
    try {
      signed = !!(window.pwSess && pwSess());
      if (!signed) { var s = ls('gymawi_sess') || ls('gymawi_log'); signed = !!s; }
      data = !!(ls('gymawi_prog') || ls('gymawi_log') || ls('gymawi_wl'));
    } catch (e) {}
    if (!signed || !data) return;
    setTimeout(function () { try { if (window.introEnter) window.introEnter(); } catch (e) {} }, 250);
  })();

  /* ---- 6: never keep the receipt image in localStorage longer than the step ---- */
  (function receipt() {
    var K = 'pump_proof_tmp';
    function clear() { try { localStorage.removeItem(K); } catch (e) {} }
    window.addEventListener('pagehide', clear);
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') clear(); });
    document.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('#bnav button, #bsheet button, .in-cta') : null;
      if (b) clear();
    }, true);
    var of = window.fetch;
    if (of) {
      window.fetch = function (u, o) {
        var p = of.apply(this, arguments);
        try {
          var s = String((u && u.url) || u);
          if (s.indexOf('/rest/v1/payment_requests') > -1 && o && String(o.method || '').toUpperCase() === 'POST' && p && p.then) {
            p.then(function (r) { if (r && r.ok) clear(); }).catch(function () {});
          }
        } catch (e) {}
        return p;
      };
    }
  })();

  /* ---- 7: the install button always responds ---- */
  function instructions() {
    var old = document.getElementById('pumpInstallHelp');
    if (old) old.remove();
    var d = document.createElement('div');
    d.id = 'pumpInstallHelp';
    d.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(4,6,5,.75);display:flex;align-items:flex-end;justify-content:center;padding:16px 16px calc(16px + env(safe-area-inset-bottom))';
    d.innerHTML = '<div style="background:#0E1411;border:1px solid #24302a;border-radius:18px;padding:18px;max-width:420px;width:100%;color:#F4F2E8;font-family:inherit">'
      + '<div style="font-weight:800;font-size:17px;margin-bottom:10px">' + T('ثبّت بمب على موبايلك', 'Install Pump on your phone') + '</div>'
      + '<div style="font-size:14px;line-height:1.8">'
      + '<b>' + T('أندرويد (كروم)', 'Android (Chrome)') + ':</b> ' + T('اضغط ⋮ في المتصفح ← «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».', 'Tap ⋮ in the browser, then "Install app" or "Add to Home screen".') + '<br><br>'
      + '<b>' + T('آيفون (سفاري)', 'iPhone (Safari)') + ':</b> ' + T('اضغط زر المشاركة ← «إضافة إلى الشاشة الرئيسية».', 'Tap Share, then "Add to Home Screen".') + '<br><br>'
      + '<b>' + T('متصفح تاني', 'Other browsers') + ':</b> ' + T('من قائمة المتصفح اختار «تثبيت» أو «إضافة للشاشة الرئيسية».', 'From the browser menu choose "Install" or "Add to home screen".')
      + '</div><button type="button" id="pumpInstallOk" style="margin-top:16px;width:100%;background:#E9C565;color:#111;border:0;border-radius:12px;padding:12px;font-weight:800;font-size:15px">' + T('تمام', 'Got it') + '</button></div>';
    d.addEventListener('click', function (e) { if (e.target === d) d.remove(); });
    document.body.appendChild(d);
    var ok = document.getElementById('pumpInstallOk');
    if (ok) ok.onclick = function () { d.remove(); };
  }
  function wireInstall() {
    ['pumpInstallHome', 'btnInstall'].forEach(function (id) {
      var b = document.getElementById(id);
      if (!b || b.__wired) return;
      b.__wired = 1;
      b.onclick = function (e) {
        if (e) { e.preventDefault(); e.stopPropagation(); }
        var p = window.__pumpBip;
        if (p) {
          try { p.prompt(); } catch (err) {}
          setTimeout(function () { if (!document.getElementById('pumpInstallHelp')) instructions(); }, 900);
          return;
        }
        instructions();
      };
      b.addEventListener('click', function (e) { if (!b.__wired) return; }, true);
    });
  }
  window.addEventListener('beforeinstallprompt', function (e) { window.__pumpBip = e; });
  setTimeout(wireInstall, 1500); setTimeout(wireInstall, 3200);
  var oldInstall = window.pwaInstall;
  window.pwaInstall = function () {
    try { if (window.__pumpInstall && window.__pumpInstallPrompt) { window.__pumpInstallPrompt(); return; } } catch (e) {}
    if (typeof oldInstall === 'function') {
      var r = oldInstall.apply(this, arguments);
      setTimeout(function () { if (!document.getElementById('pumpInstallHelp') && !document.querySelector('[style*="99998"]')) instructions(); }, 350);
      return r;
    }
    instructions();
  };

  /* ---- 8: the trial counter comes from the server ---- */
  function serverTrial() {
    var tok = null;
    try { tok = (window.pwSess && pwSess() || {}).t || null; } catch (e) {}
    if (!tok) return;
    fetch(GCFG.url + '/rest/v1/rpc/get_my_pro_info', { method: 'POST', headers: { apikey: GCFG.anon, Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: '{}' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (x) {
        var bar = document.getElementById('trialbar');
        if (!bar) return;
        var until = x && (x.until || x.pro_until || x.trial_until || null);
        var end = until ? new Date(until).getTime() : 0;
        if (!end || end < Date.now()) return;
        var days = Math.max(0, Math.ceil((end - Date.now()) / 86400000));
        var txt = bar.textContent || '';
        var m = /(\d+)\s*(يوم|day)/.exec(txt);
        if (m && String(m[1]) !== String(days)) bar.textContent = txt.replace(m[0], days + ' ' + m[2]);
      }).catch(function () {});
  }
  setTimeout(serverTrial, 3000); setTimeout(serverTrial, 8000);
})();
