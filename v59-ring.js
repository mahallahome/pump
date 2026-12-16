/* Pump: daily ring drawings + short confirmation after logging */
(function () {
  if (window.__rgDone) return; window.__rgDone = 1;
  function T(a, e) { return (typeof LANG !== 'undefined' && LANG === 'en') ? e : a; }
  var st = document.createElement('style');
  st.textContent =
    '.rings{display:flex!important;justify-content:space-around!important;gap:6px!important}' +
    '.rings .rg{position:relative!important;flex-direction:column!important;align-items:center!important;width:96px!important;padding:4px 0 2px!important;border:0!important;gap:0!important}' +
    '.rings .rg svg{display:block!important;width:90px!important;height:90px!important}' +
    '.rings .rg circle{stroke-width:7}' +
    '.rings .rg circle[id^=rg_]{transition:stroke-dashoffset .7s cubic-bezier(.2,.8,.2,1)}' +
    '.rings .rg b{position:absolute!important;top:59px!important;left:0!important;right:0!important;min-width:0!important;text-align:center!important;font-size:21px!important;letter-spacing:-.5px!important;order:0!important}' +
    '.rings .rg span{margin-top:4px!important;justify-content:center}' +
    '.rgtoast{position:fixed;left:50%;bottom:104px;transform:translate(-50%,16px);opacity:0;z-index:9999;max-width:88vw;padding:11px 18px;border-radius:14px;background:var(--card);color:var(--ink);border:1px solid var(--acc);box-shadow:0 12px 30px rgba(0,0,0,.4);font-size:14px;font-weight:700;text-align:center;pointer-events:none;transition:opacity .25s,transform .25s}' +
    '.rgtoast.on{opacity:1;transform:translate(-50%,0)}';
  document.head.appendChild(st);
  var tt, el;
  function toast(msg) {
    if (!el) { el = document.createElement('div'); el.className = 'rgtoast'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite'); document.body.appendChild(el); }
    el.textContent = msg; el.className = 'rgtoast on';
    clearTimeout(tt); tt = setTimeout(function () { el.className = 'rgtoast'; }, 2400);
  }
  function foodMsg() {
    try {
      var d = (typeof DL !== 'undefined' && DL[today()]) || [0, 0], tg = (typeof T_ !== 'undefined' ? T_ : null);
      return T('اتسجّلت ✓ النهارده: ' + Math.round(d[0]) + ' سعر · ' + Math.round(d[1]) + ' جم بروتين', 'Logged ✓ Today: ' + Math.round(d[0]) + ' kcal · ' + Math.round(d[1]) + ' g protein');
    } catch (e) { return T('اتسجّلت ✓', 'Logged ✓'); }
  }
  function wrap(name, after) {
    var o = window[name]; if (typeof o !== 'function' || o.__rg) return;
    window[name] = function () { var r = o.apply(this, arguments); try { after.apply(this, arguments); } catch (e) {} return r; };
    window[name].__rg = 1;
  }
  wrap('eat', function () { toast(foodMsg()); });
  wrap('logC', function () { toast(foodMsg()); });
  wrap('hWater', function (d) {
    if (!(d > 0)) return;
    var n = hWaterGet(); toast(T('💧 ' + n + ' من 8 كوب', '💧 ' + n + ' of 8 cups'));
  });
})();
