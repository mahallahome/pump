/* v212-ex-cues-en-4.js — English form cues, batch 4 (indices 150-199).
   Same mechanism as batch 1: the text is written into EX[i][5] in English mode so every
   card, the workout view and the media caption show the same English cue. */
(function () {
  'use strict';
  if (window.__pumpCues212) return; window.__pumpCues212 = 1;

  var FROM = 150;
  var EN = [
    "Bar low, pull up to your upper chest with your elbows high, and lower under control.",
    "Elbows fixed at your sides, straighten your arms and spread the rope at the bottom.",
    "Rope behind your head with your elbows up, straighten your arms and return slowly.",
    "Stand back from the machine, curl the bar with fixed elbows and lower under control.",
    "Set the seat so the handles sit at shoulder height, press up and lower slowly.",
    "Pull the bar to your collarbone with your chest open, and return under control.",
    "Chest against the pad, pull the handles to your body and squeeze your shoulder blades.",
    "Stand on the balls of your feet, rise to the top and lower slowly.",
    "Knees bent at 90 degrees, rise and lower under control.",
    "Back against the pad, brace your abs and curl your torso up slowly.",
    "Bar on a fixed track, lower it to your chin and press up.",
    "On an incline bench with a slight, fixed elbow bend, open until you feel the stretch in your chest and return under control.",
    "Handles in front of your thighs, raise them out to shoulder height and lower them slowly.",
    "Close grip, pull to your stomach while your body stays still.",
    "One step forward, press the handles in front of you and return under control.",
    "Dumbbell on your knee, rise on your calf and lower slowly.",
    "Dumbbells in front of your thighs, lower with a straight back and return by driving your hips forward.",
    "Lie down, lower the dumbbells beside your head and straighten your elbows.",
    "Dumbbell on your chest, lift your shoulders off the floor and squeeze your abs.",
    "Long step, lower until your back knee comes close to the floor and keep stepping.",
    "Back supported on the bench with your feet planted. Lower the bar to mid-chest and press it up.",
    "Bench at 30-45 degrees. Lower the bar to your upper chest and press without shrugging.",
    "A dumbbell in each hand. Lower beside your chest and press up without clanging them.",
    "Incline bench, dumbbells start at your upper chest, press up while bracing your abs.",
    "Slight fixed elbow bend. Open until you feel the stretch in your chest and return under control.",
    "Bar close to your legs, back straight and abs braced. Lift by pushing the floor away, not by pulling with your back.",
    "Chest on the incline bench so your back is protected. Pull the dumbbell toward your waist.",
    "Hinge slightly at the waist, pull the dumbbells to your stomach and squeeze your shoulder blades at the top.",
    "Abs braced and no leaning back. Press the bar up until your arms lock out.",
    "Seated with your back supported. Press the dumbbells up without letting them touch.",
    "Hinge forward slightly and raise the dumbbells to your sides with a nearly straight arm to shoulder height.",
    "Elbows fixed at your sides. Curl the bar without swinging your torso.",
    "One arm at a time, rotate your palm up as you lift so you feel the biceps more.",
    "Bar on your upper back. Squat until your thigh is parallel to the floor with a straight back.",
    "Bar in front on your shoulders. Squat down upright with a straight back, which hits the front thigh more.",
    "Wide grip, pull the bar to your upper chest without leaning back.",
    "Seated in the machine with your feet shoulder width on the platform. Lower the weight slowly until your knees near your chest, then push through your heels without locking your knees.",
    "Lying on the bench with your chest open. Open the dumbbells to your sides with a nearly straight arm and bring them back over your chest.",
    "Hand and knee braced on the bench with a straight back. Pull the dumbbell to your hip without twisting your body.",
    "Step one foot forward and lower until your back knee nears the floor. Push through the front leg and return.",
    "Back on the bench with the bar on your hips. Lift your hips and squeeze your glutes for a second at the top.",
    "Slight elbow bend. Raise the dumbbells out to shoulder height and lower them slowly.",
    "Bent forward a step with a straight back. Raise the dumbbells to your sides to shoulder height while squeezing your shoulder blades.",
    "Dumbbell on your chest. Lift your shoulders off the floor and squeeze your abs without pulling on your neck.",
    "Seated leaning back with your legs raised. Rotate the dumbbell side to side slowly and under control.",
    "Back supported on the bench with your feet planted. Lower the bar to mid-chest and press it up.",
    "Bench at 30-45 degrees. Lower the bar to your upper chest and press without shrugging.",
    "A dumbbell in each hand. Lower beside your chest and press up without clanging them.",
    "Incline bench, dumbbells start at your upper chest, press up while bracing your abs.",
    "Slight fixed elbow bend. Open until you feel the stretch in your chest and return under control."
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

  window.PUMP_CUES_EN = { batch: 4, from: FROM, count: EN.length };
})();
