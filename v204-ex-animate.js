/* v204-ex-animate.js — tap any exercise figure to watch the movement.
   The renderer can draw the pose at any point between the start and end position
   (zEx(svg, t), t from 0 to 1), so playing that back and forth gives a real movement loop
   built from the app's own art: no video files, no external library, no licensing.
   Animation is keyed by exercise index and re-queries the element each frame, so it survives
   the app re-rendering a card. */
(function () {
  'use strict';
  if (window.__pumpExAnim204) return; window.__pumpExAnim204 = 1;

  var idx = null, timer = null, t = 0, dir = 1, target = null;

  function figFor(i) {
    return document.querySelector('svg[data-i="' + i + '"]');
  }

  function stop() {
    if (timer) { clearInterval(timer); timer = null; }
    if (idx != null) {
      var el = (target && target.isConnected) ? target : figFor(idx);
      if (el) { try { window.zEx(el, 0.5); } catch (e) {} }
    }
    idx = null; target = null;
  }

  function start(i, el) {
    stop();
    idx = i; t = 0; dir = 1; target = el || null;
    timer = setInterval(function () {
      t += dir * 0.09;
      if (t >= 1) { t = 1; dir = -1; }
      if (t <= 0) { t = 0; dir = 1; }
      var el = (target && target.isConnected) ? target : figFor(idx);
      if (!el) { return; }
      try { window.zEx(el, t); } catch (e) { stop(); }
    }, 60);
  }

  document.addEventListener('click', function (ev) {
    var svg = ev.target && ev.target.closest ? ev.target.closest('svg[data-i]') : null;
    if (!svg) return;
    var i = svg.getAttribute('data-i');
    if (i === '' || i == null) return;
    if (idx === i && target === svg) { stop(); return; }
    if (typeof window.zEx !== 'function') return;
    start(i, svg);
  }, true);

  // one short hint, once, at the top of the exercise library
  function hint() {
    if (document.getElementById('animhint204')) return;
    var lib = document.querySelector('#exg') || document.querySelector('.lzl');
    if (!lib) return;
    var d = document.createElement('div');
    d.id = 'animhint204';
    var en = false; try { en = typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) {}
    d.textContent = en ? 'Tap any exercise figure to watch the movement' : 'اضغط على أي رسمة تمرين تشوف الحركة متحركة';
    d.style.cssText = 'margin:6px 2px 10px;font-size:11.5px;color:#94a09a';
    var host = lib.parentElement || lib;
    host.insertBefore(d, host.firstChild);
  }
  function boot() { hint(); setTimeout(hint, 1500); setTimeout(hint, 4000); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  window.PUMP_ANIM = { start: start, stop: stop, playing: function () { return idx; } };
})();
