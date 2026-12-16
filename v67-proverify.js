/* v67-proverify.js — PRO is decided by the server, not by a flag in the browser.
   The app used to open paid screens when localStorage held gymawi_pro = '1', which anyone
   could set from the console. Now that read only answers '1' when the server confirmed a
   live subscription for this account (get_my_pro_info); the local copy keeps working offline
   until the date the server gave us. The authoritative gate for the paid content itself is
   the worker route /v1/pro, not this file. */
(function () {
  if (window.__proVerify) return; window.__proVerify = 1;
  var KEY_NAME = 'gymawi_pro', VERIFIED = 'pump_pro_v';
  var SUPA = 'https://gipkthnbydelqnfwpjao.supabase.co';
  var APIKEY = 'sb_publishable_ZQ4w9gc5DG9a6E7Sb4rluw_T8-tRcUz';
  var origGet = Storage.prototype.getItem, origSet = Storage.prototype.setItem;

  function verifiedUntil() {
    try {
      var raw = origGet.call(localStorage, VERIFIED);
      if (!raw) return 0;
      var o = JSON.parse(raw);
      var t = o && o.until ? Date.parse(o.until) : 0;
      return isNaN(t) ? 0 : t;
    } catch (e) { return 0; }
  }

  Storage.prototype.getItem = function (k) {
    if (k === KEY_NAME) {
      return verifiedUntil() > Date.now() ? '1' : null;
    }
    return origGet.apply(this, arguments);
  };
  Storage.prototype.setItem = function (k, v) {
    var r = origSet.apply(this, arguments);
    if (k === KEY_NAME) setTimeout(verify, 50);
    return r;
  };

  function token() {
    try { if (typeof pwTok === 'function') return pwTok(); } catch (e) {}
    return Promise.resolve(null);
  }

  function verify() {
    return token().then(function (t) {
      /* no session on this device means no PRO: drop the cached answer so a stale or
         hand-edited pump_pro_v can never show an active plan to a signed-out browser */
      if (!t) {
        /* a token can be missing for a moment while it refreshes: only a browser with no
           session at all loses PRO */
        var hasSess = false;
        try { hasSess = !!(typeof pwSess === 'function' && pwSess()); } catch (e) {}
        if (hasSess) return null;
        try { origSet.call(localStorage, VERIFIED, JSON.stringify({ until: null, at: Date.now() })); } catch (e) {}
        window.__proUntil = null;
        if (window.PRO !== false) {
          window.PRO = false;
          try { if (typeof applyPro === 'function') applyPro(); } catch (e) {}
        }
        return null;
      }
      return fetch(SUPA + '/rest/v1/rpc/get_my_pro_info', {
        method: 'POST',
        headers: { apikey: APIKEY, authorization: 'Bearer ' + t, 'content-type': 'application/json' },
        body: '{}'
      }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
        var until = (d && (d.paid_until || d.until)) || null;
        origSet.call(localStorage, VERIFIED, JSON.stringify({ until: until, at: Date.now() }));
        window.__proUntil = until;
        try { if (typeof applyPro === 'function') applyPro(); } catch (e) {}
        return until;
      });
    }).catch(function () { return null; });
  }

  window.__proVerifyNow = verify;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(verify, 800); });
  else setTimeout(verify, 800);
  setInterval(verify, 10 * 60 * 1000);
})();
