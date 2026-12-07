/* v83-pwfull.js — the subscription screen covers the whole screen: while #v5 is open the
   cover (header.hero) is hidden so no dark strip shows behind it. Light and dark alike. */
(function () {
  var css = 'body.pwfull header.hero{display:none!important}';
  var st = document.createElement('style'); st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
  function on() {
    var vis = false, cs = document.querySelectorAll('.pw');
    for (var i = 0; i < cs.length; i++) { if (cs[i].getBoundingClientRect().height > 20) { vis = true; break; } }
    if (vis !== document.body.classList.contains('pwfull')) document.body.classList.toggle('pwfull', vis);
  }
  try { new MutationObserver(on).observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ['class', 'style'] }); } catch (e) {}
  setInterval(on, 500);
  if (document.body) on(); else document.addEventListener('DOMContentLoaded', on);
})();
