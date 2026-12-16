/* v191-trial.js — one hard guarantee: tapping any "start trial" control opens the signup form.
   Replaces the fragile v185-fix logic. Source onclick is pumpTrialStart() (bundle-1.js);
   a delegated document listener also catches re-rendered buttons and the welcome strip. */
(function () {
  if (window.__pumpTrial191) return; window.__pumpTrial191 = 1;
  function shown(el) { if (!el) return false; var r = el.getBoundingClientRect(); return r.height > 30 && r.width > 30; }
  function visiblePaywall() {
    var pws = document.querySelectorAll('.paywall');
    for (var i = 0; i < pws.length; i++) if (shown(pws[i])) return pws[i];
    return null;
  }
  function signupForm() {
    var list = document.querySelectorAll('.pw .pws.v73acct');
    for (var i = 0; i < list.length; i++) if (shown(list[i])) return list[i];
    return null;
  }
  function flash(el) {
    if (!el) return;
    try {
      el.style.transition = 'box-shadow .45s ease';
      el.style.boxShadow = '0 0 0 3px rgba(233,197,101,.55)';
      setTimeout(function () { el.style.boxShadow = ''; }, 2400);
    } catch (e) {}
  }
  function focusIn(f) {
    try { f.scrollIntoView({ block: 'center' }); } catch (e) {}
    var inp = f.querySelector('input:not([type=hidden])');
    if (inp) setTimeout(function () { try { inp.focus({ preventScroll: true }); } catch (e) { try { inp.focus(); } catch (_) {} } }, 280);
    flash(f);
    return true;
  }
  function toast(msg) {
    try {
      var d = document.getElementById('w191t');
      if (!d) { d = document.createElement('div'); d.id = 'w191t';
        d.style.cssText = 'position:fixed;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 78px);z-index:9999;'
          + 'background:#1b241f;border:1px solid rgba(233,197,101,.5);color:#F3E7C6;border-radius:14px;padding:12px 14px;'
          + 'font:700 13.5px/1.6 Tajawal,system-ui;text-align:center;box-shadow:0 12px 30px rgba(0,0,0,.5)';
        document.body.appendChild(d); }
      d.textContent = msg;
      clearTimeout(d.__t); d.__t = setTimeout(function () { d.remove(); }, 4000);
    } catch (e) {}
  }
  function goPaywall() {
    try { if (typeof tab === 'function') tab(5); } catch (e) {}
    setTimeout(function () {
      var f = signupForm();
      if (f) return focusIn(f);
      var pw = visiblePaywall();
      if (pw) { try { pw.scrollIntoView({ block: 'start' }); } catch (e) {} flash(pw); return; }
      try { if (typeof tab === 'function') tab(6); } catch (e) {}
      setTimeout(function () {
        var f2 = signupForm(); if (f2) return focusIn(f2);
        var pw2 = visiblePaywall(); if (pw2) { try { pw2.scrollIntoView({ block: 'start' }); } catch (e) {} flash(pw2); return; }
        toast('افتح «المزيد» ← «الاشتراك وتفعيل الكود» وابدأ التجربة من هناك');
      }, 320);
    }, 380);
  }
  window.pumpTrialStart = function () {
    var f = signupForm();
    if (f) return focusIn(f);
    goPaywall();
  };
  document.addEventListener('click', function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('button,[onclick]') : null;
    if (!el) return;
    var txt = (el.innerText || el.textContent || '').trim();
    if (!/ابدأ التجربة|جرّب 3 أيام|جرّب مجانًا|Start (free )?trial|Try 3 days/i.test(txt)) return;
    var oc = el.getAttribute('onclick') || '';
    if (/pumpTrialStart/.test(oc)) return;            /* already handled */
    ev.preventDefault(); ev.stopPropagation();
    window.pumpTrialStart();
  }, true);
})();
