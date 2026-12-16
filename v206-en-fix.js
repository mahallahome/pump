/* v206-en-fix.js — repairs English-mode text that the old word-by-word translator left half-Arabic.
   The previous i18n pass swapped individual words inside Arabic sentences, which produced strings
   like "Doctor غذائي" and "لسه مفيش Training مسجّل". This maps those exact strings to proper
   English, and re-applies itself after the app re-renders. */
(function () {
  'use strict';
  if (window.__pumpEnFix206) return; window.__pumpEnFix206 = 1;

  function isEN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }

  var MAP = {
    'Doctor غذائي': 'Nutrition doctor',
    'مستواك في الجيم': 'Your gym level',
    'محترف — سنين Training ومعاك فورم صح': 'Advanced — years of training with solid form',
    'معلومات إضافية': 'More info',
    'لسه مفيش Training مسجّل': 'No workouts logged yet',
    'أول Training بيفتح السجل والتقدم. ابدأ of فوق.': 'Your first workout unlocks the log and progress. Start from above.',
    'الإيقاع: بطيء': 'Pace: slow'
  };

  function fixNode(n) {
    var s = (n.nodeValue || '');
    var t = s.trim();
    if (!t) return;
    if (MAP[t]) { n.nodeValue = s.replace(t, MAP[t]); return; }
    // generic: a string that is mostly English but carries leftover Arabic words is still broken;
    // report it so it shows up in the audit instead of silently shipping.
    if (/[\u0600-\u06FF]/.test(t) && /[A-Za-z]/.test(t) && !window.__pumpEnLeft) {
      window.__pumpEnLeft = [];
    }
    if (/[\u0600-\u06FF]/.test(t) && /[A-Za-z]/.test(t) && window.__pumpEnLeft && window.__pumpEnLeft.length < 400 && window.__pumpEnLeft.indexOf(t) < 0) {
      window.__pumpEnLeft.push(t);
    }
  }

  function sweep() {
    if (!isEN()) return;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) {
      var p = n.parentElement;
      if (p && (/^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.tagName) || p.closest("[data-pump-verbatim]"))) continue;
      fixNode(n);
    }
    var els = document.querySelectorAll('[placeholder],[aria-label],[title]');
    for (var i = 0; i < els.length; i++) {
      ['placeholder', 'aria-label', 'title'].forEach(function (a) {
        var v = els[i].getAttribute(a);
        if (v && MAP[v.trim()]) els[i].setAttribute(a, MAP[v.trim()]);
      });
    }
  }

  function boot() {
    sweep();
    setTimeout(sweep, 800);
    setTimeout(sweep, 2500);
    try { new MutationObserver(function () { sweep(); }).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  window.PUMP_EN_FIX = { sweep: sweep, map: MAP, leftover: function () { return (window.__pumpEnLeft || []).slice(); } };
})();
