/* v211-ex-cues-en-3.js — English form cues, batch 3 (indices 100-149).
   Same mechanism as batch 1: the text is written into EX[i][5] in English mode so every
   card, the workout view and the media caption show the same English cue. */
(function () {
  'use strict';
  if (window.__pumpCues211) return; window.__pumpCues211 = 1;

  var FROM = 100;
  var EN = [
    "Elbow braced on the preacher pad. Curl the bar without lifting your elbow.",
    "Arm on the preacher pad. Curl the dumbbell up and lower it slowly.",
    "Palms facing each other. Pull the rope up slowly without twisting your body.",
    "Forearm braced on your leg. Lift the bar with your wrist only.",
    "Overhand grip. Lift the bar with your wrists, slowly.",
    "Only your wrist moves. Curl the dumbbell up and lower it slowly.",
    "Lying with the bar over your chest. Lower it toward your forehead with fixed elbows and press with the triceps.",
    "Bar behind your head with your elbows high. Straighten your arms and lower under control.",
    "One dumbbell overhead. Lower it behind your head with fixed elbows and press it up.",
    "One dumbbell behind your head. Straighten your arm overhead with your elbow fixed.",
    "Bar lowered toward your neck with bent elbows. Press with the triceps without flaring your elbows.",
    "Dumbbells over your chest with elbows out. Press up without twisting your wrists.",
    "Elbow pinned at your side. Straighten your arm down and back up under control.",
    "Overhand grip. Straighten your arm down with a fixed elbow.",
    "Lower until your elbows reach 90 degrees and press up with as much assistance as you need.",
    "Bar on your shoulders. Step forward and lower until your back knee nears the floor.",
    "Step back and lower until your front knee reaches 90 degrees.",
    "Step back slowly and return, keeping your chest up.",
    "Step out to the side and lower, then push through the leg that moved.",
    "Wide stance with the dumbbell in front of you. Squat down and push the floor away.",
    "Lower until you sit on the box under control, then stand back up.",
    "Hold the bottom for two seconds while braced, then stand up.",
    "Bar in the crook of your elbows. Squat with a straight back and your chest up.",
    "Bar behind your legs. Squat down with a straight back and push the floor away.",
    "Feet slightly forward. Squat down and push the floor away.",
    "Step forward and lower, with the bar on a fixed track.",
    "Push your hips back with a straight back until you feel a stretch behind your thighs.",
    "On your back with the dumbbell on your hips. Lift your hips and squeeze your glutes at the top.",
    "Back on the bench with the dumbbell on your hips. Lift your hips and squeeze your glutes.",
    "Standing on one leg. Lower the dumbbell and extend the other leg back.",
    "Bar on your shoulders. Rise onto your toes and squeeze your calves at the top.",
    "Dumbbell in one hand. Rise onto your toes and lower slowly.",
    "Straighten your leg up and squeeze the front of your thigh, then lower under control.",
    "Pull your heel down and squeeze the back of your thigh, then lower slowly.",
    "Open your leg out and squeeze the outer glute, then return slowly.",
    "Bring your leg in slowly and return.",
    "Attach the cable to your ankle and raise your leg out with a still body.",
    "On your knees with the bar in front of you. Extend your body forward without arching your lower back.",
    "Bar in the landmine. Rotate your torso side to side without yanking your lower back.",
    "Bar anchored in the floor. Hold its end with one hand and rotate to the side without moving your legs.",
    "Dumbbell between your feet. Lift your legs up slowly without swinging.",
    "Rotate your torso from high to low with a straight arm without twisting your lower back.",
    "Pull from low to high with a straight arm and rotate slowly.",
    "Lying on the bench with the dumbbell over your chest. Lower it behind your head through a comfortable range and back.",
    "Lean forward with your elbow fixed at your side. Straighten your arm back and return under control.",
    "Step up onto a fixed box by pushing through the top leg, then lower under control.",
    "Back foot on a bench. Lower through the front leg until your thigh is parallel to the floor.",
    "Bar on your shoulders. Hinge forward with your legs still, then come back up.",
    "Legs nearly straight. Slide the bar down your leg with a straight back.",
    "Dumbbell at your chest. Squat down between your legs and push the floor away."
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

  window.PUMP_CUES_EN = { batch: 3, from: FROM, count: EN.length };
})();
