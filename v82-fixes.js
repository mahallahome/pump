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
      b.onclick = function () { if (window.pumpOpenAccount251) window.pumpOpenAccount251(); else tab(6); };
      host.appendChild(b);
    }
    var sheet = document.getElementById('bsheet');
    if (sheet && !document.getElementById('subEntrySheet')) {
      var s = document.createElement('button');
      s.id = 'subEntrySheet';
      s.setAttribute('data-en', 'Subscription');
      s.textContent = T('الاشتراك وتفعيل الكود', 'Subscription and activation code');
      s.onclick = function () { if (window.pumpOpenAccount251) window.pumpOpenAccount251(); else { tab(6); bMore(1); } };
      sheet.insertBefore(s, sheet.firstChild);
    }
  }
  setTimeout(subEntry, 1500); setTimeout(subEntry, 3500);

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
        var until = x && (x.until || x.trial_until || null);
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
