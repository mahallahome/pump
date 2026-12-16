/* v201-fixfive.js — exercises that had no usable figure are replaced by equivalent movements
   whose art already exists in the app's own pose dictionary, with the muscle label set explicitly
   from data (not guessed from the drawing). Count stays the same; no name is duplicated. */
(function () {
  'use strict';
  if (window.__pumpFixFive201) return; window.__pumpFixFive201 = 1;

  // index: [name, equipment, char, pose key, muscle key, cue, sets, repsMin, repsMax, step, muscleText]
  var FIX = {
    79: ['تجديف بار بقبضة واسعة', 'بار', 'b', 'row', 'back',
      'قبضتك أوسع من كتفك. اسحب البار لحد أعلى صدرك وضم لوح كتفك في الآخر.', 3, 8, 12, 2.5, 'الظهر العلوي'],
    80: ['رفرفة جانبية بالكابل بذراع واحدة', 'كابل', 'm', 'csa_fx26', 'shoulder',
      'المقبض في إيد واحدة، ارفعه لجنبك لحد مستوى كتفك بدراع شبه مستقيم وانزل ببطء.', 3, 12, 15, 1.25, 'الكتف الأوسط'],
    139: ['لاندماين تويست بذراع واحدة', 'بار', 'b', 'twistb', 'abs',
      'البار مثبت في الأرض، امسك طرفه بإيد واحدة ولف جسمك للجانب من غير ما تتحرك من رجلك.', 3, 10, 12, 2.5, 'البطن + الجانب'],
    161: ['فلاي دمبل مائل', 'دامبل', 'd', 'x195_4', 'chest',
      'على بنش مايل، كوعك مثني شوية وثابت، افتح لحد ما تحس بشد في صدرك وارجع بالتحكم.', 3, 10, 15, 1.25, 'الصدر العلوي'],
    162: ['رفرفة جانبية بالكابل بذراعين', 'كابل', 'm', 'lat', 'shoulder',
      'المقبضين قدام فخدك، ارفعهم لجنبك لحد مستوى كتفك وبطء انزل بيهم.', 3, 12, 15, 1.25, 'الكتف الأوسط']
  };

  function run() {
    var EX = window.EX, EXK = window.EXK, ZP = window.ZP, EXD = window.EXD, EXM = window.EXM;
    if (!EX || !EXK || !ZP || !EXD) return 0;
    var n = 0;
    for (var k in FIX) {
      var i = +k, f = FIX[i], old = EX[i];
      if (!old) continue;
      var pose = ZP[f[3]];
      if (!pose || !pose.A || !pose.B) continue;
      var oldName = old[0];
      EX[i] = [f[0], f[1], f[2], pose.A.slice(), pose.B.slice(), f[5]];
      EXK[i] = f[3];
      if (EXM) EXM[i] = f[4];
      for (var id in EXD) {
        var row = EXD[id];
        if (!row || row[0] !== oldName) continue;
        EXD[id] = [f[0], f[6], f[7], f[8], f[9], f[10]];
        break;
      }
      n++;
    }
    return n;
  }

  function redraw() {
    if (typeof window.zEx !== 'function') return;
    for (var k in FIX) {
      var els = document.querySelectorAll('[data-i="' + k + '"]');
      for (var e = 0; e < els.length; e++) {
        try { els[e].innerHTML = ''; window.zEx(els[e], 0.5); } catch (err) {}
      }
    }
  }

  function boot() { run(); redraw(); setTimeout(function () { run(); redraw(); }, 900); setTimeout(function () { run(); redraw(); }, 2500); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
