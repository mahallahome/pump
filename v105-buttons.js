/* v105-buttons.js: one consistent button layer, added last so it wins.
   What it changes: touch size (44px target on small buttons, chips, links), a visible keyboard
   focus ring, a press state, and a disabled look. What it never touches: anything inside the
   payment screen (.pw) and the payment status card (#pwCard). Layout, text and colors are unchanged. */
(function () {
  'use strict';
  if (window.__pumpBtn) return; window.__pumpBtn = 1;
  var X = ':not(.pw *):not(#pwCard *)';
  function s(list) { return list.map(function (x) { return x + X; }).join(','); }
  var css = [
    s(['button', '.btn', '.chip', '.tg', '.lnk']) + '{-webkit-tap-highlight-color:transparent;transition:transform .12s ease,filter .12s ease,background-color .15s ease,border-color .15s ease}',
    s(['button:focus-visible', '.btn:focus-visible', 'a:focus-visible', 'input:focus-visible', 'select:focus-visible']) + '{outline:2px solid rgba(233,197,101,.95)!important;outline-offset:2px}',
    s(['button:active:not(:disabled)', '.chip:active', '.tg:active']) + '{transform:scale(.97)}',
    s(['button:disabled', '.btn:disabled']) + '{opacity:.5!important;cursor:not-allowed!important;filter:saturate(.6)}',
    s(['.btn.sm']) + '{box-sizing:border-box;height:44px!important;min-height:44px}',
    s(['.chips button', '.chip', '.v39chips button']) + '{box-sizing:border-box;min-height:40px;padding:6px 14px!important;display:inline-flex;align-items:center;justify-content:center}',
    s(['.tg']) + '{box-sizing:border-box;min-height:40px;min-width:40px;display:inline-flex;align-items:center;justify-content:center}',
    s(['.lnk']) + '{box-sizing:border-box;padding:10px 10px!important;min-height:44px;display:inline-flex;align-items:center}'
  ].join('\n');
  var st = document.createElement('style');
  st.id = 'v105-buttons'; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
})();
