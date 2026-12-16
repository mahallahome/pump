(function(){
  var of = window.fetch; if (!of) return;
  var base = location.origin + location.pathname.replace(/[^\/]*$/, '');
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
