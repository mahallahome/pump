/* v44-badges.js — الأوسمة والسلاسل (badges & streaks)
   Computed from existing log/progress data; unlock dates stored in
   gymawi_badges so newly-earned badges get a "جديد" highlight.
   Section v17, PRO-gated via the standard pattern. */
(function () {
  'use strict';
  function L(ar, en) { return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar; }
  var KEY = 'gymawi_badges';

  var css = document.createElement('style');
  css.textContent =
    '.bdgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}' +
    '.bd{background:var(--soft);border:1px solid var(--line);border-radius:14px;padding:12px 8px;text-align:center;position:relative}' +
    '.bd .ic{font-size:30px;line-height:1.2}' +
    '.bd b{display:block;font-size:13px;margin:4px 0 2px}' +
    '.bd small{color:var(--mute);font-size:11px;display:block}' +
    '.bd.lock{opacity:.55}' +
    '.bd .when{display:block;font-size:10.5px;color:var(--acc);margin-top:4px}' +
    '.bd .pr{height:5px;background:var(--card);border-radius:99px;margin-top:6px;overflow:hidden}' +
    '.bd .pr i{display:block;height:100%;background:var(--acc)}' +
    '.bd .new{position:absolute;top:6px;inset-inline-start:6px;background:var(--acc);color:var(--accfg);font-size:10px;font-weight:800;border-radius:99px;padding:1px 8px}' +
    '.bdstats{display:flex;gap:10px;margin:12px 0}' +
    '.bdstats>div{flex:1;background:var(--soft);border:1px solid var(--line);border-radius:12px;padding:12px 4px;text-align:center}' +
    '.bdstats b{display:block;font-size:20px}' +
    '.bdstats small{color:var(--mute);font-size:11px}';
  document.head.appendChild(css);

  function loadSeen() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function saveSeen(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }

  function allDays() { return wlDays(); }
  function totalSessions() { return allDays().length; }
  function totalVol() {
    var d = wlLoad(), v = 0;
    allDays().forEach(function (k) { v += wlDayVol(d[k]); });
    return Math.round(v);
  }
  function bestStreak() {
    var days = allDays(), best = 0, cur = 0, prev = null;
    days.forEach(function (k) {
      var t = new Date(k + 'T12:00:00').getTime();
      cur = (prev && Math.round((t - prev) / 864e5) === 1) ? cur + 1 : 1;
      if (cur > best) best = cur;
      prev = t;
    });
    return best;
  }
  function topOf(name) {
    var t = 0;
    wlExHist(name).forEach(function (h) { if (h.top > t) t = h.top; });
    return t;
  }
  function anyTopAtLeast(kg) {
    var found = 0, d = wlLoad();
    allDays().forEach(function (k) {
      d[k].forEach(function (ex) { ex.sets.forEach(function (s) { if (+s[0] >= kg) found = 1; }); });
    });
    return found;
  }
  function weightChange() {
    try {
      var p = JSON.parse(localStorage.getItem('gymawi_prog') || '{}');
      var w = (p.weight || []);
      if (w.length < 2) return 0;
      return Math.round((w[w.length - 1].kg - w[0].kg) * 10) / 10;
    } catch (e) { return 0; }
  }

  /* badge defs: id, icon, name, desc, unlocked(), progress() -> [cur, target] for locked */
  function defs() {
    var sess = totalSessions(), vol = totalVol(), st = wlStreak(), bs = bestStreak();
    var best = Math.max(st, bs);
    return [
      { id: 'first', ic: '🎯', n: L('أول حصة', 'First session'), d: L('سجلت أول تمرين ليك', 'You logged your first workout'),
        un: function () { return sess >= 1; }, pr: function () { return [sess, 1]; } },
      { id: 's5', ic: '💪', n: L('٥ حصص', '5 sessions'), d: L('خمس تمارين كاملين', 'Five full workouts'),
        un: function () { return sess >= 5; }, pr: function () { return [sess, 5]; } },
      { id: 's25', ic: '🏋️', n: L('٢٥ حصة', '25 sessions'), d: L('التزام حقيقي', 'Real commitment'),
        un: function () { return sess >= 25; }, pr: function () { return [sess, 25]; } },
      { id: 's100', ic: '👑', n: L('١٠٠ حصة', '100 sessions'), d: L('أسطورة الجيم', 'Gym legend'),
        un: function () { return sess >= 100; }, pr: function () { return [sess, 100]; } },
      { id: 'st3', ic: '🔥', n: L('سلسلة ٣ أيام', '3-day streak'), d: L('٣ أيام ورا بعض', '3 days in a row'),
        un: function () { return best >= 3; }, pr: function () { return [best, 3]; } },
      { id: 'st7', ic: '⚡', n: L('سلسلة ٧ أيام', '7-day streak'), d: L('أسبوع كامل متواصل', 'A full week non-stop'),
        un: function () { return best >= 7; }, pr: function () { return [best, 7]; } },
      { id: 'st30', ic: '🌟', n: L('سلسلة ٣٠ يوم', '30-day streak'), d: L('شهر كامل من غير فوات', 'A whole month, no misses'),
        un: function () { return best >= 30; }, pr: function () { return [best, 30]; } },
      { id: 'v10k', ic: '🏗️', n: L('١٠ طن', '10 tons'), d: L('رفعت ١٠٬٠٠٠ كجم إجمالي', '10,000 kg total lifted'),
        un: function () { return vol >= 10000; }, pr: function () { return [vol, 10000]; } },
      { id: 'v100k', ic: '🚀', n: L('١٠٠ طن', '100 tons'), d: L('رفعت ١٠٠٬٠٠٠ كجم إجمالي', '100,000 kg total lifted'),
        un: function () { return vol >= 100000; }, pr: function () { return [vol, 100000]; } },
      { id: 'club100', ic: '💯', n: L('نادي المية', 'The 100 club'), d: L('مجموعة بـ ١٠٠ كجم أو أكتر', 'A set at 100 kg or more'),
        un: function () { return anyTopAtLeast(100) > 0; }, pr: function () { return [0, 1]; } },
      { id: 'cut5', ic: '⚖️', n: L('ناقص ٥', 'Minus 5'), d: L('نزلت ٥ كجم من وزنك', 'Lost 5 kg'),
        un: function () { return weightChange() <= -5; }, pr: function () { return [Math.min(0, weightChange()), -5]; } }
    ];
  }

  window.bdDraw = function () {
    var box = document.getElementById('bdbox');
    if (!box) return;
    var seen = loadSeen(), fresh = [], todayS = new Date().toISOString().slice(0, 10);
    var list = defs();
    list.forEach(function (b) {
      if (b.un()) {
        if (!seen[b.id]) { seen[b.id] = todayS; fresh.push(b.id); }
      }
    });
    saveSeen(seen);
    var share = (typeof scBtn === 'function') ? scBtn('streak', L('شارك سلسلتك', 'Share your streak')) : '';
    var h = '<div class="card"><h2>' + L('أوسمتي وسلاسلي', 'My badges & streaks') + ' 🏅</h2>' +
      '<div class="bdstats">' +
      '<div><b>' + wlStreak() + '</b><small>' + L('سلسلة حالية', 'current streak') + '</small></div>' +
      '<div><b>' + bestStreak() + '</b><small>' + L('أطول سلسلة', 'best streak') + '</small></div>' +
      '<div><b>' + totalSessions() + '</b><small>' + L('حصة', 'sessions') + '</small></div>' +
      '<div><b>' + totalVol().toLocaleString('en') + '</b><small>' + L('كجم إجمالي', 'kg total') + '</small></div>' +
      '</div>' +
      (fresh.length ? '<p style="color:var(--acc);font-weight:700;font-size:14px;margin:4px 0">🎉 ' + L('وسام جديد اتفتحلك!', 'New badge unlocked!') + '</p>' : '') +
      '<div class="bdgrid">';
    list.forEach(function (b) {
      var isUn = !!seen[b.id];
      h += '<div class="bd' + (isUn ? '' : ' lock') + '">' +
        (fresh.indexOf(b.id) >= 0 ? '<span class="new">' + L('جديد', 'NEW') + '</span>' : '') +
        '<div class="ic">' + (isUn ? b.ic : '<svg class="lk" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true" style="vertical-align:-2px;margin-inline-end:4px"><path d="M7 10V7a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="4.5" y="10" width="15" height="10" rx="2.5" fill="currentColor"/></svg>') + '</div>' +
        '<b>' + b.n + '</b><small>' + b.d + '</small>';
      if (isUn) h += '<span class="when">' + seen[b.id].split('-').reverse().join('/') + '</span>';
      else { var p = b.pr(); if (p[1] > 1) h += '<div class="pr"><i style="width:' + Math.min(100, Math.round(p[0] / p[1] * 100)) + '%"></i></div>'; }
      h += '</div>';
    });
    h += '</div>' + share + '</div>';
    box.innerHTML = h;
  };

  /* section wiring: tab(17) */
  if (typeof tab === 'function') {
    var _tab = tab;
    tab = function (n) {
      _tab(n);
      var v = document.getElementById('v17');
      if (v) v.className = n === 17 ? '' : 'hide';
      var bm = document.getElementById('bm');
      if (n === 17 && bm) bm.className = 'on';
      if (n === 17) bdDraw();
    };
  }
})();
