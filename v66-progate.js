/* v66-progate.js — PRO content goes through our worker, which checks the account's own
   subscription server-side before returning any row. The app never reads pro_content directly. */
(function () {
  if (window.__pumpProGate) return; window.__pumpProGate = 1;
  var PROXY = 'https://pump-push.mohamedelmasry129129.workers.dev/v1/pro';
  var orig = window.fetch;
  if (typeof orig !== 'function') return;
  window.fetch = function (input, init) {
    try {
      var u = (typeof input === 'string') ? input : ((input && input.url) || '');
      var local = (location.hostname === 'localhost' || location.hostname === '127.0.0.1');
      if (!local && u && u.indexOf('/rest/v1/pro_content') > -1) {
        var i = u.indexOf('?');
        var qs = i > -1 ? u.slice(i) : '';
        return orig.call(this, PROXY + qs, init);
      }
    } catch (e) {}
    return orig.apply(this, arguments);
  };
})();
