/* v81-trial.js — one free trial per device.
   The phone keeps a random id (localStorage "gymawi_did"). The first account that uses the
   device claims it; a new account on a device that already had a trial is refused here, and the
   claim is recorded on the server (trial_claim / trial_check in
   supabase/migrations/20261207_trial_devices.sql). */
(function () {
  if (window.__pumpTrial) return; window.__pumpTrial = 1;
  var DK = 'gymawi_did';
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function device() {
    var d = null;
    try { d = localStorage.getItem(DK); } catch (e) {}
    if (d && d.length >= 16) return d;
    var a = new Uint8Array(16); crypto.getRandomValues(a);
    d = Array.prototype.map.call(a, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
    try { localStorage.setItem(DK, d); } catch (e) {}
    return d;
  }
  function rpc(fn, body, tok) {
    return fetch(GCFG.url + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: { apikey: GCFG.anon, Authorization: 'Bearer ' + (tok || GCFG.anon), 'Content-Type': 'application/json' },
      body: JSON.stringify(body || {})
    }).then(function (r) { return r.json(); });
  }

  var taken = null;   /* null = unknown, true = this device already had a trial */

  function note(text) {
    var el = document.getElementById('trNote');
    if (!el) {
      el = document.createElement('div');
      el.id = 'trNote';
      el.style.cssText = 'margin-top:10px;font-size:13px;line-height:1.7;color:#e0624a';
      var acct = document.querySelector('.v73acct');
      if (acct) acct.appendChild(el);
    }
    if (el) el.textContent = text;
  }

  /* check the device once, then claim it for whoever is signed in */
  function check() {
    rpc('trial_check', { p_device: device() }).then(function (j) {
      if (j && j.ok) taken = !!j.taken;
    }).catch(function () {});
  }
  function claim() {
    var tok = null;
    try { tok = (pwSess() || {}).t || null; } catch (e) {}
    if (!tok) return;
    rpc('trial_claim', { p_device: device() }, tok).then(function (j) {
      if (j && j.taken && !j.mine) {
        taken = true;
        note(T('الجهاز ده استخدم التجربة المجانية قبل كده. سجّل دخول بحسابك القديم، أو اشترك من شاشة الاشتراك.',
               'This device already used the free trial. Sign in with your old account, or subscribe.'));
      }
    }).catch(function () {});
  }

  /* a new account on a used device is refused before it reaches Supabase */
  var of = window.fetch;
  if (of) {
    window.fetch = function (u, o) {
      try {
        var s = String((u && u.url) || u);
        var signup = s.indexOf('/auth/v1/signup') > -1 && o && String(o.method || '').toUpperCase() === 'POST';
        if (signup && taken === true) {
          note(T('الجهاز ده استخدم التجربة المجانية قبل كده. سجّل دخول بحسابك القديم، أو اشترك من شاشة الاشتراك.',
                 'This device already used the free trial. Sign in with your old account, or subscribe.'));
          try { if (typeof window.__signupMsgShow === 'function') setTimeout(window.__signupMsgShow, 60); } catch (e) {}
            return Promise.resolve(new Response(JSON.stringify({ msg: 'device_already_used', error_description: 'device_already_used' }), {
            status: 400, headers: { 'Content-Type': 'application/json' }
          }));
        }
        var p = of.apply(this, arguments);
        if (signup && p && p.then) p.then(function (r) { if (r && r.ok) setTimeout(claim, 1200); }).catch(function () {});
        return p;
      } catch (e) { return of.apply(this, arguments); }
    };
  }

  check();
  setTimeout(check, 3000);
  setTimeout(claim, 5000);
})();
