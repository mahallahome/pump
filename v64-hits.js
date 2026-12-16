/* Pump: keep the owner's own visits out of the visitor counter, on every origin.
   Runs before the app scripts, so the counter's own request can be stopped in time. */
(function () {
  if (window.__pumpHits) return; window.__pumpHits = 1;
  var OWN = 'pump_owner', NOC = 'gymawi_noc';
  function lg(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function st(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} }
  function owner() { return lg(OWN) === '1'; }

  /* 1) Never send a counter hit from this browser once it is known to be the owner's,
        even if the old local flag (gymawi_noc) was cleared. */
  var of = window.fetch;
  if (of) window.fetch = function (u, o) {
    var a = arguments;
    try {
      var url = typeof u === 'string' ? u : (u && u.url) || '';
      if (url.indexOf('/rpc/log_hit') > -1) {
        if (owner()) return Promise.resolve(new Response(null, { status: 204 }));
        /* v290: على أوريجن جديد أول زيارة كانت بتتعد قبل ما فحص الأدمن يخلص.
           بنمسك الزيارة لحد ما نعرف مين ده، وبعدها نقرر نعدّها ولا لأ. */
        return decide().then(function (who) {
          if (who === 'owner') return new Response(null, { status: 204 });
          return of.apply(window, a);
        });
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

  /* v290: قرار واحد لكل تحميل — الأدمن ولا زائر عادي، والزيارة بتستناه */
  var decideP = null;
  function decide() {
    if (decideP) return decideP;
    decideP = appTok().then(function (t) {
      var tok = t || pageTok();
      if (!tok) return 'guest';
      return isAdmin(tok).then(function (yes) {
        if (yes === true) { mark(); return 'owner'; }
        if (t) st(OWN, null);
        return 'guest';
      });
    }).catch(function () { return 'guest'; });
    return decideP;
  }

  var busy = false;
  function mark() { st(OWN, '1'); st(NOC, '1'); }
  function check() {
    if (busy) return; busy = true;
    appTok().then(function (t) {
      var tok = t || pageTok();
      if (!tok) { busy = false; return; }
      return isAdmin(tok).then(function (yes) {
        if (yes === true) mark();
        else if (t) st(OWN, null);   /* a real app session that is not the owner */
        busy = false;
      });
    }).catch(function () { busy = false; });
  }

  /* 2) The moment the owner signs in here, the flag is written on this origin. */
  var last = null;
  function watch() {
    var s = null; try { s = pwSess(); } catch (e) {}
    var k = s ? String(s.em || 'y') : '';
    if (k !== last) { last = k; if (k) setTimeout(check, 500); }
  }
  function boot() {
    check();
    watch();
    var n = 0, iv = setInterval(function () { watch(); if (++n > 480) clearInterval(iv); }, 2500);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) watch(); });
  }
  /* a token left by the admin page means the owner is on this device: stop counting
     straight away, before the counter's own request, then confirm it with the server */
  try { if (pageTok()) mark(); } catch (e) {}

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
