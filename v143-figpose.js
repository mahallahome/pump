/* v143-figpose.js — تصحيح أوضاع التمارين (نفس الرسم، نفس اللغة البصرية) */
(function () {
  'use strict';
  var S = "h";
  function side(sh, el, wr, hip, knee, sup, orient, ax, a) {
    return [sh, el, wr, hip, knee, sup, orient || S, 0, null, null, 0, 0, ax || 62, 0, a || null];
  }
  /* A / B pose per exercise index */
  var P = {
    13:  [side(270, 0, 350, 100, 185, 1), side(270, 125, 70, 100, 185, 1)],
    14:  [[30, 220, 215, 85, 100, 2, S, 0, null, null, 0, 0, 64, 2, null], [30, 220, 215, 85, 100, 2, S, 0, null, null, 0, 0, 64, 2, null]],
    19:  [side(70, 180, 180, 150, 190, 0, S, 48), side(70, 275, 175, 150, 190, 0, S, 48)],
    26:  [[0, 85, 85, 180, 180, 0, S], [0, 0, 0, 180, 180, 0, S]],
    33:  [side(5, 180, 60, 180, 180, 0, S, 62, [78, 4]), side(5, 180, 175, 180, 180, 0, S, 62, [78, 4])],
    36:  [[30, 220, 215, 85, 100, 2, S, 0, null, null, 0, 0, 64, 1, null], [30, 220, 215, 85, 100, 2, S, 0, null, null, 0, 0, 64, 1, null]],
    45:  [side(270, 125, 310, 55, 160, 3, "c"), side(318, 125, 310, 55, 160, 3, "c")],
    59:  [side(0, 255, 80, 90, 180, 2, S, 64, [134, 0]), side(0, 90, 90, 90, 180, 2, S, 64, [134, 0])],
    60:  [side(30, 120, 120, 180, 180, 0, S, 62, [130, 6]), side(120, 120, 120, 180, 180, 0, S, 62, [130, 6])],
    61:  [side(0, 90, 90, 180, 180, 0, S, 62, [136, 52]), side(-5, 125, 10, 180, 180, 0, S, 62, [136, 52])],
    76:  [side(30, 175, 175, 168, 182, 0, S, 62, [84, 4]), side(30, 175, 175, 180, 180, 0, S, 62, [84, 4])],
    78:  [[0, 20, 20, 180, 250, 2, S, 0, null, null, 0, 0, 64, 1, null], [0, 20, 20, 180, 250, 2, S, 0, null, null, 0, 0, 64, 1, null]],
    91:  [[0, 85, 85, 90, 180, 2, S], [0, 0, 0, 90, 180, 2, S]],
    114: [[30, 220, 215, 85, 100, 2, S, 0, null, null, 0, 0, 64, 1, null], [30, 220, 215, 85, 100, 2, S, 0, null, null, 0, 0, 64, 1, null]],
    116: [side(0, 180, 180, 90, 180, 0, "n", 80), side(0, 180, 180, 180, 180, 0, "n", 80)],
    117: [side(0, 180, 180, 90, 180, 0, S, 80), side(0, 180, 180, 180, 180, 0, S, 80)],
    118: [side(0, 180, 180, 90, 180, 0, S, 80), side(0, 180, 180, 180, 180, 0, S, 80)],
    127: [[230, 180, 180, 124, 236, 1, S, 0, null, null, 0, 0, 84, 0, null],
          [230, 180, 180, 150, 215, 1, S, 0, null, null, 0, 0, 84, 0, null]],
    128: [[230, 180, 180, 124, 236, 1, S, 0, null, null, 0, 0, 84, 2, null],
          [230, 180, 180, 150, 215, 1, S, 0, null, null, 0, 0, 84, 2, null]],
    134: [side(0, 110, 110, 90, 180, 2, S, 64, [134, 0]), side(0, 40, 40, 90, 180, 2, S, 64, [134, 0])],
    135: [side(350, 180, 100, 90, 90, 3, S, 60, [134, 0]), side(350, 180, 100, 90, 200, 3, S, 60, [134, 0])],
    136: [side(0, 180, 180, 180, 180, 0, S, 62, [8, 138]), side(0, 180, 180, 180, 180, 0, S, 62, [8, 138])],
    141: [side(30, 120, 120, 180, 180, 0, S, 62, [128, 6]), side(140, 120, 120, 180, 180, 0, S, 62, [128, 6])],
    142: [side(0, 60, 60, 180, 180, 0, S, 62, [10, 136]), side(0, 150, 150, 180, 180, 0, S, 62, [10, 136])],
    148: [[230, 180, 180, 124, 236, 1, S, 0, null, null, 0, 0, 84, 2, null],
          [230, 180, 180, 150, 215, 1, S, 0, null, null, 0, 0, 84, 2, null]]
  };
  function poseValid(a) {
    if (!a || !a.length) return false;
    if (a.length <= 4) return true;
    if (typeof a[5] !== 'number' || a[5] > 4) return false;
    if (a.length >= 7 && typeof a[6] !== 'string') return false;
    return true;
  }
  var done = {};
  function apply() {
    var EX = window.EX, ZP = window.ZP, EXK = window.EXK;
    if (!EX || !ZP || !EXK) return 0;
    var n = 0;
    /* sandbox-only candidate override: window.__pumpOv = { poses: { i: [A,B] } } */
    var ov = window.__pumpOv;
    if (ov && ov.poses) {
      for (var kk in ov.poses) {
        var ii = +kk;
        if (EX[ii] && !done['ov' + ii] && ov.poses[kk] && ov.poses[kk][0]) {
          var oA = ov.poses[kk][0].slice(), oB = (ov.poses[kk][1] || ov.poses[kk][0]).slice();
          EX[ii][3] = oA; EX[ii][4] = oB;
          var okey = EXK[ii] + "_ov" + ii;
          EXK[ii] = okey;
          ZP[okey] = { A: oA, B: oB, v: (oA.length <= 7 ? "f" : "s") };
          done[ii] = 1; done['ov' + ii] = 1; n++;
        }
      }
    }
    for (var k in P) {
      var i = +k, v = P[k];
      if (done[i] || !EX[i]) continue;
      EX[i][3] = v[0].slice();
      EX[i][4] = v[1].slice();
      var key = EXK[i] + "_fx" + i;
      EXK[i] = key;
      ZP[key] = { A: v[0].slice(), B: v[1].slice(), v: (v[0].length <= 7 ? "f" : "s") };
      done[i] = 1; n++;
    }
    window.__pumpFigFix = (window.__pumpFigFix || 0) + n;
    return n;
  }
  function assertAll() {
    var EX = window.EX, EXK = window.EXK, ZP = window.ZP, bad = [], ok = 0, n = 0;
    if (!EX) return null;
    for (var i = 0; i < EX.length; i++) {
      if (!EX[i]) continue;
      n++;
      var z = ZP[EXK[i]];
      var a = z ? z.A : EX[i][3];
      if (poseValid(a)) ok++; else bad.push(i);
    }
    window.__pumpAssert = { ok: ok, total: n, bad: bad };
    return window.__pumpAssert;
  }
  window.__pumpAssertAll = assertAll;
  var tries = 0;
  function pump() {
    apply();
    assertAll();
    tries++;
    var left = 0;
    for (var k in P) if (!done[k]) left++;
    if (left && tries < 80) setTimeout(pump, 250);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pump); else pump();
})();
