/* v78-price.js — prices from 2026-12: 199 EGP per month, 1,199 EGP per year.
   PLANS and PWD are globals declared by v29-3.js, so setting them here changes every
   place the paywall reads a price. The yearly plan is the one shown as selected. */
(function () {
  window.PLANS = { 30: { p: 199 }, 365: { p: 1199 } };
  try { window.PWD = 365; } catch (e) {}

  var TEXT = [
    ['400 جنيه في السنة', '1,189 جنيه في السنة'],   /* 199 x 12 - 1,199 = 1,189 */
    ['67 جنيه في الشهر بدل 99', '100 جنيه في الشهر بدل 199'],
    ['99 جنيه / شهر', '199 جنيه / شهر'],
    ['799 جنيه / سنة', '1,199 جنيه / سنة'],
    ['المبلغ: 99', 'المبلغ: 199'],
    ['المبلغ: 799', 'المبلغ: 1,199']
  ];
  function fixText() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      var v = n.nodeValue, out = v;
      if (v && /\d/.test(v)) {
        for (var i = 0; i < TEXT.length; i++) out = out.split(TEXT[i][0]).join(TEXT[i][1]);
        if (out !== v) n.nodeValue = out;
      }
    }
  }
  /* the paywall is drawn during page parse with the old numbers, so it is drawn again here */
  function redraw() {
    try {
      var host = document.querySelector('.pw .pwp.v73c');
      if (host && window.__v73cards) host.outerHTML = window.__v73cards();
    } catch (e) {}
    try { if (typeof window.applyPro === 'function') setTimeout(function () { try { window.applyPro(); } catch (e) {} }, 0); } catch (e) {}
    setTimeout(fixText, 400);
    setTimeout(fixText, 1500);
  }
  if (document.body) { fixText(); redraw(); }
  else document.addEventListener('DOMContentLoaded', function () { fixText(); redraw(); });
})();
