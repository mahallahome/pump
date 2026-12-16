/* v45-smart.js — الاقتراحات الذكية (smart coaching layer, client-side)
   1) Trend-aware weight suggestions: wraps the native sg() so suggestions
      learn from the last sessions, not only the last one.
   2) Smart nutrition: weight-trend vs goal -> proposes a calorie adjustment
      the user applies with one tap (observation tone + specialist note).
   3) Plateau swaps: stuck exercise -> concrete alternatives from the app's
      own library; one-tap swap inside a custom plan.
   Section v19 "مساعد التمرين الذكي 🧠", PRO-gated via the standard pattern.
   No AI branding: Arabic copy says اقتراحات ذكية / مساعد التمرين الذكي. */
(function () {
  'use strict';
  function L(ar, en) { return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar; }
  var KEY = 'gymawi_smart';

  function smartLoad() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function smartSave(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }

  /* ---------- 1) trend-aware sg() ---------- */
  if (typeof sg === 'function' && typeof EXD !== 'undefined') {
    var _sg = sg;
    sg = function (id) {
      var base = _sg(id);
      try {
        var def = EXD[id];
        if (!def) return base;
        var h = (typeof HIST !== 'undefined' && HIST[id]) || [];
        if (h.length < 2) return base;
        var last = h[h.length - 1], prev = h[h.length - 2];
        var rmin = def[2], rmax = def[3], inc = def[4];
        /* inconsistency: hit the top once but the session before was weak */
        if (last.r >= rmax && prev.r < rmin) {
          return { w: last.w, t: L('وصلت لأعلى تكرارات بس المرة اللي فاتت كانت أضعف. ثبّت على ', 'You hit the top reps but the session before was weak. Hold at ') + last.w +
            L(' كجم لحد ما توصل ' + rmax + ' تكرار مرتين ورا بعض، وبعدين زوّد.', ' kg until you hit ' + rmax + ' reps twice in a row, then go up.') };
        }
        /* decline: reps dropping two sessions in a row at the same/heavier weight */
        if (h.length >= 3) {
          var p2 = h[h.length - 3];
          if (last.r < rmin && last.r < prev.r && prev.r <= p2.r && last.w >= p2.w) {
            var down = Math.max(0, Math.round((last.w - inc) * 2) / 2);
            return { w: down, t: L('التكرارات بتنزل آخر جلسات. قلّل لـ ', 'Reps have been dropping lately. Deload to ') + down +
              L(' كجم وابني تاني بفورم نضيف — دي خطوة لقدام مش لورا.', ' kg and build back up with clean form — a step forward, not back.') };
          }
        }
        /* consistency note when the original already suggests going up */
        if (last.r >= rmax && prev.r >= rmax - 1) {
          base.t = base.t + L(' (ثابت على القمة جلستين ورا بعض 💪)', ' (top of the range two sessions running 💪)');
        }
      } catch (e) {}
      return base;
    };
  }

  /* ---------- 2) smart nutrition ---------- */
  function nutriState() {
    try {
      if (typeof plWeightCheck !== 'function') return null;
      var wc = plWeightCheck();
      if (!wc) return null;
      if (wc.state === 'stale') return { kind: 'stale' };
      if (wc.state === 'ok') return { kind: 'ok', goal: wc.kind, diff: wc.diff };
      if (wc.state === 'plateau') return { kind: 'plateau', goal: wc.kind, diff: wc.diff };
    } catch (e) {}
    return null;
  }

  function applyAdj(adj) {
    /* adjust stored targets directly; carbs absorb the calorie change */
    try {
      var g = JSON.parse(localStorage.getItem('gymawi') || 'null');
      if (!g || !g.T) return false;
      /* revert any previous adjustment first */
      var prev = smartLoad().calAdj || 0;
      var baseCal = g.T.cal - prev;
      g.T.cal = Math.max(1200, Math.round((baseCal + adj) / 10) * 10);
      g.T.carb = Math.max(0, Math.round(g.T.carb + (adj - prev) / 4));
      localStorage.setItem('gymawi', JSON.stringify(g));
      if (typeof T !== 'undefined' && T) T = g.T;
      var s = smartLoad(); s.calAdj = g.T.cal - baseCal; s.since = new Date().toISOString().slice(0, 10);
      smartSave(s);
      if (typeof draw === 'function') draw();
      return true;
    } catch (e) { return false; }
  }

  window.smApply = function (adj) {
    if (applyAdj(adj)) smDraw();
  };
  window.smRevert = function () {
    var s = smartLoad();
    if (s.calAdj) {
      /* rebuild the plan from the original profile to restore exact targets */
      s.calAdj = 0; smartSave(s);
      try {
        var g = JSON.parse(localStorage.getItem('gymawi') || 'null');
        if (g) { localStorage.removeItem('gymawi'); if (typeof build === 'function') build(); }
      } catch (e) {}
    }
    smDraw();
  };

  /* ---------- 3) plateau swaps ---------- */
  function exByName(name) {
    try {
      for (var id in EXD) if (EXD[id][0] === name) return id;
    } catch (e) {}
    return null;
  }
  function alternatives(name) {
    var id = exByName(name), out = [];
    if (!id) return out;
    var firstTag = (EXD[id][5] || '').split('+')[0].trim();
    try {
      for (var oid in EXD) {
        if (oid === id) continue;
        var tag = EXD[oid][5] || '';
        if (tag.indexOf(firstTag) >= 0) out.push({ id: oid, name: EXD[oid][0], tag: tag, an: (typeof MAPX !== 'undefined' && MAPX[oid] != null) });
      }
    } catch (e) {}
    out.sort(function (a, b) { return (b.an ? 1 : 0) - (a.an ? 1 : 0); });
    return out.slice(0, 3);
  }
  function inCustomPlan(id) {
    try {
      var c = JSON.parse(localStorage.getItem('gymawi_custom') || 'null');
      if (!c || !c.days) return null;
      for (var d = 0; d < c.days.length; d++) {
        var i = c.days[d].indexOf(id);
        if (i >= 0) return { day: d, idx: i, plan: c };
      }
    } catch (e) {}
    return null;
  }
  window.smSwap = function (oldId, newId) {
    var loc = inCustomPlan(oldId);
    if (!loc) return;
    loc.plan.days[loc.day][loc.idx] = newId;
    try { localStorage.setItem('gymawi_custom', JSON.stringify(loc.plan)); } catch (e) {}
    try { if (typeof pbRegister === 'function') pbRegister(); if (typeof wkDraw === 'function') wkDraw(); } catch (e) {}
    smDraw();
  };

  /* ---------- section ---------- */
  window.smDraw = function () {
    var box = document.getElementById('smbox');
    if (!box) return;
    var s = smartLoad(), h = '<div class="card"><h2>' + L('مساعد التمرين الذكي', 'Your smart coach') + ' 🧠</h2>' +
      '<p class="mute" style="font-size:13px">' +
      L('بيقرا سجلاتك وبيعدّل اقتراحاته كل ما تتمرن أكتر — من غير أي شغل منك.', 'It reads your logs and keeps tuning its suggestions the more you train — no work needed from you.') +
      '</p>';

    /* nutrition */
    h += '<div class="card" style="background:var(--soft)"><h2 style="font-size:16px">' + L('تغذيتك على مقاس تقدمك', 'Nutrition tuned to your progress') + ' 🍽</h2>';
    var ns = nutriState();
    if (s.calAdj) {
      h += '<p>' + L('التعديل الذكي شغال: سعراتك اتظبطت بـ ', 'Smart adjustment active: your calories were tuned by ') +
        '<b>' + (s.calAdj > 0 ? '+' : '') + s.calAdj + '</b> ' + L('سعر من ', ' kcal since ') + (s.since || '') + '.</p>' +
        '<p class="mute" style="font-size:13px">' + L('تابع وزنك أسبوعين، ولو الاتجاه اتظبط سيبه شغال.', 'Track your weight for two weeks; if the trend is back on track, keep it.') + '</p>' +
        '<button class="btn out" onclick="smRevert()">' + L('ارجع للحساب الأصلي', 'Back to the original targets') + '</button>';
    } else if (!ns) {
      h += '<p class="mute">' + L('سجّل وزنك بانتظام أسبوعين على الأقل وهنا هتلاقي اقتراح السعرات المناسب لهدفك.', 'Log your weight regularly for at least two weeks and your calorie suggestion will appear here.') + '</p>';
    } else if (ns.kind === 'stale') {
      h += '<p class="mute">' + L('وزنك متسجلش من فترة — سجّل وزنك الحالي عشان أظبط حساباتي.', 'Your weight log is stale — log your current weight so I can tune my numbers.') + '</p>';
    } else if (ns.kind === 'ok') {
      h += '<p>✅ ' + (ns.goal === 'cut'
        ? L('وزنك بينزل بالمعدل المطلوب للتنشيف (', 'Your weight is dropping at the right pace for your cut (')
        : L('وزنك بيزيد بالمعدل المطلوب للتضخيم (', 'Your weight is rising at the right pace for your bulk (')) +
        (ns.diff > 0 ? '+' : '') + (Math.round(ns.diff * 100) / 100) + L(' كجم في أسبوعين). مفيش تعديل محتاجينه — سعراتك مظبوطة.', ' kg over two weeks). No adjustment needed — your calories are on point.') + '</p>';
    } else if (ns.kind === 'plateau') {
      var adj = ns.goal === 'cut' ? -150 : 150;
      h += '<p>⚠️ ' + (ns.goal === 'cut'
        ? L('وزنك واقف عن نزول التنشيف من أسبوعين تقريبًا (', 'Your weight has stalled against your cut for about two weeks (')
        : L('وزنك مش بيزيد بالمعدل المطلوب للتضخيم من أسبوعين تقريبًا (', 'Your weight is not rising at the pace your bulk needs for about two weeks (')) +
        (ns.diff > 0 ? '+' : '') + (Math.round(ns.diff * 100) / 100) + ' ' + L('كجم).', 'kg).') + '</p>' +
        '<p>' + L('اقتراحي: ', 'My suggestion: ') + '<b>' + (adj > 0 ? '+' : '') + adj + ' ' + L('سعر يوميًا', 'kcal a day') + '</b>' +
        L(' (تعديل بسيط ومأمون، من الكارب أساسًا).', ' (a small, safe tweak, mostly from carbs).') + '</p>' +
        '<button class="btn" onclick="smApply(' + adj + ')">' + L('طبّق الاقتراح', 'Apply the suggestion') + '</button>' +
        '<p class="mute" style="font-size:12px;margin-top:8px">' +
        L('ده اقتراح مبني على أرقامك مش وصفة طبية — لو عندك حالة صحية أو محتاج خطة دقيقة، اسأل أخصائي تغذية.', 'This is a suggestion based on your numbers, not medical advice — if you have a condition or need a precise plan, ask a nutrition specialist.') +
        '</p>';
    }
    h += '</div>';

    /* plateau swaps */
    h += '<div class="card" style="background:var(--soft)"><h2 style="font-size:16px">' + L('تمارين واقفة؟ بدّلها', 'Stuck exercise? Swap it') + ' 🔄</h2>';
    var sc = null;
    try { if (typeof plStrengthCheck === 'function') sc = plStrengthCheck(); } catch (e) {}
    if (sc && sc.state === 'plateau' && sc.ex) {
      var oldId = exByName(sc.ex.name), alts = alternatives(sc.ex.name), loc = oldId && inCustomPlan(oldId);
      h += '<p>' + L('تمرين ', 'Exercise ') + '<b>' + sc.ex.name + '</b>' + L(' واقف عند نفس المستوى من ', ' has been flat for ') + sc.ex.sessions + L(' جلسات. تغيير الزاوية بيفك الثبات غالبًا:', ' sessions. A new angle usually breaks the plateau:') + '</p>';
      if (alts.length) {
        h += '<div style="display:flex;flex-direction:column;gap:8px">';
        alts.forEach(function (a) {
          h += '<div style="display:flex;align-items:center;gap:8px;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px">' +
            '<div style="flex:1"><b style="font-size:14px">' + a.name + '</b><br><small class="mute">' + a.tag + '</small></div>' +
            (loc ? '<button class="btn sm" style="flex:0 0 auto" onclick="smSwap(\'' + oldId + '\',\'' + a.id + '\')">' + L('بدّلها', 'Swap') + '</button>' : '') +
            '</div>';
        });
        h += '</div>' + (loc ? '' : '<p class="mute" style="font-size:12px;margin-top:6px">' + L('جرّب واحد منهم مكانها في تمرينك الجاي.', 'Try one of them in its place next workout.') + '</p>');
      } else h += '<p class="mute">' + L('مفيش بديل مباشر في المكتبة دلوقتي — غيّر نطاق التكرارات أو التمبو.', 'No direct alternative in the library yet — change the rep range or tempo.') + '</p>';
    } else if (sc && sc.state === 'ok') {
      h += '<p>✅ ' + L('كل تمارينك بتتقدم، مفيش ثبات محتاج تدخل.', 'All your lifts are moving — no plateau needs action.') + '</p>';
    } else {
      h += '<p class="mute">' + L('سجّل تمارينك ٤ جلسات على الأقل وأنا أقولك أول ما تمرين يقف.', 'Log at least 4 sessions and I will flag the first exercise that stalls.') + '</p>';
    }
    h += '</div>';

    /* weight-suggestion engine note */
    h += '<div class="card" style="background:var(--soft)"><h2 style="font-size:16px">' + L('اقتراح الأوزان اتطور', 'Weight suggestions leveled up') + ' 🏋️</h2>' +
      '<p class="mute" style="font-size:13px">' +
      L('اقتراحات الوزن في صفحة تمريني والتمرين المباشر بقت بتبص على آخر جلسات مش آخر جلسة بس: لو ثابت على أعلى تكرارات بتزودك، ولو التكرارات بتنزل بتقترح تخفيف ذكي ترجع تبني منه.', 'Weight suggestions in your workout tab and live mode now read your last sessions, not just the last one: consistent top reps get a raise, and a dropping trend gets a smart deload to rebuild from.') +
      '</p></div>';

    box.innerHTML = h + '</div>';
  };

  if (typeof tab === 'function') {
    var _tab = tab;
    tab = function (n) {
      _tab(n);
      var v = document.getElementById('v19');
      if (v) v.className = n === 19 ? '' : 'hide';
      var bm = document.getElementById('bm');
      if (n === 19 && bm) bm.className = 'on';
      if (n === 19) smDraw();
    };
  }
})();
