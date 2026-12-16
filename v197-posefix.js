/* v197-posefix.js — three poses in the app's art dictionary are stored as short
   "delta" arrays (3 or 4 values) while the figure renderer needs 7. The missing tail
   turns into NaN coordinates, so the card draws nothing and the console fills with
   SVG errors. This completes those three arrays from the app's own front-view base
   pose, then redraws any figure that came out broken. No art is invented: the added
   values are the standard standing base already used by the other front-view poses. */
(function () {
  if (window.__pumpPoseFix197) return; window.__pumpPoseFix197 = 1;
  var BASE = [180, 180, 0, 'h']; // tail of the app's own front-view standing pose ('lat')
  var KEYS = ['shrug', 'shrugD', 'side'];
  /* two cable poses are stored in a different (front-view, 17-value) format that the
     figure renderer cannot draw; they get the closest drawable movement instead */
  var SWAP = { cfm: 'flye', clat: 'lat' };
  function fill(a) {
    if (!Array.isArray(a)) return null;
    if (a.length >= 7) return a;
    var out = a.slice();
    for (var i = a.length; i < 7; i++) out.push(BASE[i - 3] !== undefined ? BASE[i - 3] : 0);
    return out;
  }
  function run() {
    var ZP = window.ZP, EX = window.EX, EXK = window.EXK;
    if (!ZP || !EX) return 0;
    var fixed = 0;
    for (var k = 0; k < KEYS.length; k++) {
      var p = ZP[KEYS[k]];
      if (!p) continue;
      var A = fill(p.A), B = fill(p.B);
      if (A) p.A = A;
      if (B) p.B = B;
      if (A || B) fixed++;
    }
    for (var s in SWAP) {
      if (ZP[s] && ZP[SWAP[s]] && ZP[s].A && ZP[s].A.length > 7) { ZP[s] = ZP[SWAP[s]]; fixed++; }
    }
    for (var i = 0; i < EX.length; i++) {
      if (KEYS.indexOf(EXK[i]) < 0) continue;
      var r = EX[i];
      var a2 = fill(r[3]), b2 = fill(r[4]);
      if (a2) r[3] = a2;
      if (b2) r[4] = b2;
    }
    if (typeof window.zEx === 'function') {
      var els = document.querySelectorAll('[data-i]');
      for (var e = 0; e < els.length; e++) {
        var el = els[e];
        if (el.getAttribute('data-i') === '') continue;
        if (/NaN|undefined/.test(el.innerHTML)) {
          try { el.innerHTML = ''; window.zEx(el, 0.5); } catch (err) {}
        }
      }
    }
    return fixed;
  }
  function boot() { run(); setTimeout(run, 700); setTimeout(run, 2200); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
