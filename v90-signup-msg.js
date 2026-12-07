/* v90-signup-msg.js — the server refuses a second free trial on the same device
   (400 device_already_used). Until now the app said nothing at all, so a new member
   saw a button that did nothing. This puts the reason on the card, in words. */
(function () {
  if (window.__pumpSignupMsg) return; window.__pumpSignupMsg = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function show() {
    var pw = document.querySelector('.pw');
    if (!pw || document.getElementById('sumMsg')) return;
    var d = document.createElement('div');
    d.id = 'sumMsg';
    d.style.cssText = 'margin:0 0 12px;padding:14px;border-radius:14px;background:rgba(224,98,74,.12);'
      + 'border:1px solid rgba(224,98,74,.45);color:var(--ink,#F4F2E8);font-size:13.5px;line-height:1.85';
    d.innerHTML = '<b>' + T('التجربة المجانية اتعملت على الجهاز ده قبل كده.',
      'The free trial was already used on this device.') + '</b><br>'
      + T('سجّل دخول بحسابك، أو اشترك من صفحة الاشتراك — التجربة مش بتتكرر على نفس الجهاز.',
        'Sign in with your account, or subscribe from the subscription page — the trial does not repeat on the same device.');
    pw.insertBefore(d, pw.firstChild);
  }
  var of = window.fetch;
  if (typeof of === 'function') {
    window.fetch = function (u, o) {
      var p = of.apply(this, arguments);
      try {
        if (String(u).indexOf('/auth/v1/signup') >= 0 && p && p.then) {
          p.then(function (r) {
            if (r && r.status === 400 && r.clone) {
              r.clone().text().then(function (x) { if (x.indexOf('device_already_used') >= 0) setTimeout(show, 120); }).catch(function () {});
            }
          }).catch(function () {});
        }
      } catch (e) {}
      return p;
    };
  }
})();
