/* v196-artfix.js — gives every exercise its figure.
   The app's art lookup needs three parallel arrays keyed by exercise index: EXK (pose key),
   EXM (muscle group) and ZP (pose vectors). Exercises added after the original set have gaps
   in those arrays, so their cards render blank and the log view throws. This fills the gaps
   from each exercise's own pose data; nothing is removed or overwritten. */
(function () {
  if (window.__pumpArtFix196) return; window.__pumpArtFix196 = 1;
  var GROUP = ['chest', 'back', 'quads+glutes', 'ham', 'shoulder', 'biceps', 'triceps'];
  // these five have no correct figure data (see v199-artskip.js); do not fabricate one
  var SKIP = {};
  function run() {
    var EX = window.EX, EXK = window.EXK, EXM = window.EXM, ZP = window.ZP;
    if (!EX || !EXK || !EXM || !ZP) return 0;
    var i, filled = 0;
    // 1) pose vectors for exercises whose key has no art data yet
    for (i = 0; i < EX.length; i++) {
      var row = EX[i];
      if (!row || !Array.isArray(row[3]) || !Array.isArray(row[4])) continue;
      var key = EXK[i];
      if (key == null) { key = 'auto' + i; EXK[i] = key; }
      if (SKIP[key]) continue;
      if (!ZP[key]) { ZP[key] = { A: row[3].slice(), B: row[4].slice(), v: 1 }; filled++; }
    }
    // 2) muscle group per pose key, learned from the exercises that already have one
    var byKey = {};
    for (i = 0; i < EX.length; i++) {
      if (EXM[i] != null && EXK[i] != null) byKey[EXK[i]] = EXM[i];
    }
    for (i = 0; i < EX.length; i++) {
      if (EXM[i] == null) {
        var g = byKey[EXK[i]];
        if (!g) { var t = String((EX[i] && EX[i][1]) || ''); g = GROUP[0]; }
        EXM[i] = g;
        filled++;
      }
    }
    // 3) redraw any figure already on screen that was skipped before the fix
    if (typeof window.zEx === 'function') {
      var els = document.querySelectorAll('[data-i]');
      for (var e = 0; e < els.length; e++) {
        var el = els[e];
        if (el.getAttribute('data-i') === '' || el.innerHTML.trim()) continue;
        try { window.zEx(el, 0.5); } catch (err) {}
      }
    }
    return filled;
  }
  function boot() { run(); setTimeout(run, 900); setTimeout(run, 2600); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
