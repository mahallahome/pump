/* v122-icons.js — الإيموجي 👟 و🎁 كانوا بيطلعوا مربع فاضي على أجهزة ماعندهاش الخط،
   فبنستبدلهم بأيقونات SVG صغيرة بلون الدهبي بتاع التطبيق. */
(function () {
  if (window.__pumpIcons122) return; window.__pumpIcons122 = 1;
  var SHOE = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" style="vertical-align:-2px"><path fill="#d4af37" d="M10.2 2.4c1.9 0 3.1 2.1 3.1 4.6 0 2.6-1.3 4.4-3.2 4.4S7 9.6 7 7.1c0-2.6 1.3-4.7 3.2-4.7z"/><circle cx="14.6" cy="6.1" r="1.15" fill="#d4af37"/><circle cx="16.2" cy="9.3" r="1.05" fill="#d4af37"/><circle cx="16.5" cy="12.6" r=".95" fill="#d4af37"/></svg>';
  var GIFT = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" style="vertical-align:-2px"><rect x="3" y="8.2" width="18" height="3.6" rx="1.1" fill="#d4af37"/><rect x="5" y="12.4" width="14" height="8.2" rx="1.1" fill="#d4af37"/><rect x="10.7" y="8.2" width="2.6" height="12.4" fill="#0f0f0f" opacity=".85"/><path d="M12 8c-2.6 0-4.2-1-4.2-2.6C7.8 4 8.9 3.2 10 3.2c1.6 0 2 2.1 2 4.8zm0 0c2.6 0 4.2-1 4.2-2.6 0-1.4-1.1-2.2-2.2-2.2-1.6 0-2 2.1-2 4.8z" fill="#d4af37"/></svg>';
  function icon(html) {
    var sp = document.createElement('span');
    sp.setAttribute('data-picon', '1');
    sp.style.cssText = 'display:inline-block;line-height:0;margin:0 2px';
    sp.innerHTML = html;
    return sp;
  }
  function swap(root, ch, html) {
    if (!root) return 0;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false), n, hits = [];
    while ((n = w.nextNode())) if (n.nodeValue && n.nodeValue.indexOf(ch) > -1) hits.push(n);
    for (var i = 0; i < hits.length; i++) {
      var t = hits[i], parts = t.nodeValue.split(ch), frag = document.createDocumentFragment();
      for (var j = 0; j < parts.length; j++) {
        if (j) frag.appendChild(icon(html));
        if (parts[j]) frag.appendChild(document.createTextNode(parts[j]));
      }
      if (t.parentNode) t.parentNode.replaceChild(frag, t);
    }
    return hits.length;
  }
  function run() {
    var body = document.body;
    if (!body) return;
    swap(body, '\uD83D\uDC5F', SHOE);
    swap(body, '\uD83C\uDF81', GIFT);
  }
  function boot() {
    run();
    var n = 0, iv = setInterval(function () { run(); if (++n > 40) clearInterval(iv); }, 500);
    document.addEventListener('click', function () { setTimeout(run, 300); }, true);
    try {
      var mo = new MutationObserver(function () { if (window.__piconT) return; window.__piconT = setTimeout(function () { window.__piconT = null; run(); }, 200); });
      mo.observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
