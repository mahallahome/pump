/* v85-fixes2.js — 1) a member with PRO can open the subscription screen (plan, expiry, days left)
   2) the first screen never covers a signed-in member who already has data
   3) the receipt image never stays in localStorage after the user leaves the step
   4) the install button always shows a visible reaction, even when the browser has no prompt */
(function () {
  function ls(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function en() { return ls('gymawi_lang') === 'en'; }
  function T(ar, e) { return en() ? e : ar; }
  function fmtDate(d) {
    try { return d.toLocaleDateString(en() ? 'en-GB' : 'ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }); }
    catch (e) { return d.toISOString().slice(0, 10); }
  }
  function proInfo() {
    var v = null;
    try { v = JSON.parse(ls('pump_pro_v') || 'null'); } catch (e) {}
    var until = v && (v.until || v.trial_until) ? new Date(v.until || v.trial_until) : null;
    if (!until || isNaN(until.getTime())) return null;
    var days = Math.ceil((until.getTime() - Date.now()) / 86400000);
    return { until: until, days: days };
  }

  /* ---- 1: subscription screen that opens for everyone ---- */
  var CSS = ''
    + '#subPanel{position:relative;z-index:5}'
    + '#subPanel .sp-card{background:var(--card,#0E1411);border:1px solid var(--line,#24302a);border-radius:18px;padding:16px;margin:0 0 12px;font-family:inherit}'
    + '#subPanel .sp-t{font-weight:800;font-size:16px;margin:0 0 6px}'
    + '#subPanel .sp-row{display:flex;justify-content:space-between;gap:10px;font-size:14px;padding:6px 0;border-bottom:1px dashed var(--line,#24302a)}'
    + '#subPanel .sp-row:last-child{border:0}'
    + '#subPanel .sp-k{opacity:.75}'
    + '#subPanel .sp-big{font-weight:800;font-size:22px;color:#E9C565;margin:2px 0 8px}'
    + 'html[data-theme="light"] #subPanel .sp-big{color:#9A7418}';
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

  function isPro() {
    try { return document.body.className.indexOf('pro-off') < 0; } catch (e) { return !!ls('gymawi_pro'); }
  }

  function panel() {
    var v9 = document.getElementById('v9');
    if (!v9) return;
    if (document.getElementById('subPanel')) return;
    var info = proInfo();
    var wrap = document.createElement('div');
    wrap.id = 'subPanel';
    var html = '<div class="sp-card"><div class="sp-t">' + T('باقتك', 'Your plan') + '</div>';
    if (info) {
      html += '<div class="sp-big">' + T('برو مفعّل', 'Pro is active') + '</div>'
        + '<div class="sp-row"><span class="sp-k">' + T('بينتهي في', 'Ends on') + '</span><b>' + fmtDate(info.until) + '</b></div>'
        + '<div class="sp-row"><span class="sp-k">' + T('فاضل', 'Left') + '</span><b>' + (info.days > 0 ? info.days + ' ' + T('يوم', 'days') : T('انتهى', 'expired')) + '</b></div>';
    } else {
      html += '<div class="sp-big">' + T('برو مفعّل', 'Pro is active') + '</div>';
    }
    html += '<div class="sp-row"><span class="sp-k">' + T('للتمديد أو تفعيل كود', 'To extend or activate a code') + '</span><b>' + T('كلّم الدعم', 'Contact support') + '</b></div>';
    html += '</div>';
    wrap.innerHTML = html;
    v9.insertBefore(wrap, v9.firstChild);
  }

  function openSub() {
    var free = !isPro();
    if (free) { try { tab(6); } catch (e) {} return; }
    /* PRO: show the subscription section itself instead of letting tab(6) land on the report */
    try {
      var secs = document.querySelectorAll('main > section');
      for (var i = 0; i < secs.length; i++) secs[i].style.display = 'none';
      var v9 = document.getElementById('v9');
      if (v9) v9.style.display = 'block';
      document.body.classList.add('pwfull');
      panel();
      window.scrollTo(0, 0);
    } catch (e) {}
  }
  window.openSub = openSub;

  function wire() {
    var a = document.getElementById('subEntry'); if (a) a.onclick = function (e) { if (e) e.preventDefault(); openSub(); };
    var b = document.getElementById('subEntrySheet'); if (b) b.onclick = function (e) { if (e) e.preventDefault(); try { bMore(1); } catch (x) {} openSub(); };
    if (isPro()) panel();
  }
  setTimeout(wire, 1600); setTimeout(wire, 3600); setTimeout(wire, 6000);
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('#subEntry,#subEntrySheet') : null;
    if (t) { e.preventDefault(); e.stopPropagation(); openSub(); }
  }, true);

  /* ---- 2: never cover a signed-in member with the first screen ---- */
  (function skipIntro() {
    var I = document.getElementById('intro');
    if (!I) return;
    var signed = !!(ls('gymawi_sb') || ls('gymawi_sess'));
    var data = !!(ls('gymawi') || ls('gymawi_prog') || ls('gymawi_log') || ls('gymawi_wl'));
    if (!signed && !data) return;
    try { if (window.introEnter) window.introEnter(); } catch (e) {}
    setTimeout(function () {
      try { if (window.introEnter) window.introEnter(); } catch (e) {}
      I.style.display = 'none';
      document.body.classList.remove('intro-lock');
    }, 300);
  })();

  /* ---- 3: the receipt image never lingers ---- */
  (function receipt() {
    var K = 'pump_proof_tmp';
    function clear() { try { if (localStorage.getItem(K)) localStorage.removeItem(K); } catch (e) {} }
    window.addEventListener('pagehide', clear);
    window.addEventListener('beforeunload', clear);
    window.addEventListener('hashchange', clear);
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') clear(); });
    /* any navigation click that is not inside the payment step clears it */
    document.addEventListener('click', function (e) {
      var el = e.target;
      if (!el || !el.closest) return;
      if (el.closest('#bnav button, #bsheet button, .in-cta, #subEntry, #subEntrySheet, [onclick*="tab("]')) clear();
    }, true);
    /* and if the payment step is no longer on screen, drop it */
    setInterval(function () {
      if (!localStorage.getItem(K)) return;
      var pw = document.querySelector('.pw');
      var vis = false;
      if (pw) { var r = pw.getBoundingClientRect(); vis = r.height > 20; }
      if (!vis) clear();
    }, 1500);
  })();

  /* ---- 4: the install button always reacts ---- */
  (function installFeedback() {
    function sheet() {
      if (document.getElementById('instFb')) return;
      var d = document.createElement('div');
      d.id = 'instFb';
      d.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(4,6,5,.72);display:flex;align-items:flex-end;justify-content:center;padding:16px 16px calc(16px + env(safe-area-inset-bottom))';
      var card = document.createElement('div');
      card.style.cssText = 'background:var(--card,#0E1411);border:1px solid var(--line,#24302a);border-radius:18px;padding:18px;max-width:420px;width:100%;color:var(--ink,#F4F2E8);font-family:inherit;box-shadow:0 18px 50px rgba(0,0,0,.5)';
      card.innerHTML = '<div style="font-weight:800;font-size:17px;margin-bottom:10px">' + T('تثبيت التطبيق', 'Install the app') + '</div>'
        + '<div style="font-size:14px;line-height:1.7;opacity:.9">'
        + '<b>' + T('أندرويد (كروم)', 'Android (Chrome)') + ':</b> ' + T('اضغط ⋮ في المتصفح ← «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».', 'Tap ⋮ in the browser menu, then "Install app" or "Add to Home screen".') + '<br><br>'
        + '<b>' + T('آيفون (سفاري)', 'iPhone (Safari)') + ':</b> ' + T('زر المشاركة ⬆ ← «إضافة إلى الشاشة الرئيسية».', 'Share button, then "Add to Home Screen".') + '<br><br>'
        + '<b>' + T('كمبيوتر', 'Desktop') + ':</b> ' + T('أيقونة التثبيت في شريط العنوان، أو من قائمة المتصفح ← «تثبيت».', 'Use the install icon in the address bar, or the browser menu then "Install".')
        + '</div>'
        + '<button type="button" style="margin-top:16px;width:100%;background:#E9C565;color:#111;border:0;border-radius:12px;padding:12px;font-weight:800;font-size:15px">' + T('تمام', 'Got it') + '</button>';
      d.appendChild(card);
      d.addEventListener('click', function (e) { if (e.target === d) d.remove(); });
      card.querySelector('button').addEventListener('click', function () { d.remove(); });
      document.body.appendChild(d);
    }
    document.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target.closest('#pumpInstallHome,#btnInstall') : null;
      if (!t) return;
      setTimeout(function () {
        if (document.getElementById('instFb')) return;
        var sheetOpen = false;
        document.querySelectorAll('div').forEach(function (d) {
          var s = getComputedStyle(d);
          if (s.position === 'fixed' && s.zIndex === '99998') sheetOpen = true;
        });
        if (!sheetOpen) sheet();
      }, 700);
    }, true);
  })();
})();
