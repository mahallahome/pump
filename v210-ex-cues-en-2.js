/* v210-ex-cues-en-2.js — English form cues, batch 2 (indices 50-99).
   Same mechanism as batch 1: the text is written into EX[i][5] in English mode so every
   card, the workout view and the media caption show the same English cue. */
(function () {
  'use strict';
  if (window.__pumpCues210) return; window.__pumpCues210 = 1;

  var FROM = 50;
  var EN = [
    "Flat on the floor with your elbows touching down at the bottom. Press up and lower slowly.",
    "Palms facing each other. Press the dumbbells up without twisting your wrists.",
    "Bench at a decline. Open the dumbbells out to your sides with a slight elbow bend, then bring them back together.",
    "Lying on the floor. Open the dumbbells until your elbows near the floor, then bring them back.",
    "Underhand grip. Lower the bar to your chest gently and press, using a lighter weight than usual.",
    "Pause the bar on your chest for a second while braced, then press it.",
    "The bar runs on a fixed track. Lower it to your chest and press.",
    "Bench at an incline. Lower the bar to your upper chest and press.",
    "Set the seat so the handles sit at chest height. Press forward and return under control.",
    "Bring the handles together in front of your chest and open back slowly without flaring your elbows.",
    "Pull both handles down and in front of your chest.",
    "Pull from low to high and bring the handles together in front of your chest without shrugging.",
    "Grip shoulder width with your elbows close to your body. Lower the bar to your chest and press with the triceps.",
    "Incline bench with a close grip. Lower to your upper chest and press with the triceps.",
    "Dumbbells pressed together. Lower them to your chest and press with the triceps.",
    "Wide stance with your fingers inside the bar. Push the floor away and lift with a straight back.",
    "Underhand grip at shoulder width. Pull the bar to your stomach and squeeze your shoulder blades.",
    "Body close to horizontal. Pull the bar from the floor to your stomach every rep and set it back down.",
    "Bar in the landmine. Pull toward your chest without lifting your body.",
    "Your body braced on the bench. Pull the bar to your stomach without moving your torso.",
    "Dumbbells beside your legs. Push the floor away and lift with a straight back.",
    "Landmine bar in one hand. Pull toward your waist with the elbow close to your body.",
    "Lying with the dumbbell over your chest. Lower it behind your head and back, feeling the stretch in your back.",
    "Close grip. Pull toward your chest and squeeze your shoulder blades.",
    "Underhand grip. Pull toward your chest and keep your back straight.",
    "Pull toward your lower chest with your elbows flared slightly out.",
    "Arms straight. Pull the bar down to your thighs and feel the stretch in your back.",
    "Palms facing each other. Pull toward your chest and squeeze your shoulder blades.",
    "Pull yourself up until your chin nears the bar, using as much assistance as you need.",
    "Grip wider than your shoulders. Pull the bar to your upper chest and squeeze your shoulder blades at the top.",
    "Handle in one hand. Raise it out to your side to shoulder height with a nearly straight arm, then lower slowly.",
    "Seated on a bench with your back supported. Press the bar overhead and lower it to your chin.",
    "Grip at shoulder width. Pull the bar up to mid-chest with your elbows above your wrists.",
    "Lower the bar behind your head gently and press it up. Skip this one if it pinches your shoulder.",
    "Pull the dumbbells up toward your chin with your elbows above your wrists.",
    "Dip slightly with your knees and drive the bar up with momentum from your legs.",
    "Seated on the floor with your legs straight. Press the bar up without arching your back.",
    "Seated on the floor. Press the dumbbells up without arching your back.",
    "Press one dumbbell up while bracing your abs, without leaning sideways.",
    "Heavy dumbbell in each hand. Walk with a straight back and no leaning.",
    "Pull the rope toward your face with your elbows high and squeeze your shoulder blades.",
    "Raise the pads out to your sides to shoulder height and lower slowly.",
    "Hold the EZ bar at its angled grips. Curl up and lower slowly.",
    "Grip wider than your shoulders. Curl the bar up slowly without swinging your torso.",
    "Grip narrower than your shoulders. Curl the bar with your elbows pinned to your sides.",
    "Overhand grip. Lift the bar with the back of your forearms without twisting your wrists.",
    "Alternate arms, one at a time. Lower one before the other goes up.",
    "Seated on an incline bench with your arm hanging back. Curl the dumbbells up.",
    "Palms facing each other throughout. Raise and lower slowly.",
    "Elbow braced against your leg. Curl the dumbbell without moving your arm."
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

  window.PUMP_CUES_EN = { batch: 2, from: FROM, count: EN.length };
})();
