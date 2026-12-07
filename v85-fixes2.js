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
    + '#subSheet{position:fixed;inset:0;z-index:9997;background:var(--bg,#070a09);overflow-y:auto;padding:calc(env(safe-area-inset-top,0px) + 14px) 16px calc(90px + env(safe-area-inset-bottom))}'
    + '#subSheet .ss-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:2px 0 14px}'
    + '#subSheet .ss-title{font-weight:800;font-size:19px}'
    + '#subSheet .ss-x{background:transparent;border:1px solid var(--line,#24302a);color:var(--ink,#F4F2E8);border-radius:12px;width:40px;height:40px;font-size:18px;line-height:1;font-family:inherit;cursor:pointer}'
    + '#subSheet .sp-card{background:var(--card,#0E1411);border:1px solid var(--line,#24302a);border-radius:18px;padding:16px;margin:0 0 12px;font-family:inherit}'
    + '#subSheet .sp-t{font-weight:800;font-size:16px;margin:0 0 6px}'
    + '#subSheet .sp-row{display:flex;justify-content:space-between;gap:10px;font-size:14px;padding:7px 0;border-bottom:1px dashed var(--line,#24302a)}'
    + '#subSheet .sp-row:last-child{border:0}'
    + '#subSheet .sp-k{opacity:.75}'
    + '#subSheet .sp-big{font-weight:800;font-size:22px;color:#E9C565;margin:2px 0 8px}'
    + '#subSheet .sp-in{width:100%;box-sizing:border-box;margin-top:10px;padding:13px 14px;border-radius:14px;border:1px solid var(--line,#24302a);background:var(--soft,#111713);color:var(--ink,#F4F2E8);font:600 15px inherit;font-family:inherit;text-align:center}'
    + '#subSheet .sp-go{width:100%;margin-top:10px;padding:13px;border-radius:14px;border:0;background:#E9C565;color:#141005;font:800 15px inherit;font-family:inherit;cursor:pointer}'
    + '#subSheet .sp-note{font-size:12.5px;opacity:.7;margin-top:8px;line-height:1.6}'
    + 'html[data-theme="light"] #subSheet .sp-big{color:#9A7418}';
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

  function isPro() {
    try { return document.body.className.indexOf('pro-off') < 0; } catch (e) { return !!ls('gymawi_pro'); }
  }

  function closeSub() {
    var d = document.getElementById('subSheet');
    if (d) d.remove();
  }

  function openSub() {
    if (!isPro()) { try { tab(6); } catch (e) {} return; }
    if (document.getElementById('subSheet')) return;
    var info = proInfo();
    var d = document.createElement('div');
    d.id = 'subSheet';
    var html = '<div class="ss-head"><div class="ss-title">' + T('الاشتراك', 'Subscription') + '</div>'
      + '<button type="button" class="ss-x" aria-label="' + T('قفل', 'Close') + '">×</button></div>';
    html += '<div class="sp-card"><div class="sp-t">' + T('باقتك', 'Your plan') + '</div>'
      + '<div class="sp-big">' + T('برو مفعّل', 'Pro is active') + '</div>';
    if (info) {
      html += '<div class="sp-row"><span class="sp-k">' + T('بينتهي في', 'Ends on') + '</span><b>' + fmtDate(info.until) + '</b></div>'
        + '<div class="sp-row"><span class="sp-k">' + T('فاضل', 'Left') + '</span><b>' + (info.days > 0 ? info.days + ' ' + T('يوم', 'days') : T('انتهى', 'expired')) + '</b></div>';
    }
    html += '</div>';
    /* payment methods, above the transfer section */
    html += '<div class="sp-card" id="subPay"><div class="sp-t">' + T('طرق الدفع', 'Payment methods') + '</div>'
      + '<div class="sp-row"><span class="sp-k">' + T('فودافون كاش', 'Vodafone Cash') + '</span>'
      + '<b dir="ltr" id="vcNum" style="cursor:pointer;letter-spacing:.4px">01005891879</b></div>'
      + '<div class="sp-row"><span class="sp-k">' + T('إنستاباي', 'InstaPay') + '</span>'
      + '<b dir="ltr" style="cursor:pointer;letter-spacing:.4px">01005891879</b></div>'
      + '<button type="button" class="sp-go" id="vcCopy" style="background:transparent;border:1px solid var(--line,#24302a);color:var(--ink,#F4F2E8)">'
      + T('انسخ الرقم', 'Copy the number') + '</button>'
      + '<div class="sp-note" style="margin-top:12px">'
      + '<div style="margin-bottom:6px">' + T('١) حوّل المبلغ على الرقم.', '1) Transfer the amount to the number.') + '</div>'
      + '<div style="margin-bottom:6px">' + T('٢) اكتب كود المرجع في ملاحظة التحويل.', '2) Put the reference code in the transfer note.') + '</div>'
      + '<div>' + T('٣) ارفع صورة التحويل تحت.', '3) Upload the transfer screenshot below.') + '</div>'
      + '</div></div>';
    html += '<div class="sp-card"><div class="sp-t">' + T('كود التمديد', 'Extension code') + '</div>'
      + '<input class="sp-in" id="subCode" dir="ltr" placeholder="' + T('اكتب الكود هنا', 'Enter the code here') + '">'
      + '<button type="button" class="sp-go" id="subGo">' + T('فعّل الكود', 'Activate the code') + '</button>'
      + '<div class="sp-note" id="subMsg">' + T('الكود بيتمنح من الإدارة، وبيضيف المدة على اشتراكك.', 'Codes are issued by the admin and add time to your subscription.') + '</div></div>';
    d.innerHTML = html;
    document.body.appendChild(d);
    d.querySelector('.ss-x').addEventListener('click', closeSub);
    (function () {
      var num = '01005891879';
      var btn = d.querySelector('#vcCopy');
      var lbl = btn.textContent;
      function done() {
        btn.textContent = T('اتنسخ', 'Copied');
        setTimeout(function () { btn.textContent = lbl; }, 1600);
      }
      function fallback() {
        try {
          var ta = document.createElement('textarea');
          ta.value = num; ta.setAttribute('readonly', '');
          ta.style.position = 'fixed'; ta.style.opacity = '0';
          document.body.appendChild(ta); ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta); done();
        } catch (e) {}
      }
      function copy() {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(num).then(done, fallback);
            return;
          }
        } catch (e) {}
        fallback();
      }
      btn.addEventListener('click', copy);
      var nums = d.querySelectorAll('#vcNum, #subPay .sp-row b');
      for (var i = 0; i < nums.length; i++) nums[i].addEventListener('click', copy);
    })();
    d.querySelector('#subGo').addEventListener('click', function () {
      var code = (d.querySelector('#subCode').value || '').trim().toUpperCase();
      var msg = d.querySelector('#subMsg');
      if (!code) { msg.textContent = T('اكتب الكود الأول.', 'Enter the code first.'); return; }
      msg.textContent = T('بيتحقق…', 'Checking…');
      var tok = null;
      try { var ss = (typeof pwSess === 'function') ? pwSess() : null; tok = ss && (ss.t || ss.access_token || null); } catch (e) {}
      if (!tok) {
        try { var raw = JSON.parse(ls('gymawi_sb') || 'null'); tok = raw && (raw.t || raw.access_token || null); } catch (e) {}
      }
      var hdr = { 'apikey': 'sb_publishable_ZQ4w9gc5DG9a6E7Sb4rluw_T8-tRcUz', 'Content-Type': 'application/json' };
      if (tok) hdr['Authorization'] = 'Bearer ' + tok;
      fetch('https://gipkthnbydelqnfwpjao.supabase.co/rest/v1/rpc/activate_code', {
        method: 'POST',
        headers: hdr,
        body: JSON.stringify({ p_code: code })
      }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, status: r.status, j: j }; }, function () { return { ok: r.ok, status: r.status, j: null }; }); })
        .then(function (res) {
          var j = res.j || {};
          if (res.status === 404) {
            msg.textContent = T('تفعيل الكود لسه مش متاح في التطبيق. كلّم الدعم وهم هيفعّلوه لك.', 'Code activation is not available in the app yet. Contact support and they will activate it for you.');
            return;
          }
          if (j.ok) {
            var when = j.until ? fmtDate(new Date(j.until)) : '';
            msg.textContent = when
              ? T('تم التفعيل، باقتك بقت تنتهي في ' + when, 'Activated. Your plan now ends on ' + when)
              : T('تم التفعيل.', 'Activated.');
            /* the app reads its pro state from this cache; update it before anything re-renders */
            try {
              if (j.until) localStorage.setItem('pump_pro_v', JSON.stringify({ until: j.until, paid_until: j.until, source: 'code', at: Date.now() }));
              localStorage.setItem('gymawi_pro', '1');
            } catch (e) {}
            try { if (typeof proVerify === 'function') proVerify(); } catch (e) {}
            try { if (typeof proRefresh === 'function') proRefresh(); } catch (e) {}
            return;
          }
          var err = String(j.error || '');
          if (err === 'used') msg.textContent = T('الكود ده اتستخدم.', 'This code has already been used.');
          else if (err === 'expired') msg.textContent = T('انتهت صلاحيته.', 'This code has expired.');
          else if (err === 'no_session') msg.textContent = T('سجّل دخول الأول.', 'Sign in first.');
          else if (err === 'no_profile') msg.textContent = T('مفيش حساب مرتبط بالإيميل ده. كلّم الدعم.', 'No account is linked to this email. Contact support.');
          else if (err === 'pro_store_unknown') msg.textContent = T('تفعيل الكود مش متاح دلوقتي. كلّم الدعم.', 'Code activation is not available right now. Contact support.');
          else msg.textContent = T('الكود مش صح. راجع الكود وجرّب تاني.', 'The code is not correct. Check it and try again.');
        })
        .catch(function () { msg.textContent = T('مفيش نت. جرّب تاني.', 'No connection. Try again.'); });
    });
  }
  window.openSub = openSub;

  function wire() {
    var a = document.getElementById('subEntry'); if (a) a.onclick = function (e) { if (e) e.preventDefault(); openSub(); };
    var b = document.getElementById('subEntrySheet'); if (b) b.onclick = function (e) { if (e) e.preventDefault(); try { bMore(1); } catch (x) {} openSub(); };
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
