/* v213-ex-cues-en-5.js — English form cues, batch 5 (indices 200-210, the last English-catalogue rows).
   Same mechanism as batch 1: the text is written into EX[i][5] in English mode so every
   card, the workout view and the media caption show the same English cue. */
(function () {
  'use strict';
  if (window.__pumpCues213) return; window.__pumpCues213 = 1;

  var FROM = 200;
  var EN = [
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
    "Wide grip, pull the bar to your upper chest without leaning back."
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

  window.PUMP_CUES_EN = { batch: 5, from: FROM, count: EN.length };
})();
