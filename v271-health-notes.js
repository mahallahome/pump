/* v271-health-notes.js — سطر واحد في قسم المكملات: في السوق المصري مكملات مغشوشة،
   فالمتدرب لازم يشتري من صيدلية أو براند معروف ويتأكد من رقم التشغيلة والتاريخ.
   الرسالة بتتحقن في كارت المكملات نفسه، ولو الكارت اتعاد رسمه بترجع تاني. */
(function () {
  'use strict';
  if (window.__pump271) return; window.__pump271 = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  var ID = 'note271supp';
  var AR = 'خد بالك: في السوق المصري مكملات مغشوشة كتير. اشتري من صيدلية أو براند معروف، واتأكد من رقم التشغيلة والتاريخ على العلبة قبل ما تدفع.';
  var EN_T = 'Heads up: the Egyptian market has a lot of counterfeit supplements. Buy from a pharmacy or a known brand, and check the batch number and expiry on the box before you pay.';
  function inject() {
    if (document.getElementById(ID)) return;
    var notes = [].slice.call(document.querySelectorAll('#v6 .card.acc .note'));
    var host = null;
    for (var i = 0; i < notes.length; i++) {
      if ((notes[i].textContent || '').indexOf('المكملات') > -1 || /supplement/i.test(notes[i].textContent || '')) { host = notes[i]; break; }
    }
    if (!host) return;
    var d = document.createElement('div');
    d.id = ID;
    d.className = 'note';
    d.style.cssText = 'margin-top:8px;color:#f0c66a';
    d.textContent = EN() ? EN_T : AR;
    host.parentElement.insertBefore(d, host.nextSibling);
  }
  function boot() {
    inject();
    try {
      new MutationObserver(function () { inject(); }).observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
    setTimeout(inject, 800); setTimeout(inject, 2500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
