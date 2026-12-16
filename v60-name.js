/* Pump: rename pass for brand strings rendered from the sealed v29 bundle */
(function () {
  if (window.__pumpName) return; window.__pumpName = 1;
  var AR = /جيماوي/g, LA = /Gymaw[yi]/g;
  function fix(s) { AR.lastIndex = 0; LA.lastIndex = 0; return s.replace(AR, 'بمب').replace(LA, 'Pump'); }
  function dirty(s) { return s.indexOf('جيماوي') > -1 || /Gymaw[yi]/.test(s); }
  function walk(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p || /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName)) return NodeFilter.FILTER_REJECT;
        return dirty(n.nodeValue || '') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    });
    var list = [], n; while ((n = w.nextNode())) list.push(n);
    for (var i = 0; i < list.length; i++) list[i].nodeValue = fix(list[i].nodeValue);
  }
  /* the sealed bundle assigns document.title itself: intercept the setter so every write is cleaned */
  function guardTitle() {
    try {
      var d = Object.getOwnPropertyDescriptor(Document.prototype, 'title') ||
              Object.getOwnPropertyDescriptor(HTMLDocument.prototype, 'title');
      if (!d || !d.set || !d.get) return;
      Object.defineProperty(document, 'title', {
        configurable: true,
        get: function () { return d.get.call(document); },
        set: function (v) { d.set.call(document, fix(String(v))); }
      });
    } catch (e) {}
  }
  /* Wordmark stays Latin: headings that carry only the brand read "Pump" at their original size */
  function scaleBrand() {
    var hs = document.querySelectorAll('h1,h2');
    for (var i = 0; i < hs.length; i++) {
      var e = hs[i], t = (e.textContent || '').trim();
      if (e.children.length) continue;
      if (t === 'بمب') e.textContent = 'Pump';
      else if (t === 'بمب برو') e.textContent = 'Pump';
    }
  }
  function run() {
    try {
      if (dirty(document.title)) document.title = fix(document.title);
      if (document.body) { walk(document.body); scaleBrand(); }
    } catch (e) {}
  }
  var t = null;
  function soon() { if (t) return; t = setTimeout(function () { t = null; run(); }, 120); }
  function start() {
    guardTitle();
    run();
    try { new MutationObserver(soon).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
