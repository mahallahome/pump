/* v319-onb-signup.js — بعد الأونبوردينج: لو مفيش جلسة، بنقول للعضو صريح إن الخطة على الموبايل بس
   وإنها محتاجة حساب عشان تتحفظ وتفتح على أي جهاز. مفيش "خلصت" من غير حساب. */
(function () {
  'use strict';
  if (window.__pump319) return; window.__pump319 = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function signed() { try { return !!localStorage.getItem('gymawi_sb'); } catch (e) { return false; } }
  function banner() {
    if (signed() || document.getElementById('onbSignBanner')) return;
    var b = document.createElement('div');
    b.id = 'onbSignBanner';
    b.setAttribute('role', 'alert');
    b.style.cssText = 'position:fixed;left:10px;right:10px;bottom:84px;z-index:300;padding:13px 14px;border-radius:14px;'
      + 'background:#101a16;border:1px solid rgba(233,197,101,.45);color:#f4f2e8;font-size:13px;line-height:1.8;'
      + 'box-shadow:0 12px 30px rgba(0,0,0,.5)';
    b.innerHTML = '<b>' + T('خطتك محسوبة على الموبايل بس.', 'Your plan is only on this phone.') + '</b><br>'
      + T('عشان تتحفظ وتفتحها على أي موبايل تاني، اعمل حساب بإيميلك.', 'To save it and open it on another phone, create an account with your email.')
      + '<div style="display:flex;gap:8px;margin-top:10px">'
      + '<button type="button" id="onbSignGo" style="flex:1;padding:11px;border-radius:11px;border:0;font:inherit;font-weight:800;background:linear-gradient(180deg,#e2c37d,#c9a455);color:#0b1020">'
      + T('سجّل دلوقتي', 'Sign up now') + '</button>'
      + '<button type="button" id="onbSignX" style="padding:11px 14px;border-radius:11px;border:1px solid rgba(255,255,255,.18);background:transparent;color:#f4f2e8;font:inherit">'
      + T('بعدين', 'Later') + '</button></div>';
    document.body.appendChild(b);
    b.querySelector('#onbSignX').onclick = function () { try { b.remove(); } catch (e) {} };
    b.querySelector('#onbSignGo').onclick = function () {
      try { b.remove(); } catch (e) {}
      try { tab(5); } catch (e) {}
      setTimeout(function () {
        var cards = [].slice.call(document.querySelectorAll('.pws')).filter(function (c) { return c.getClientRects().length && c.querySelector('input.pwk'); });
        var c = cards[cards.length - 1];
        if (c) { c.scrollIntoView({ block: 'center' }); var e = c.querySelector('input.pwe'); if (e) try { e.focus(); } catch (x) {} }
      }, 500);
    };
  }

  /* v320: نحتفظ بالإيميل/الباسورد اللي العضو كتبهم ونرجّعهم لو الكارت اتعاد رسمه */
  var last = { e: '', p: '' };
  function keepTyped() {
    try {
      document.addEventListener('input', function (ev) {
        var t = ev.target;
        if (!t || !t.className) return;
        if (t.className.indexOf('pwe') > -1) last.e = t.value;
        else if (t.className.indexOf('pwk') > -1) last.p = t.value;
      }, true);
      setInterval(function () {
        if (!last.e && !last.p) return;
        [].slice.call(document.querySelectorAll('.pws')).forEach(function (c) {
          var e = c.querySelector('input.pwe');
          var k = c.querySelector('input.pwk');
          if (e && !e.value && last.e) e.value = last.e;
          if (k && !k.value && last.p) k.value = last.p;
        });
      }, 900);
    } catch (e) {}
  }
  keepTyped();

  var o = window.pumpOnbNext;
  if (typeof o === 'function' && !o.__v319) {
    var w = function () { var r = o.apply(this, arguments); setTimeout(banner, 700); setTimeout(banner, 2000); return r; };
    w.__v319 = 1; window.pumpOnbNext = w;
  }
})();
