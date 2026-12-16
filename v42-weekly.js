/* v42-weekly.js — تقرير الأسبوع (weekly report card)
   Auto-built summary of the current week: sessions, volume, sets, PRs,
   weight change, streak + share card. Section v15, PRO-gated via the
   standard paywall/pro section pattern. No new storage. */
(function () {
  'use strict';
  function L(ar, en) { return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  var css = document.createElement('style');
  css.textContent =
    '.wrstats{display:flex;gap:10px;margin:12px 0;flex-wrap:wrap}' +
    '.wrstats>div{flex:1;min-width:70px;background:var(--soft);border:1px solid var(--line);border-radius:12px;padding:12px 4px;text-align:center}' +
    '.wrstats b{display:block;font-size:19px}' +
    '.wrstats small{color:var(--mute);font-size:11.5px}' +
    '.wrdelta{display:inline-block;border-radius:99px;padding:2px 10px;font-size:12px;font-weight:700}' +
    '.wrdelta.up{background:rgba(60,180,90,.15);color:#4caf7d}' +
    '.wrdelta.dn{background:rgba(220,70,60,.15);color:#e06a5a}' +
    '.wrpr{background:var(--soft);border:1px solid var(--acc);border-radius:12px;padding:10px;margin:8px 0;font-size:14px}';
  document.head.appendChild(css);

  function weekStart(off) {
    var now = new Date();
    var s = new Date(now.getTime() - (now.getDay() + (off || 0) * 7) * 864e5);
    return new Date(s.getFullYear(), s.getMonth(), s.getDate());
  }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }

  function weekStats(off) {
    var start = weekStart(off), end = new Date(start.getTime() + 7 * 864e5);
    var d = wlLoad(), sessions = 0, vol = 0, sets = 0, exVol = {};
    wlDays().forEach(function (k) {
      var t = new Date(k + 'T12:00:00');
      if (t >= start && t < end) {
        sessions++;
        vol += wlDayVol(d[k]);
        d[k].forEach(function (ex) {
          sets += ex.sets.length;
          exVol[ex.n] = (exVol[ex.n] || 0) + wlDayVol([ex]);
        });
      }
    });
    var top = null;
    Object.keys(exVol).forEach(function (n) { if (!top || exVol[n] > exVol[top]) top = n; });
    /* PRs: top set this week beats everything before the week */
    var prs = [], sIso = iso(start);
    Object.keys(exVol).forEach(function (n) {
      var best = 0;
      wlExHist(n).forEach(function (h) { if (h.day >= sIso && h.top > best) best = h.top; });
      var prev = 0;
      try { prev = wlPR(n, sIso) || 0; } catch (e) {}
      if (prev > 0 && best > prev) prs.push({ n: n, w: best });
    });
    return { sessions: sessions, vol: Math.round(vol), sets: sets, top: top, prs: prs, start: start, end: end };
  }

  function weightDelta(off) {
    try {
      var p = JSON.parse(localStorage.getItem('gymawi_prog') || '{}');
      var arr = (p.weight || []).filter(function (e) {
        var t = new Date(e.d + 'T12:00:00');
        return t >= weekStart(off) && t < new Date(weekStart(off).getTime() + 7 * 864e5);
      });
      if (arr.length < 2) return null;
      var d = arr[arr.length - 1].kg - arr[0].kg;
      return Math.round(d * 10) / 10;
    } catch (e) { return null; }
  }

  function deltaHtml(cur, prev, unit) {
    if (!prev) return '';
    var diff = cur - prev, pct = Math.round(diff / prev * 100);
    if (!pct) return '';
    var up = pct > 0;
    return '<span class="wrdelta ' + (up ? 'up' : 'dn') + '">' + (up ? '▲' : '▼') + ' ' + Math.abs(pct) + '%</span>';
  }

  window.wrPRcount = function () { try { return weekStats(0).prs.length; } catch (e) { return 0; } };

  window.wrDraw = function () {
    var box = document.getElementById('wrbox');
    if (!box) return;
    var w = weekStats(0), p = weekStats(1);
    var wd = weightDelta(0);
    var ed = new Date(Math.min(Date.now(), w.end.getTime() - 1));
    var range = L('من', 'from') + ' ' + w.start.getDate() + '/' + (w.start.getMonth() + 1) + ' ' + L('لحد', 'to') + ' ' + ed.getDate() + '/' + (ed.getMonth() + 1);
    var share = (typeof scBtn === 'function') ? scBtn('week', L('شارك تقريرك', 'Share your report')) : '';

    if (!w.sessions) {
      box.innerHTML =
        '<div class="card"><h2>' + L('تقرير الأسبوع', 'Weekly report') + ' 📊</h2>' +
        '<p class="note">' + L('لسه مفيش تمارين مسجلة الأسبوع ده. أول حصة بتعملها بتظهر هنا فورًا.', 'No workouts logged this week yet. Your first session shows up here instantly.') + '</p>' +
        '<button class="btn" onclick="tab(7)">' + L('يلا نتمرن', "Let's train") + '</button></div>';
      return;
    }

    box.innerHTML =
      '<div class="card"><h2>' + L('تقرير الأسبوع', 'Weekly report') + ' 📊</h2>' +
      '<p class="note" style="margin-top:0">' + range + ' · ' + L('مقارنة بالأسبوع اللي فات', 'vs last week') + ' ' + deltaHtml(w.vol, p.vol) + '</p>' +
      '<div class="wrstats">' +
      '<div><b>' + w.sessions + '</b><small>' + L('حصة تمرين', 'sessions') + '</small></div>' +
      '<div><b>' + w.vol.toLocaleString('en') + '</b><small>' + L('كجم مرفوعة', 'kg lifted') + '</small></div>' +
      '<div><b>' + w.sets + '</b><small>' + L('مجموعة', 'sets') + '</small></div>' +
      '<div><b>' + wlStreak() + '</b><small>' + L('أيام متتالية', 'day streak') + '</small></div>' +
      '</div>' +
      (w.top ? '<p style="margin:6px 0;font-size:14px">💪 ' + L('أكتر تمرين اشتغلت عليه:', 'Most trained:') + ' <b>' + esc(w.top) + '</b></p>' : '') +
      (w.prs.length ? '<div class="wrpr">🔥 ' + L('أرقام قياسية الأسبوع ده:', 'PRs this week:') + ' ' + w.prs.map(function (x) { return esc(x.n) + ' (' + x.w + ' ' + L('كجم', 'kg') + ')'; }).join(' · ') + '</div>' : '') +
      (wd !== null ? '<p style="margin:6px 0;font-size:14px">⚖️ ' + L('الوزن الأسبوع ده:', 'Weight this week:') + ' <b>' + (wd > 0 ? '+' : '') + wd + ' ' + L('كجم', 'kg') + '</b></p>' : '') +
      '<p class="note">' + (w.vol >= p.vol ? L('أسبوع أقوى من اللي فات، كمّل 💪', 'Stronger than last week, keep going 💪') : L('أسبوع أخف من اللي فات — الأسبوع الجاي فرصة جديدة.', 'Lighter than last week — next week is a fresh chance.')) + '</p>' +
      share +
      '</div>';
  };

  /* section wiring: tab(15) */
  if (typeof tab === 'function') {
    var _tab = tab;
    tab = function (n) {
      _tab(n);
      var v = document.getElementById('v15');
      if (v) v.className = n === 15 ? '' : 'hide';
      var bm = document.getElementById('bm');
      if (n === 15 && bm) bm.className = 'on';
      if (n === 15) wrDraw();
    };
  }
})();
