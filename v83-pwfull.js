/* v83-pwfull.js — the subscription screen covers the whole screen: while #v5 is open the
   cover (header.hero) is hidden so no dark strip shows behind it. Light and dark alike. */
(function () {
  var css = 'body.pwfull header.hero{display:none!important}';
  var st = document.createElement('style'); st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
  var scheduled = false, running = false;
  function measure() {
    scheduled = false;
    if (running) return;
    running = true;
    try {
      var vis = false, cs = document.querySelectorAll('.pw');
      for (var i = 0; i < cs.length; i++) { if (cs[i].getBoundingClientRect().height > 20) { vis = true; break; } }
      if (vis !== document.body.classList.contains('pwfull')) document.body.classList.toggle('pwfull', vis);
    } catch (e) {} finally { running = false; }
  }
  /* never run inside the mutation that triggered us: coalesce to one scheduled pass */
  function on() { if (scheduled) return; scheduled = true; setTimeout(measure, 0); }
  try { new MutationObserver(on).observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ['class', 'style'] }); } catch (e) {}
  setInterval(on, 500);
  if (document.body) on(); else document.addEventListener('DOMContentLoaded', on);
})();
