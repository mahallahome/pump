/* v90-signup-msg.js — the server refuses a second free trial on the same device
   (400 device_already_used). The core then showed "this email is already registered"
   and, after the member pressed sign in, "wrong email or password": a dead end built on
   a false message. This replaces it with the real reason and two ways out. */
(function () {
  if (window.__pumpSignupMsg) return; window.__pumpSignupMsg = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function killWrongText() {
    /* the core writes its own line ("الإيميل ده مسجل..."); hide it while our card is up */
    [].forEach.call(document.querySelectorAll('.pw .m, .pw p, .pw .note, .pw div'), function (el) {
      var t = (el.textContent || '').trim();
      if (t && t.length < 120 && /مسجل|already registered|غلط|wrong/i.test(t) && el.children.length === 0) el.style.display = 'none';
    });
  }
  function card() {
    /* the paywall card when it is on screen, otherwise a fixed banner: the core closes
       the card on this error, so the card alone would show the member nothing */
    var pw = document.querySelector('.pw');
    if (pw && pw.offsetParent) return pw;
    var f = document.getElementById('sumFloat');
    if (f) return f;
    f = document.createElement('div');
    f.id = 'sumFloat';
    f.style.cssText = 'position:fixed;left:12px;right:12px;top:12px;z-index:9999;max-width:520px;margin:0 auto';
    document.body.appendChild(f);
    return f;
  }
  window.__signupMsgShow = show;
  function show() {
    if (document.getElementById('sumMsg')) return;
    var host = card();
    if (!host) return;
    var d = document.createElement('div');
    d.id = 'sumMsg';
    d.style.cssText = 'margin:0 0 12px;padding:14px;border-radius:14px;background:#2a1512;'
      + 'border:1px solid rgba(224,98,74,.55);color:var(--ink,#F4F2E8);font-size:13.5px;line-height:1.85;'
      + 'box-shadow:0 12px 30px rgba(0,0,0,.45)';
    d.innerHTML = '<b>' + T('التجربة المجانية اتعملت على الجهاز ده قبل كده.',
      'The free trial was already used on this device.') + '</b><br>'
      + T('سجّل دخول بحسابك، أو اشترك من صفحة الاشتراك.',
        'Sign in with your account, or subscribe from the subscription page.')
      + '<div style="display:flex;gap:8px;margin-top:10px">'
      + '<button type="button" id="sumIn" style="flex:1;padding:11px;border-radius:11px;border:0;font:inherit;font-weight:800;font-size:14px;background:linear-gradient(180deg,#ffeeb0,#ecc96b 44%,#c99f45);color:#150f05;cursor:pointer">' + T('دخول', 'Sign in') + '</button>'
      + '<button type="button" id="sumSub" style="flex:1;padding:11px;border-radius:11px;border:1px solid rgba(255,255,255,.2);background:transparent;color:inherit;font:inherit;font-weight:700;font-size:14px;cursor:pointer">' + T('اشتراك', 'Subscribe') + '</button>'
      + '<button type="button" id="sumX" aria-label="close" style="width:42px;padding:11px;border-radius:11px;border:1px solid rgba(255,255,255,.2);background:transparent;color:inherit;font:inherit;font-weight:700;font-size:14px;cursor:pointer">×</button>'
      + '</div>';
    host.insertBefore(d, host.firstChild);
    var a = document.getElementById('sumIn'), b = document.getElementById('sumSub'), x = document.getElementById('sumX');
    if (x) x.onclick = function () { var f2 = document.getElementById('sumFloat'); if (f2) f2.remove(); else d.remove(); };
    if (a) a.onclick = function () {
      if (window.applyPro) { try { window.applyPro(); } catch (e) {} }
      setTimeout(function () {
        var pw2 = document.querySelector('.pw input[type=password]');
        if (pw2) { pw2.scrollIntoView({ block: 'center', behavior: 'smooth' }); pw2.focus(); }
      }, 400);
    };
    if (b) b.onclick = function () {
      if (window.applyPro) { try { window.applyPro(); } catch (e) {} }
    };
    killWrongText();
    setTimeout(killWrongText, 400);
    setTimeout(killWrongText, 1200);
  }
  var of = window.fetch;
  if (typeof of === 'function') {
    window.fetch = function (u, o) {
      var p = of.apply(this, arguments);
      try {
        if (String(u).indexOf('/auth/v1/signup') >= 0 && p && p.then) {
          p.then(function (r) {
            if (r && r.status === 400 && r.clone) {
              r.clone().text().then(function (x) { if (x.indexOf('device_already_used') >= 0) setTimeout(show, 100); }).catch(function () {});
            }
          }).catch(function () {});
        }
      } catch (e) {}
      return p;
    };
  }
})();
