/* v207-ex-names-en.js — English names for all 195 exercises, by index.
   The old i18n pass swapped words inside Arabic names ("تجديف bar"), which produced broken titles.
   This replaces each exercise name with a proper English one when the app is in English mode, and
   keeps the training entries (EXD) in step, so nothing is left half-translated. */
(function () {
  'use strict';
  if (window.__pumpExNames207) return; window.__pumpExNames207 = 1;

  var EN = [
    'Barbell Bench Press', 'Incline Dumbbell Press', 'Barbell Back Squat', 'Barbell Deadlift',
    'Romanian Deadlift', 'Barbell Row', 'Dumbbell Shoulder Press', 'Dumbbell Curl',
    'Lying Dumbbell Triceps Extension', 'Dumbbell Bench Press', 'Incline Barbell Bench Press', 'Incline Dumbbell Fly',
    'Standing Cable Chest Press', 'Flat Cable Fly', 'Bench Dips', 'Wide-Grip Lat Pulldown',
    'Seated Cable Row', 'Two-Arm Dumbbell Row', 'Bent-Over Barbell Row', 'Bench-Supported Dumbbell Row',
    'Machine Row', 'Rack Pull', 'Barbell Shoulder Press', 'Seated Dumbbell Shoulder Press',
    'Arnold Press', 'Front Raise', 'Single-Arm Lateral Raise', 'Machine Shoulder Press',
    'Cable Upright Row', 'Barbell Curl', 'Incline Bench Curl', 'Cable Curl',
    'Machine Curl', 'Cable Rope Pushdown', 'Barbell French Press', 'Overhead Dumbbell Triceps Extension',
    'Triceps Dips', 'Barbell Front Squat', 'Hack Squat', 'Dumbbell Romanian Deadlift',
    'Dumbbell Step-Up', 'Barbell Glute Bridge', 'Standing Calf Raise (Machine)', 'Seated Calf Raise',
    'Dumbbell Walking Lunge', 'Cable Crunch', 'Machine Crunch', 'Ab Wheel Rollout',
    'Decline Bench Press', 'Decline Dumbbell Press', 'Floor Dumbbell Press', 'Neutral-Grip Dumbbell Press',
    'Decline Dumbbell Fly', 'Floor Dumbbell Fly', 'Reverse-Grip Bench Press', 'Paused Bench Press',
    'Smith Machine Bench Press', 'Smith Machine Incline Press', 'Machine Chest Press', 'Pec Deck Fly',
    'High-to-Low Cable Fly', 'Low-to-High Cable Fly', 'Close-Grip Bench Press', 'Close-Grip Incline Bench Press',
    'Close-Grip Dumbbell Press', 'Sumo Deadlift', 'Underhand Barbell Row', 'Pendlay Row',
    'T-Bar (Landmine) Row', 'Seal Row', 'Dumbbell Deadlift', 'Meadows Row',
    'Dumbbell Pullover', 'Close-Grip Lat Pulldown', 'Reverse-Grip Lat Pulldown', 'Wide-Grip Seated Cable Row',
    'Straight-Arm Pulldown', 'Neutral-Grip Machine Pulldown', 'Assisted Pull-Up', 'Wide-Grip Barbell Row',
    'Single-Arm Cable Lateral Raise', 'Seated Barbell Shoulder Press', 'Barbell Upright Row', 'Behind-the-Neck Press',
    'Dumbbell Upright Row', 'Push Press', 'Barbell Z-Press', 'Dumbbell Z-Press',
    'Single-Arm Dumbbell Shoulder Press', "Farmer's Carry", 'Face Pull', 'Machine Lateral Raise',
    'EZ-Bar Curl', 'Wide-Grip Barbell Curl', 'Close-Grip Barbell Curl', 'Reverse Barbell Curl',
    'Alternating Dumbbell Curl', 'Incline Dumbbell Curl', 'Hammer Curl', 'Concentration Curl',
    'Barbell Preacher Curl', 'Dumbbell Preacher Curl', 'Cable Rope Hammer Curl', 'Barbell Wrist Curl',
    'Reverse Barbell Wrist Curl', 'Dumbbell Wrist Curl', 'EZ-Bar Skull Crusher', 'Overhead Barbell Triceps Extension',
    'Overhead Dumbbell Triceps Extension (Two-Arm)', 'Single-Arm Overhead Triceps Extension', 'JM Press', 'Tate Press',
    'Barbell Triceps Pushdown', 'Reverse-Grip Triceps Pushdown', 'Assisted Dips', 'Barbell Lunge',
    'Barbell Reverse Lunge', 'Dumbbell Reverse Lunge', 'Dumbbell Lateral Lunge', 'Dumbbell Sumo Squat',
    'Box Squat', 'Paused Squat', 'Zercher Squat', 'Barbell Hack Squat',
    'Smith Machine Squat', 'Smith Machine Lunge', 'Smith Machine Romanian Deadlift', 'Dumbbell Glute Bridge',
    'Dumbbell Hip Thrust', 'Single-Leg Deadlift', 'Barbell Standing Calf Raise', 'Dumbbell Standing Calf Raise',
    'Leg Extension', 'Seated Leg Curl', 'Hip Abduction Machine', 'Hip Adduction Machine',
    'Standing Cable Hip Abduction', 'Barbell Rollout', 'Landmine Twist', 'Single-Arm Landmine Twist',
    'Dumbbell Leg Raise', 'High-to-Low Cable Woodchop', 'Low-to-High Cable Woodchop', 'Dumbbell Pullover (Flat)',
    'Triceps Kickback', 'Dumbbell Step-Up (Box)', 'Bulgarian Split Squat', 'Good Morning',
    'Stiff-Leg Deadlift', 'Goblet Squat', 'Cable Upright Row (Rope)', 'Rope Triceps Pushdown',
    'Overhead Cable Triceps Extension', 'Cable Bar Curl', 'Machine Shoulder Press (Plate-Loaded)', 'Wide-Grip Machine Pulldown',
    'Seated Machine Row', 'Standing Calf Raise Machine', 'Seated Calf Raise Machine', 'Ab Crunch Machine',
    'Seated Smith Machine Shoulder Press', 'Incline Dumbbell Fly (Bench)', 'Two-Arm Cable Lateral Raise', 'Close-Grip Seated Cable Row',
    'Standing Cable Chest Press (Low)', 'Seated Dumbbell Calf Raise', 'Dumbbell RDL', 'Lying Dumbbell Skull Crusher',
    'Dumbbell Crunch', 'Dumbbell Walking Lunge (Long Stride)', 'Flat Bench Press', 'Incline Bench Press',
    'Flat Dumbbell Press', 'Incline Dumbbell Bench Press', 'Incline Fly', 'Deadlift',
    'Incline Bench-Supported Dumbbell Row', 'Two-Dumbbell Row', 'Standing Barbell Overhead Press', 'Seated Dumbbell Press',
    'Bent-Over Rear Delt Raise', 'Straight-Bar Curl', 'Standing Dumbbell Curl', 'Back Squat',
    'Front Squat', 'Lat Pulldown (Wide Grip)', 'Leg Press', 'Flat Dumbbell Fly',
    'One-Arm Dumbbell Row', 'Dumbbell Lunge', 'Barbell Hip Thrust', 'Lateral Raise',
    'Dumbbell Rear Delt Raise', 'Weighted Crunch', 'Russian Twist'
  ];

  function isEN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }

  var pairs = null; // [[arabicName, englishName], ...]

  function apply() {
    if (!isEN()) return 0;
    var EX = window.EX, EXD = window.EXD;
    if (!EX || EX.length !== EN.length) return 0;
    if (!pairs) {
      pairs = [];
      for (var i = 0; i < EX.length; i++) if (EX[i] && EX[i][0] && EX[i][0] !== EN[i]) pairs.push([EX[i][0], EN[i]]);
    }
    var n = 0;
    for (var j = 0; j < EX.length; j++) {
      if (!EX[j]) continue;
      if (EX[j][0] !== EN[j]) { EX[j][0] = EN[j]; n++; }
    }
    if (window.PUMP_WORKOUT) window.PUMP_WORKOUT.apply();
    return n;
  }

  function sweep() {
    if (!isEN() || !pairs) return;
    var map = {};
    for (var i = 0; i < pairs.length; i++) map[pairs[i][0]] = pairs[i][1];
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), nd;
    while ((nd = w.nextNode())) {
      var p = nd.parentElement;
      if (p && (/^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.tagName) || p.closest('[data-pump-verbatim], [data-pump-workout-id]'))) continue;
      var t = (nd.nodeValue || '').trim();
      if (!t || !map[t]) continue;
      nd.nodeValue = nd.nodeValue.replace(t, map[t]);
    }
    var els = document.querySelectorAll('[aria-label],[title]');
    for (var e = 0; e < els.length; e++) {
      if (els[e].closest('[data-pump-verbatim]')) continue;
      ['aria-label', 'title'].forEach(function (a) {
        var v = els[e].getAttribute(a);
        if (v && map[v.trim()]) els[e].setAttribute(a, map[v.trim()]);
      });
    }
  }

  function boot() {
    apply(); sweep();
    setTimeout(function () { apply(); sweep(); }, 700);
    setTimeout(function () { apply(); sweep(); }, 2000);
    setTimeout(function () { apply(); sweep(); }, 4000);
    try { new MutationObserver(function () { sweep(); }).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  window.PUMP_EX_NAMES = { en: EN, apply: apply };
})();
