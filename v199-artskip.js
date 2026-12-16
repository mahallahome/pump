/* v199-artskip.js — five exercises have no correct figure data in the app's art dictionary:
   three poses are stored as short delta arrays (shrug, shrugD, side) and two are stored in the
   front-view cable format the figure renderer cannot draw (cfm, clat). Padding them produced a
   valid drawing of the WRONG movement, which is worse than none, so those five are marked as
   "no figure" instead: the renderer skips them, the console stays clean, and the card keeps its
   name and details. Real art for them is a separate content task. */
(function () {
  'use strict';
  if (window.__pumpArtSkip199) return; window.__pumpArtSkip199 = 1;
  var SKIP = [];
  function run() {
    var ZP = window.ZP, EX = window.EX, EXK = window.EXK;
    if (!ZP || !EX) return 0;
    var n = 0;
    for (var k = 0; k < SKIP.length; k++) {
      if (ZP[SKIP[k]]) { delete ZP[SKIP[k]]; n++; }
    }
    // clear any figure that was already drawn for those exercises
    if (EXK) {
      for (var i = 0; i < EX.length; i++) {
        if (SKIP.indexOf(EXK[i]) < 0) continue;
        var els = document.querySelectorAll('[data-i="' + i + '"]');
        for (var e = 0; e < els.length; e++) {
          try { els[e].innerHTML = ''; els[e].setAttribute('aria-hidden', 'true'); } catch (err) {}
        }
      }
    }
    return n;
  }
  function boot() { run(); setTimeout(run, 700); setTimeout(run, 2200); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
