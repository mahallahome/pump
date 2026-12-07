/* v86-lang-fix.js — English mode must never touch Arabic text.
   Two rules:
     1. In Arabic mode the dictionary does nothing at all (trText returns the string untouched).
     2. Every text node keeps its original Arabic, so switching EN -> AR puts the exact
        original back instead of leaving half-translated words behind.
   The bundle's own translator matched short keys inside longer Arabic words
   ("تمر" inside "تمرين"), which is how "Datesين" reached the live page. */
(function () {
  'use strict';
  var AR = /[\u0600-\u06FF]/;
  var ORIG = new WeakMap();   /* text node -> original Arabic string */

  function en() {
    try { return localStorage.getItem('gymawi_lang') === 'en'; } catch (e) { return false; }
  }

  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  /* one dictionary, built once, matched on whole Arabic words only */
  var re = null, map = {}, stamp = -1;
  function build() {
    var TRD = window.TRD;
    if (!TRD || !TRD.length) return false;
    if (re && stamp === TRD.length) return true;
    map = {};
    var keys = [];
    for (var i = 0; i < TRD.length; i++) {
      var p = TRD[i];
      if (!p || !p[0] || !p[1] || !AR.test(p[0])) continue;
      map[p[0]] = p[1];
      keys.push(p[0]);
    }
    if (!keys.length) return false;
    keys.sort(function (a, b) { return b.length - a.length; });
    re = new RegExp('(^|[^\\u0600-\\u06FF])(' + keys.map(esc).join('|') + ')(?![\\u0600-\\u06FF])', 'g');
    stamp = TRD.length;
    return true;
  }

  function translate(s) {
    if (!s || !AR.test(s) || !build()) return s;
    /* a whole dish, meal or exercise name wins over the word dictionary (v87-en-names.js),
       so a name is never half translated the way "كيك بروتين" became "Cake بروتين" */
    if (typeof window.pumpNameTranslate === 'function') {
      var nm = window.pumpNameTranslate(s);
      if (nm !== null) return nm;
    }
    return s.replace(re, function (m, pre, hit) { return pre + (map[hit] || hit); });
  }

  /* the single translator the app is allowed to use */
  function trText(s) {
    if (!s) return s;
    if (!en()) return s;              /* Arabic mode: zero change, ever */
    return translate(s);
  }
  window.trText = trText;
  window.tr = trText;
  window.trS = trText;

  /* the bundle re-installs its own translator on every render; keep ours on top */
  function guard() {
    if (window.trText !== trText) window.trText = trText;
    if (typeof window.tr === 'function' && window.tr !== trText) window.tr = trText;
  }

  function fixAttrs(el, on) {
    ['placeholder', 'aria-label', 'title', 'alt'].forEach(function (a) {
      var v = el.getAttribute && el.getAttribute(a);
      if (!v || !AR.test(v)) return;
      if (on) {
        if (!el.__o || !el.__o[a]) { el.__o = el.__o || {}; el.__o[a] = v; }
        var t = translate(v);
        if (t !== v) el.setAttribute(a, t);
      } else if (el.__o && el.__o[a]) {
        el.setAttribute(a, el.__o[a]);
      }
    });
  }

  function pass() {
    guard();
    credit();
    var on = en();
    /* food data first: meal titles are built from the data, so English has to be there
       before the page renders them */
    if (typeof window.__pumpDataPass === 'function') { try { window.__pumpDataPass(on); } catch (e) {} }
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = walker.nextNode())) {
      var v = n.nodeValue;
      if (!v || !AR.test(v)) continue;
      if (!ORIG.has(n)) ORIG.set(n, v);
      var base = ORIG.get(n);
      if (on) {
        var t = translate(base);
        if (t !== base) n.nodeValue = t;
      } else if (v !== base) {
        n.nodeValue = base;           /* put the Arabic back exactly as it was */
      }
    }
    var els = document.querySelectorAll('[placeholder],[aria-label],[title],[alt]');
    for (var i = 0; i < els.length; i++) fixAttrs(els[i], on);
    /* the owner's name goes back to Arabic after the restore pass, not before it */
    nameFix();
    /* dish, meal and exercise names (v87-en-names.js): same pass, whole-name matching */
    if (typeof window.__pumpNamePass === 'function') { try { window.__pumpNamePass(on); } catch (e) {} }
  }

  /* the owner's name in Latin letters inside Arabic text becomes Arabic in Arabic mode */
  var NAME = /Mohamed\s+Elmasry/g;
  function nameFix() {
    var on = !en();
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = walker.nextNode())) {
      var v = n.nodeValue;
      if (!v || v.indexOf('Mohamed') < 0) continue;
      if (!ORIG.has(n)) ORIG.set(n, v);
      var base = ORIG.get(n);
      if (on) {
        var t = base.replace(NAME, 'محمد المصري');
        if (t !== v) n.nodeValue = t;
      } else if (v !== base) {
        n.nodeValue = base;
      }
    }
  }

  /* the intro footer credit follows the language: Arabic name in Arabic mode */
  function credit() {
    var f = document.querySelectorAll('.in-foot span');
    for (var i = 0; i < f.length; i++) {
      var want = en() ? 'By Mohamed Elmasry' : 'محمد المصري';
      if ((f[i].textContent || '').trim() !== want) f[i].textContent = want;
    }
  }

  var pend = null;
  function queue() {
    if (pend) return;
    pend = setTimeout(function () { pend = null; pass(); }, 60);
  }

  function start() {
    pass();
    setTimeout(pass, 400);
    setTimeout(pass, 1200);
    setTimeout(pass, 2500);
    try { new MutationObserver(queue).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
    /* a language switch is the moment the old text has to come back */
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      if (t.closest('#in_lg,.tg,[data-lang],.langbtn')) setTimeout(pass, 120);
    }, true);
    setInterval(guard, 1500);
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();
