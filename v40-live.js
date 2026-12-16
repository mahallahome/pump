/* v40-live.js — وضع التمرين المباشر (live workout mode)
   Full-screen guided session: set-by-set checkoff, rest timer, auto-logging.
   Reads the selected program day (PRG/pdays/pday), writes to gymawi_log (v30)
   and HIST (gymawi_h) progressively. PRO-gated via .pro / .lockbc pattern. */
(function () {
  'use strict';
  function L(ar, en) { return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar; }
  var RESTKEY = 'gymawi_lw_rest';
  var S = null, tick = null, AC = null, wakeLock = null;

  var css = document.createElement('style');
  css.textContent =
    '#lwv{position:fixed;inset:0;z-index:900;background:var(--bg);overflow-y:auto;padding:14px 16px 30px;display:none}' +
    '#lwv.on{display:block}' +
    '#lwv .lwtop{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}' +
    '#lwv .lwtop small{color:var(--mute)}' +
    '#lwv .lwx{background:var(--soft);border:1px solid var(--line);color:var(--ink);border-radius:10px;padding:6px 14px;font:inherit;cursor:pointer}' +
    '#lwv .lwbar{height:6px;background:var(--soft);border-radius:99px;overflow:hidden;margin:6px 0 14px}' +
    '#lwv .lwbar i{display:block;height:100%;background:var(--acc);border-radius:99px;transition:width .3s}' +
    '#lwv .lwcard{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px;text-align:center}' +
    '#lwv svg.an{display:block;width:100%;max-width:200px;margin:6px auto}' +
    '#lwv h2{margin:4px 0 2px;font-size:20px}' +
    '#lwv .lwtag{color:var(--mute);font-size:13px;margin-bottom:8px}' +
    '#lwv .lwdots{display:flex;gap:6px;justify-content:center;margin:10px 0}' +
    '#lwv .lwdots i{width:26px;height:26px;border-radius:8px;background:var(--soft);border:1px solid var(--line);font-style:normal;font-size:11px;display:flex;align-items:center;justify-content:center;color:var(--mute)}' +
    '#lwv .lwdots i.done{background:var(--acc);color:var(--accfg);border-color:var(--acc)}' +
    '#lwv .lwdots i.cur{border-color:var(--acc);color:var(--ink)}' +
    '#lwv .lwin{display:flex;gap:10px;margin:12px 0}' +
    '#lwv .lwin label{flex:1;text-align:right;font-size:13px;color:var(--mute)}' +
    '#lwv .lwin input{width:100%;margin-top:4px;font-size:22px;font-weight:800;text-align:center;padding:10px;border-radius:12px;border:1px solid var(--line);background:var(--soft);color:var(--ink)}' +
    '#lwv .lwbig{font-size:64px;font-weight:800;text-align:center;margin:18px 0 4px;font-variant-numeric:tabular-nums}' +
    '#lwv .lwrestl{text-align:center;color:var(--mute);margin-bottom:14px}' +
    '#lwv .lwchips{display:flex;gap:8px;justify-content:center;margin-bottom:14px}' +
    '#lwv .lwchips button{background:var(--soft);border:1px solid var(--line);color:var(--ink);border-radius:99px;padding:6px 14px;font:inherit;font-size:13px;cursor:pointer}' +
    '#lwv .lwchips button.on{background:var(--acc);color:var(--accfg);border-color:var(--acc)}' +
    '#lwv .lwstat{display:flex;gap:10px;margin:14px 0}' +
    '#lwv .lwstat div{flex:1;background:var(--soft);border:1px solid var(--line);border-radius:12px;padding:12px 6px;text-align:center}' +
    '#lwv .lwstat b{display:block;font-size:20px}' +
    '#lwv .lwstat small{color:var(--mute);font-size:11.5px}' +
    '#lwv .lwpr{background:var(--soft);border:1px solid var(--acc);border-radius:12px;padding:10px;margin:8px 0;font-size:14px}' +
    '#lwv .lwnext{background:var(--soft);border:1px dashed var(--line);border-radius:12px;padding:10px;margin-top:12px;font-size:13px;color:var(--mute)}';
  document.head.appendChild(css);

  var ov = document.createElement('div');
  ov.id = 'lwv';
  document.body.appendChild(ov);

  /* ---------- helpers ---------- */
  function beep(freq, dur, when) {
    try {
      if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === 'suspended') AC.resume();
      var o = AC.createOscillator(), g = AC.createGain();
      o.frequency.value = freq; o.type = 'sine';
      g.gain.setValueAtTime(0.0001, AC.currentTime + when);
      g.gain.exponentialRampToValueAtTime(0.25, AC.currentTime + when + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, AC.currentTime + when + dur);
      o.connect(g); g.connect(AC.destination);
      o.start(AC.currentTime + when); o.stop(AC.currentTime + when + dur + 0.05);
    } catch (e) {}
  }
  function buzz() { try { if (navigator.vibrate) navigator.vibrate([120, 60, 120]); } catch (e) {} }
  function keepScreen(on) {
    try {
      if (on && navigator.wakeLock) navigator.wakeLock.request('screen').then(function (l) { wakeLock = l; }).catch(function () {});
      else if (wakeLock) { wakeLock.release(); wakeLock = null; }
    } catch (e) {}
  }
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && S && document.getElementById('lwv').classList.contains('on')) keepScreen(true);
  });
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function todayStr() { return (typeof today === 'function') ? today() : new Date().toISOString().slice(0, 10); }
  function cur() { return S.exs[S.xi]; }
  function suggested(ex) {
    try { var s = sg(ex.id); if (s && s.w) return s.w; } catch (e) {}
    try { var h = (typeof HIST !== 'undefined' && HIST[ex.id]) || []; var l = h[h.length - 1]; if (l) return l.w; } catch (e) {}
    return '';
  }
  function logProgress(ex) {
    /* progressive auto-log into gymawi_log */
    try {
      var d = wlLoad(), day = todayStr();
      var arr = d[day] || (d[day] = []);
      var ent = null;
      for (var i = 0; i < arr.length; i++) if (arr[i].n === ex.name) { ent = arr[i]; break; }
      if (!ent) { ent = { n: ex.name, sets: [] }; arr.push(ent); }
      ent.sets = ex.done.map(function (s) { return [s[0], s[1]]; });
      wlSave(d);
    } catch (e) {}
  }
  function histTopSet(ex) {
    /* one HIST entry per exercise = top set of the session (max weight, then max reps) */
    try {
      if (!ex.done.length) return;
      var best = ex.done[0];
      ex.done.forEach(function (s) { if (s[0] > best[0] || (s[0] === best[0] && s[1] > best[1])) best = s; });
      if (!(best[0] >= 0) || !(best[1] >= 1)) return;
      (HIST[ex.id] = HIST[ex.id] || []).push({ d: todayStr(), w: best[0], r: best[1] });
      HIST[ex.id] = HIST[ex.id].slice(-30);
      sv2();
    } catch (e) {}
  }
  function totalVol() {
    var v = 0;
    S.exs.forEach(function (ex) { ex.done.forEach(function (s) { v += (s[0] || 0) * (s[1] || 0); }); });
    return Math.round(v);
  }
  function totalSets() {
    var n = 0;
    S.exs.forEach(function (ex) { n += ex.done.length; });
    return n;
  }

  /* ---------- render ---------- */
  function head(sub) {
    var pct = Math.round(((S.xi) / S.exs.length) * 100);
    return '<div class="lwtop"><small>' + esc(S.label) + ' · ' + L('تمرين', 'exercise') + ' ' + (S.xi + 1) + ' ' + L('من', 'of') + ' ' + S.exs.length + '</small>' +
      '<button class="lwx" id="lwxb" onclick="lwQuit()">✕</button></div>' +
      '<div class="lwbar"><i style="width:' + pct + '%"></i></div>';
  }
  function figureHTML(ex) {
    if (typeof MAPX !== 'undefined' && MAPX[ex.id] != null)
      return '<svg class="an" viewBox="0 0 140 156" data-i="' + MAPX[ex.id] + '" role="img" aria-label="' + esc(ex.name) + '"></svg>';
    return '';
  }
  function dotsHTML(ex) {
    var h = '<div class="lwdots">';
    for (var i = 0; i < ex.sets; i++) {
      var c = i < ex.done.length ? 'done' : (i === ex.done.length ? 'cur' : '');
      var t = i < ex.done.length ? '✓' : (i + 1);
      h += '<i class="' + c + '">' + t + '</i>';
    }
    return h + '</div>';
  }
  function renderSet() {
    var ex = cur();
    var w = ex.done.length ? ex.done[ex.done.length - 1][0] : suggested(ex);
    ov.innerHTML = head() +
      '<div class="lwcard">' + figureHTML(ex) +
      '<h2>' + esc(ex.name) + '</h2>' +
      '<div class="lwtag">' + esc(ex.tag || '') + '</div>' +
      dotsHTML(ex) +
      '<div style="font-size:15px;font-weight:800">' + L('المجموعة', 'Set') + ' ' + (ex.done.length + 1) + ' ' + L('من', 'of') + ' ' + ex.sets +
      ' <small style="color:var(--mute);font-weight:500">(' + ex.rmin + '–' + ex.rmax + ' ' + L('تكرار', 'reps') + ')</small></div>' +
      '<div class="lwin"><label>' + L('الوزن (كجم)', 'Weight (kg)') + '<input id="lww" type="number" inputmode="decimal" step="0.5" value="' + w + '"></label>' +
      '<label>' + L('التكرارات', 'Reps') + '<input id="lwr" type="number" inputmode="numeric" placeholder="' + ex.rmin + '"></label></div>' +
      '<button class="btn" style="margin-top:4px" onclick="lwSetDone()">✓ ' + L('خلصت المجموعة', 'Set done') + '</button>' +
      '<div id="lwmsg" style="color:var(--acc);font-size:13px;min-height:18px;margin-top:6px"></div>' +
      '</div>';
    var f = ov.querySelector('svg.an');
    if (f && typeof zEx === 'function') { try { zEx(f, 0); } catch (e) {} }
    var wi = document.getElementById('lww');
    if (wi) { wi.focus(); wi.select(); }
  }
  function renderRest(nextLabel) {
    var left = Math.max(0, Math.round((S.restEnd - Date.now()) / 1000));
    ov.innerHTML = head() +
      '<div class="lwcard">' +
      '<div class="lwrestl">' + L('ريح شوية', 'Rest up') + '</div>' +
      '<div class="lwbig" id="lwcd">' + fmt(left) + '</div>' +
      '<div class="lwchips">' + [10, 20, 30, 60, 90, 120].map(function (s) {
        return '<button class="' + (S.rest === s ? 'on' : '') + '" onclick="lwRestSet(' + s + ')">' + s + ' ' + L('ث', 's') + '</button>';
      }).join('') + '</div>' +
      '<button class="btn" onclick="lwSkipRest()">' + L('جاهز — التالي', "Ready — next") + '</button>' +
      '<div class="lwnext">' + L('اللي جاي:', 'Next:') + ' <b>' + esc(nextLabel) + '</b></div>' +
      '</div>';
  }
  function fmt(s) { var m = Math.floor(s / 60), r = s % 60; return m + ':' + ('0' + r).slice(-2); }
  function renderSummary() {
    var mins = Math.max(1, Math.round((Date.now() - S.t0) / 60000));
    var prs = [];
    S.exs.forEach(function (ex) {
      if (!ex.done.length) return;
      var best = ex.done[0];
      ex.done.forEach(function (s) { if (s[0] > best[0]) best = s; });
      var prev = 0;
      try { prev = wlPR(ex.name, todayStr()) || 0; } catch (e) {}
      if (prev > 0 && best[0] > prev) prs.push(ex.name + ' — ' + best[0] + ' ' + L('كجم', 'kg'));
    });
    var share = (typeof scBtn === 'function') ? scBtn('workout', L('شارك إنجازك', 'Share your win')) : '';
    ov.innerHTML =
      '<div class="lwtop"><small>' + esc(S.label) + '</small></div>' +
      '<div class="lwcard">' +
      '<div style="font-size:44px;margin:8px 0">🏆</div>' +
      '<h2>' + L('خلصت التمرين!', 'Workout done!') + '</h2>' +
      '<div class="lwstat">' +
      '<div><b>' + S.exs.filter(function (e) { return e.done.length; }).length + '</b><small>' + L('تمرين', 'exercises') + '</small></div>' +
      '<div><b>' + totalSets() + '</b><small>' + L('مجموعة', 'sets') + '</small></div>' +
      '<div><b>' + totalVol().toLocaleString('en') + '</b><small>' + L('كجم مرفوعة', 'kg lifted') + '</small></div>' +
      '<div><b>' + mins + '</b><small>' + L('دقيقة', 'min') + '</small></div>' +
      '</div>' +
      (prs.length ? '<div class="lwpr">🔥 ' + L('رقم قياسي جديد:', 'New PR:') + ' ' + prs.map(esc).join(' · ') + '</div>' : '') +
      '<div style="font-size:13px;color:var(--mute);margin:6px 0">' + L('اتسجل تلقائي في سجلك ✓', 'Auto-logged to your log ✓') + '</div>' +
      share +
      '<button class="btn" style="margin-top:10px" onclick="lwClose()">' + L('تم', 'Done') + '</button>' +
      '</div>';
  }

  /* ---------- flow ---------- */
  function startTick() {
    stopTick();
    tick = setInterval(function () {
      var el = document.getElementById('lwcd');
      if (!el) { stopTick(); return; }
      var left = Math.round((S.restEnd - Date.now()) / 1000);
      if (left <= 0) {
        stopTick();
        beep(880, 0.15, 0); beep(880, 0.15, 0.25); beep(1320, 0.3, 0.5);
        buzz();
        lwNext();
      } else el.textContent = fmt(left);
    }, 250);
  }
  function stopTick() { if (tick) { clearInterval(tick); tick = null; } }
  function startRest(nextLabel) {
    S.restEnd = Date.now() + S.rest * 1000;
    renderRest(nextLabel);
    startTick();
  }
  window.lwRestSet = function (s) {
    S.rest = s;
    try { localStorage.setItem(RESTKEY, String(s)); } catch (e) {}
    S.restEnd = Date.now() + s * 1000;
    renderRest(nextName());
    startTick();
  };
  function nextName() {
    var ex = cur();
    if (ex.done.length < ex.sets) return ex.name + ' — ' + L('مجموعة', 'set') + ' ' + (ex.done.length + 1);
    if (S.xi + 1 < S.exs.length) return S.exs[S.xi + 1].name;
    return L('الخلاصة', 'Summary');
  }
  window.lwSkipRest = function () { stopTick(); lwNext(); };
  function lwNext() {
    var ex = cur();
    if (ex.done.length < ex.sets) { renderSet(); return; }
    /* exercise finished */
    histTopSet(ex);
    if (S.xi + 1 < S.exs.length) { S.xi++; renderSet(); return; }
    finish();
  }
  window.lwSetDone = function () {
    var ex = cur();
    var w = parseFloat(document.getElementById('lww').value);
    var r = parseInt(document.getElementById('lwr').value, 10);
    var msg = document.getElementById('lwmsg');
    if (!(w >= 0) || !(r >= 1)) { if (msg) msg.textContent = L('اكتب الوزن وعدد التكرارات.', 'Enter weight and reps.'); return; }
    ex.done.push([w, r]);
    logProgress(ex);
    beep(660, 0.1, 0);
    if (ex.done.length < ex.sets) startRest(nextName());
    else if (S.xi + 1 < S.exs.length) startRest(nextName());
    else { histTopSet(ex); finish(); }
  };
  function finish() {
    stopTick();
    beep(523, 0.15, 0); beep(659, 0.15, 0.18); beep(784, 0.35, 0.36);
    buzz();
    renderSummary();
    try { if (typeof rpDraw === 'function') rpDraw(); } catch (e) {}
  }
  window.lwQuit = function () {
    var b = document.getElementById('lwxb');
    if (b && !b.dataset.arm) {
      b.dataset.arm = '1';
      b.textContent = L('متأكد؟ ✕', 'Sure? ✕');
      setTimeout(function () { if (b) { delete b.dataset.arm; b.textContent = '✕'; } }, 2500);
      return;
    }
    lwClose();
  };
  window.lwClose = function () {
    stopTick();
    keepScreen(false);
    ov.classList.remove('on');
    ov.innerHTML = '';
    document.body.style.overflow = '';
    var s = S; S = null;
    try { if (typeof wkDraw === 'function') wkDraw(1); } catch (e) {}
    try { if (typeof rpDraw === 'function') rpDraw(); } catch (e) {}
  };
  window.lwStart = function () {
    try {
      var pd = document.getElementById('pdays').value;
      var pi = +document.getElementById('pday').value || 0;
      var prog = PRG[pd];
      if (!prog || !prog.length) return;
      if (pi >= prog.length) pi = 0;
      var label = prog[pi][0], key = prog[pi][1];
      var ids = DAYS[key] || [];
      if (!ids.length) return;
      S = {
        label: label,
        exs: ids.map(function (id) {
          var e = EXD[id];
          return { id: id, name: e[0], sets: e[1], rmin: e[2], rmax: e[3], tag: e[5], done: [] };
        }),
        xi: 0,
        t0: Date.now(),
        rest: +(localStorage.getItem(RESTKEY) || 90) || 90
      };
      ov.classList.add('on');
      document.body.style.overflow = 'hidden';
      keepScreen(true);
      beep(440, 0.08, 0); /* unlock audio on user gesture */
      renderSet();
    } catch (e) {}
  };

  /* ---------- entry button (PRO-gated) ---------- */
  function injectBtn() {
    if (document.getElementById('lwbtn')) return;
    var wex = document.getElementById('wex');
    if (!wex || !wex.parentNode) return;
    var d = document.createElement('div');
    d.id = 'lwbtn';
    d.style.margin = '2px 0 10px';
    /* #wex sits inside the PRO-gated تمريني section (v7), so this button inherits the paywall automatically */
    d.innerHTML =
      '<button class="btn" style="margin-top:0" onclick="lwStart()">▶ ' + L('ابدأ التمرين المباشر', 'Start live workout') + '</button>';
    wex.parentNode.insertBefore(d, wex);
  }
  if (typeof window.wkDraw === 'function') {
    var _wkDraw = window.wkDraw;
    window.wkDraw = function () {
      _wkDraw.apply(this, arguments);
      injectBtn();
    };
  }
  injectBtn();
})();
