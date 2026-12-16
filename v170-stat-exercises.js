/* The landing badge follows the actual exercise library, not a hardcoded total. */
(function () {
  'use strict';
  if (window.__pumpStatEx) return;
  window.__pumpStatEx = 1;
  function update() {
    var box = document.getElementById('bstatExercises');
    var count = box && box.querySelector('b');
    var label = box && box.querySelector('span');
    if (!count || !label) return;
    var C = window.PUMP_COUNTS || {};
    var n = +C.ex || (window.EX || []).length;  /* v226: من counts.json */
    var next = n ? String(n) : '–';
    var text = ((typeof LANG !== 'undefined' && LANG === 'en') || document.documentElement.lang === 'en') ? 'exercises' : 'تمرين';
    if (count.textContent !== next) count.textContent = next;
    if (label.textContent !== text) label.textContent = text;
  }
  function boot() {
    var intro = document.getElementById('intro');
    if (!intro) return;
    var observer = new MutationObserver(update);
    observer.observe(intro, { childList: true, subtree: true });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
    // Late library modules may append items without touching landing markup.
    setInterval(function () { if (!intro.hidden && intro.style.display !== 'none' && !intro.classList.contains('gone')) update(); }, 250);
    update();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
