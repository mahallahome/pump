/* v55-authfix.js — email links must come back to the app that sent them.
   Supabase's signup / recovery / magic-link mails return the browser to whatever
   redirect_to we pass. The old GitHub Pages address still exists in old mails and old
   bookmarks, so a request started there used to come back there, where the app is not.
   The new address is the only place the app runs, so every mail link is pinned to it. */
(function(){
  var of = window.fetch; if (!of) return;

  /* one function, so the rule can be checked on its own: old GitHub Pages origins map to
     the new origin, every other origin (production, a preview branch, localhost) keeps
     the path it is running on */
  var OLD = /^(?:www\.)?(?:mahallahome|gymawy)\.github\.io$/i;
  var NEW = 'https://pump-app.pages.dev/';
  function baseFor(hostname, origin, pathname) {
    if (OLD.test(String(hostname || ''))) return NEW;
    return String(origin || '') + String(pathname || '/').replace(/[^\/]*$/, '');
  }
  var base = baseFor(location.hostname, location.origin, location.pathname);
  try { window.__pumpAuthBase = baseFor; } catch (e) {}

  window.fetch = function(u, o){
    try {
      var s = String((u && u.url) || u);
      if (/\/auth\/v1\/(signup|recover|resend|magiclink|otp)/.test(s) && !/[?&]redirect_to=/.test(s)) {
        s += (s.indexOf('?') < 0 ? '?' : '&') + 'redirect_to=' + encodeURIComponent(base);
        if (u && u.url) { u = new Request(s, u); } else { u = s; }
      }
    } catch (e) {}
    return of.call(this, u, o);
  };
})();
