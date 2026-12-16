/* v209-ex-cues-en-1.js — English form cues for the first 195 exercises (indices 0-49).
   The library shows a written form cue under every exercise; in English mode they were still
   Arabic. This is batch 1 of the translation, applied to the data (EX[i][5]) so every card,
   the workout view and the media caption all show the same English text. */
(function () {
  'use strict';
  if (window.__pumpCues209) return; window.__pumpCues209 = 1;

  var FROM = 0;
  var EN = [
    'Back flat on the bench. Lower the bar to your chest and press it up, feet planted.',
    'Bench at a slight incline. Press the dumbbells up and bring them together without clanging.',
    'Bar behind your shoulders. Sit down and back up, back straight and knees tracking your toes.',
    'Back straight, bar close to your legs. Push the floor away with your legs until you stand tall.',
    'Knees slightly bent. Push your hips back and slide the bar down your legs until you feel the hamstrings stretch.',
    'Hinge with a straight back. Pull the bar to your stomach and squeeze your shoulder blades.',
    'Press the dumbbells overhead without arching your lower back, then lower them under control.',
    'Elbow pinned to your side. Lift with the forearm only, no body swing.',
    'Elbow stays up. Lower the dumbbell toward your forehead slowly and press back up.',
    'Lie on the bench with a dumbbell over each side of your chest. Lower until you feel the stretch, then press up.',
    'Bench at 30-45 degrees. Lower the bar to your upper chest and press, shoulder blades pinned back.',
    'On an incline bench with the dumbbells over your chest, elbows slightly bent. Open until you feel the stretch, then squeeze back.',
    'Standing with the cable behind you at chest height. Press both handles forward and together, then return slowly.',
    'Lying on a bench with the cables at your sides. Open your arms almost straight to chest level, then squeeze back in.',
    'Hands on the bench edge behind you, legs out front. Lower until your elbows reach 90 degrees and press up.',
    'Seated at the pulldown, wide grip. Pull until the bar nears your upper chest, then return slowly.',
    'Seated tall. Pull the handle to your stomach and squeeze your shoulder blades, no leaning back.',
    'Hinge forward from the hips with a straight back, dumbbells hanging. Row them to your stomach and lower slowly.',
    'Hinge forward with the bar in your hands. Row it to your stomach with the shoulder blades squeezed, lower with control.',
    'Chest supported on an incline bench, dumbbell in hand. Row toward your hip and squeeze the shoulder blade.',
    'Seated at the row machine, chest on the pad. Pull the handle to your stomach and return without letting the weight drop.',
    'Bar on pins at about knee height. Pull with a straight back like a deadlift, without lowering to the floor.',
    'Standing with the bar at your shoulders. Press overhead until your arms lock out, then lower to your shoulders.',
    'Seated with your back supported. Press the dumbbells up from shoulder height and bring them together gently.',
    'Seated with dumbbells at your shoulders, palms facing you. Rotate and press overhead, then follow the same path down.',
    'Standing with the dumbbells in front of your thighs. Raise an almost straight arm to shoulder height and lower slowly.',
    'Standing beside the cable. Raise your arm out to shoulder height, lower slowly, then switch sides.',
    'Seated with your back on the pad. Press the handles up without slamming the elbows into lockout.',
    'Standing with a close grip on the low bar. Pull up toward your chin with your elbows high, then lower.',
    'Standing with the bar in your hands. Lift with the elbows only, no swinging.',
    'On an incline bench with your arm hanging back. Curl the dumbbell with the elbow fixed and lower slowly.',
    'Standing at the low cable. Curl the handle with the elbow pinned to your side and lower slowly.',
    'Seated on the machine with your arm on the pad. Curl until the forearm nears your shoulder, then lower.',
    'Standing at the cable with the elbow at your side. Extend the arm fully down and return slowly.',
    'Lying on the bench with the bar over your forehead. Extend the elbows only and return slowly.',
    'Standing or seated with the dumbbell behind your head, elbow up. Extend the elbow and return slowly.',
    'Hands on the bench edge behind you. Lower with the elbows back to 90 degrees, then press up.',
    'Bar in front on your shoulders, elbows up. Squat deep with your chest lifted.',
    'On the machine with your back against the pad. Lower until your knees near 90 degrees and drive through the heels.',
    'Standing with the dumbbells in front of your thighs. Push your hips back with a straight back until you feel the hamstring stretch, then return.',
    'Put one foot on a box or step. Drive up with the top leg without pushing off the other foot.',
    'Upper back on the bench, bar over your hips. Lift your hips and squeeze the glutes for a second.',
    'Standing on the machine with the balls of your feet on the platform. Rise to the top, squeeze, and lower slowly.',
    'Seated with the knees bent. Raise your heels, squeeze the calves, and lower slowly.',
    'A dumbbell in each hand. Step out wide, lower until the back knee nears the floor, then drive forward.',
    'Kneeling in front of the cable with the rope beside your head. Crunch your abs down without pulling with the neck.',
    'Seated on the machine holding the handle. Crunch forward under control and return without letting the weight drop.',
    'Grip the wheel on your knees. Roll forward with your abs braced until you feel the stretch, then roll back on the same path.',
    'Head down, feet anchored. Lower the bar to mid-chest and press it up.',
    'Decline bench. Press the dumbbells from mid-chest upward and return under control.'
  ];

  function isEN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }

  var pairs = null;
  function apply() {
    if (!isEN()) return 0;
    var EX = window.EX;
    if (!EX || !EX.length) return 0;
    if (!pairs) {
      pairs = [];
      for (var i = 0; i < EN.length; i++) {
        var j = FROM + i;
        if (EX[j] && EX[j][5] && EX[j][5] !== EN[i]) pairs.push([EX[j][5], EN[i]]);
      }
    }
    var n = 0;
    for (var k = 0; k < EN.length; k++) {
      var idx = FROM + k;
      if (!EX[idx]) continue;
      if (EX[idx][5] !== EN[k]) { EX[idx][5] = EN[k]; n++; }
    }
    return n;
  }

  function sweep() {
    if (!isEN() || !pairs) return;
    var map = {};
    for (var i = 0; i < pairs.length; i++) map[pairs[i][0]] = pairs[i][1];
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), nd;
    while ((nd = w.nextNode())) {
      var p = nd.parentElement;
      if (p && (/^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.tagName) || p.closest('[data-pump-verbatim]'))) continue;
      var t = (nd.nodeValue || '').trim();
      if (!t || !map[t]) continue;
      nd.nodeValue = nd.nodeValue.replace(t, map[t]);
    }
  }

  function boot() {
    apply(); sweep();
    setTimeout(function () { apply(); sweep(); }, 700);
    setTimeout(function () { apply(); sweep(); }, 2200);
    setTimeout(function () { apply(); sweep(); }, 4200);
    try { new MutationObserver(function () { sweep(); }).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  window.PUMP_CUES_EN = { batch: 1, from: FROM, count: EN.length };
})();
