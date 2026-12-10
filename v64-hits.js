/* Pump: keep the owner's own visits out of the visitor counter, on every origin.
   The counter is fed by log_event (v74-track.js sends one per screen view) and the old
   admin number came from log_hit, so both are watched. Three ways a device gets marked:
   a ?owner=1 link, the admin page having been used here, or the account signing in and
   is_admin confirming it. Until that confirmation lands, a browser that is already
   signed in sends nothing, so the owner's very first visit after a fresh install is not
   counted either. */
(function () {
  if (window.__pumpHits) return; window.__pumpHits = 1;
  var OWN = 'pump_owner', NOC = 'gymawi_noc';
  var COUNTERS = ['/rpc/log_hit', '/rpc/log_event'];
  function lg(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function st(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} }
  function owner() { return lg(OWN) === '1'; }

  /* ?owner=1 marks this device as the owner's, ?owner=0 takes the mark off. A phone that
     never signs in still has a way to stay out of the numbers. The parameter is removed
     from the address bar so it is not shared on with the link. */
  try {
    var m = /[?&]owner=([01])(?:&|$)/.exec(location.search || '');
    if (m) {
      if (m[1] === '1') { st(OWN, '1'); st(NOC, '1'); } else { st(OWN, null); st(NOC, null); }
      var q = (location.search || '').replace(/[?&]owner=[01](?=&|$)/, '').replace(/^&/, '?');
      try { history.replaceState(null, '', location.pathname + (q === '?' ? '' : q) + (location.hash || '')); } catch (e) {}
    }
  } catch (e) {}

  function counter(u) {
    var s = String(u || '');
    for (var i = 0; i < COUNTERS.length; i++) if (s.indexOf(COUNTERS[i]) > -1) return true;
    return false;
  }

  /* 1) Never send a counter hit from this browser once it is known to be the owner's,
        even if the old local flag (gymawi_noc) was cleared. A signed-in browser we have
        not classified yet is held back too, instead of counting and asking later. */
  var of = window.fetch, pending = false;
  if (of) window.fetch = function (u, o) {
    try {
      if (counter(typeof u === 'string' ? u : (u && u.url)) && (owner() || pending)) {
        return Promise.resolve(new Response(null, { status: 204 }));
      }
    } catch (e) {}
    return of.apply(window, arguments);
  };

  function base() { try { return GCFG.url; } catch (e) { return 'https://gipkthnbydelqnfwpjao.supabase.co'; } }
  function hdr(tok) {
    try { if (typeof pwHeaders === 'function') return pwHeaders(tok); } catch (e) {}
    var h = { apikey: (window.GCFG && GCFG.anon) || '', 'Content-Type': 'application/json' };
    if (tok) h.Authorization = 'Bearer ' + tok;
    return h;
  }
  function isAdmin(tok) {
    if (!of) return Promise.resolve(null);
    return of.call(window, base() + '/rest/v1/rpc/is_admin', { method: 'POST', headers: hdr(tok), body: '{}' })
      .then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
  }
  function appTok() {
    return new Promise(function (res) {
      var s = null; try { s = pwSess(); } catch (e) {}
      if (!s) return res(null);
      try { Promise.resolve(pwTok()).then(function (t) { res(t || null); }).catch(function () { res(null); }); }
      catch (e) { res(null); }
    });
  }
  /* a token left on this origin by the admin page */
  function pageTok() {
    try { var s = JSON.parse(lg('gymawi_admin') || 'null'); return (s && s.t) || null; } catch (e) { return null; }
  }

  var busy = false;
  function mark() { st(OWN, '1'); st(NOC, '1'); }
  function check() {
    if (busy) return; busy = true;
    appTok().then(function (t) {
      var tok = t || pageTok();
      if (!tok) { busy = false; pending = false; return; }
      return isAdmin(tok).then(function (yes) {
        if (yes === true) mark();
        else if (t) st(OWN, null);   /* a real app session that is not the owner */
        busy = false; pending = false;
      });
    }).catch(function () { busy = false; pending = false; });
  }

  /* 2) The moment the owner signs in here, the flag is written on this origin. */
  var last = null;
  function watch() {
    var s = null; try { s = pwSess(); } catch (e) {}
    var k = s ? String(s.em || 'y') : '';
    if (k !== last) { last = k; if (k) setTimeout(check, 500); }
  }
  function boot() {
    var s = null; try { s = pwSess(); } catch (e) {}
    if (s && !owner()) pending = true;   /* signed in, not classified yet: hold the counters */
    check();
    watch();
    var n = 0, iv = setInterval(function () { watch(); if (++n > 480) clearInterval(iv); }, 2500);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) watch(); });
  }
  /* a token left by the admin page means the owner is on this device: stop counting
     straight away, before the counter's own request, then confirm it with the server */
  try { if (pageTok()) mark(); } catch (e) {}

  /* the switch the owner can use without signing in, e.g. from a console or a link */
  window.pumpOwnerDevice = function (on) { if (on) { mark(); } else { st(OWN, null); st(NOC, null); } return owner(); };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
