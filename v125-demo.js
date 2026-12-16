/* v125-demo.js — شاهد الحركة: عرض متحرك لكل تمرين في المكتبة (195 تمرين)
   نفس محرّك الرسم اللي في التطبيق، بس متحكّم فيه: تشغيل/وقف، سرعة، خطوة بين وضع
   البداية ووضع النهاية، عدّاد تكرار، والشرح والصورة العضلية.
   مفيش أي فيديو أو ملف خارجي بينزل: الحركة بتترسم لحظيًا من نفس بيانات التمارين،
   فمفيش وزن زيادة على أول تحميل ومفيش حقوق على حد تاني. */
(function () {
  'use strict';
  if (window.__pumpDemo125) return; window.__pumpDemo125 = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function L(a, e) { return EN() ? e : a; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }

  var open = -1, raf = 0, t0 = 0, dir = 1, tval = 0, reps = 0, paused = false, speed = 1;
  var DOWN = 2400, UP = 1700;   /* مدة النزول والصعود بالمللي ثانية (سرعة 1×) */

  var CSS = ''
    + '#exd{position:fixed;inset:0;z-index:10002;display:none;background:var(--bg);overflow-y:auto;'
    + 'padding:calc(10px + env(safe-area-inset-top,0px)) 14px calc(24px + env(safe-area-inset-bottom,0px))}'
    + '#exd.on{display:block}'
    + '#exd .dhd{display:flex;align-items:center;gap:10px;margin-bottom:6px}'
    + '#exd .dhd .tt{flex:1;min-width:0}'
    + '#exd .dhd h2{margin:0;font-size:19px;line-height:1.25}'
    + '#exd .dhd .mu{font-size:11.5px;color:var(--mute);margin-top:2px}'
    + '#exd .dhd button{background:var(--soft);border:1px solid var(--line);color:var(--ink);border-radius:12px;padding:8px 13px;font:inherit;cursor:pointer;flex:0 0 auto}'
    + '#exd .stage{position:relative;background:radial-gradient(120% 90% at 50% 20%,rgba(233,197,101,.10),rgba(233,197,101,0) 62%),var(--card);'
    + 'border:1px solid var(--line);border-radius:20px;padding:10px 8px 6px;overflow:hidden}'
    + '#exd .stage svg.dmfig{display:block;width:100%;max-width:280px;margin:0 auto;height:auto}'
    + '#exd .phase{position:absolute;bottom:10px;inset-inline-start:12px;display:flex;align-items:center;gap:6px;'
    + 'background:rgba(0,0,0,.35);border:1px solid rgba(233,197,101,.35);color:#f0d492;border-radius:999px;'
    + 'padding:4px 10px;font-size:11px;font-weight:800}'
    + '#exd .rep{position:absolute;bottom:10px;inset-inline-end:12px;background:rgba(0,0,0,.35);border:1px solid var(--line);'
    + 'color:var(--ink);border-radius:999px;padding:4px 10px;font-size:11px;font-weight:800;font-variant-numeric:tabular-nums}'
    + '#exd .ctrl{display:flex;gap:8px;margin:12px 0 4px}'
    + '#exd .ctrl button{flex:1;border-radius:14px;padding:12px 4px;font:inherit;font-weight:800;cursor:pointer;'
    + 'border:1px solid var(--line);background:var(--soft);color:var(--ink);font-size:13px}'
    + '#exd .ctrl button.play{background:linear-gradient(180deg,#e2c37d,#c9a455);color:#0b1020;border-color:transparent;flex:1.4}'
    + '#exd .ctrl button.on{background:rgba(233,197,101,.18);border-color:rgba(233,197,101,.5);color:#f0d492}'
    + '#exd .bar{height:6px;background:var(--soft);border:1px solid var(--line);border-radius:99px;overflow:hidden;margin:10px 0 4px;position:relative}'
    + '#exd .bar i{position:absolute;top:0;bottom:0;inset-inline-start:0;background:linear-gradient(90deg,#e9c565,#f6e0a2);width:0}'
    + '#exd .barlbl{display:flex;justify-content:space-between;font-size:10.5px;color:var(--mute);margin-bottom:12px}'
    + '#exd .card{margin-bottom:12px}'
    + '#exd .cue{font-size:13.5px;line-height:1.95;color:var(--ink)}'
    + '#exd .meta{display:flex;gap:8px;margin:10px 0 0;flex-wrap:wrap}'
    + '#exd .meta span{background:var(--soft);border:1px solid var(--line);border-radius:999px;padding:5px 11px;font-size:11.5px;color:var(--mute)}'
    + '#exd .meta span b{color:var(--ink);font-weight:800}'
    + '#exd .last{font-size:12.5px;color:var(--mute);margin-top:10px;line-height:1.8}'
    + '#exd .row{display:flex;gap:8px;margin-top:4px}'
    + '#exd .row button{flex:1;border-radius:14px;padding:13px 6px;font:inherit;font-weight:800;cursor:pointer;border:1px solid var(--line);background:var(--soft);color:var(--ink)}'
    + '#exd .row .gold{background:linear-gradient(180deg,#e2c37d,#c9a455);color:#0b1020;border-color:transparent}'
    /* زرار صغير على كل كارت تمرين */
    + '.dmbtn{display:inline-flex;align-items:center;gap:6px;margin:6px auto 2px;background:rgba(233,197,101,.10);'
    + 'border:1px solid rgba(233,197,101,.36);color:#f0d492;border-radius:999px;padding:6px 13px;font:800 12px inherit;'
    + 'font-family:inherit;cursor:pointer}'
    + '.dmbtn svg{width:11px;height:11px;fill:currentColor}'
    + 'html[data-theme="light"] .dmbtn{background:rgba(163,120,32,.10);border-color:rgba(163,120,32,.35);color:#6b4c08}'
    + '.dmwrap{text-align:center}';

  function css() {
    if (document.getElementById('dm125css')) return;
    var s = document.createElement('style'); s.id = 'dm125css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function ex(i) { try { return (window.EX || [])[i] || null; } catch (e) { return null; } }
  function planIdForIndex(index) {
    var map = window.MAPX || {};
    var ids = Object.keys(map).filter(function (id) { return map[id] === index; });
    return ids.length === 1 ? ids[0] : null;
  }
  function idxOfName(name) {
    var EX = window.EX || [];
    for (var i = 0; i < EX.length; i++) if (EX[i][0] === name) return i;
    return -1;
  }
  function lastOf(id) {
    try {
      if (!id) return '';
      var h = (window.HIST || {})[id] || [];
      var l = h[h.length - 1];
      if (!l) return '';
      return L('آخر مرة: ', 'Last time: ') + l.w + L(' كجم × ', ' kg × ') + l.r;
    } catch (e) { return ''; }
  }

  var ov = null;
  function build() {
    css();
    if (ov) return;
    ov = document.createElement('div');
    ov.id = 'exd';
    ov.innerHTML = '<div class="dhd"><div class="tt"><h2 id="dmName"></h2><div class="mu" id="dmMus"></div></div>'
      + '<button type="button" onclick="pumpDemoClose()" aria-label="' + L('اقفل', 'Close') + '">✕</button></div>'
      + '<div class="stage">'
      + '<div class="phase" id="dmPhase"></div><div class="rep" id="dmRep">0</div>'
      + '<svg class="dmfig" id="dmFig" viewBox="0 0 140 156" role="img"></svg>'
      + '</div>'
      + '<div class="bar"><i id="dmBar"></i></div>'
      + '<div class="barlbl"><span>' + L('وضع البداية', 'Start position') + '</span><span>' + L('وضع النهاية', 'End position') + '</span></div>'
      + '<div class="ctrl">'
      + '<button type="button" onclick="pumpDemoSpeed()" id="dmSpeed">1×</button>'
      + '<button type="button" class="play" onclick="pumpDemoToggle()" id="dmPlay">⏸ ' + L('وقف', 'Pause') + '</button>'
      + '<button type="button" onclick="pumpDemoStep()">' + L('خطوة', 'Step') + '</button>'
      + '</div>'
      + '<div class="card"><div class="cue" id="dmCue"></div><div class="meta" id="dmMeta"></div><div class="last" id="dmLast"></div></div>'
      + '<div class="row"><button type="button" class="gold" onclick="pumpDemoRest()">' + L('ابدأ راحة', 'Start rest') + '</button>'
      + '<button type="button" onclick="pumpDemoClose()">' + L('اقفل', 'Close') + '</button></div>';
    ov.addEventListener('click', function (e) { if (e.target === ov) pumpDemoClose(); });
    document.body.appendChild(ov);
  }

  function paint() {
    if (open < 0 || !ov) return;
    var svg = document.getElementById('dmFig');
    if (svg && typeof window.zEx === 'function') { try { window.zEx(svg, tval); } catch (e) {} }
    var bar = document.getElementById('dmBar');
    if (bar) bar.style.width = (tval * 100).toFixed(1) + '%';
    var ph = document.getElementById('dmPhase');
    if (ph) {
      var near = tval < 0.08 ? L('وضع البداية', 'Start') : (tval > 0.92 ? L('وضع النهاية', 'End') : (dir > 0 ? L('نزول', 'Lowering') : L('صعود', 'Lifting')));
      ph.innerHTML = '<span style="width:6px;height:6px;border-radius:50%;background:currentColor;display:inline-block"></span>' + near;
    }
    var rp = document.getElementById('dmRep'); if (rp) rp.textContent = reps;
    var pl = document.getElementById('dmPlay');
    if (pl) pl.innerHTML = paused ? ('▶ ' + L('شغّل', 'Play')) : ('⏸ ' + L('وقف', 'Pause'));
    var sp = document.getElementById('dmSpeed'); if (sp) sp.textContent = speed + '×';
  }

  function frame(ts) {
    if (open < 0) return;
    if (!t0) t0 = ts;
    var dt = Math.min(80, ts - t0); t0 = ts;
    if (!paused && !document.hidden) {
      var span = dir > 0 ? DOWN : UP;
      tval += (dt / span) * speed * dir;
      if (tval >= 1) { tval = 1; dir = -1; }
      else if (tval <= 0) { tval = 0; dir = 1; reps++; }
      paint();
    }
    raf = requestAnimationFrame(frame);
  }

  window.pumpDemo = function (i, name, workoutId) {
    if (i == null || i < 0) { if (name) i = idxOfName(name); }
    var e = ex(i);
    if (!e) return false;
    build();
    open = i; tval = 0; dir = 1; reps = 0; paused = false; t0 = 0;
    var svg = document.getElementById('dmFig');
    if (svg) { svg.setAttribute('data-i', String(i)); svg.setAttribute('aria-label', e[0]); }
    var nm = document.getElementById('dmName'); if (nm) nm.setAttribute('data-pump-workout-id', workoutId || ''); var workoutTitle = workoutId && window.EXD && EXD[workoutId] && EXD[workoutId][0]; if (nm) nm.textContent = workoutTitle || e[0];
    var mu = document.getElementById('dmMus'); if (mu) mu.textContent = e[1] ? (e[1] + ' · ' + L('رسم متحرك', 'animated')) : L('رسم متحرك', 'animated');
    var cue = document.getElementById('dmCue'); if (cue) cue.textContent = e[5] || '';
    var id = workoutId && (window.MAPX || {})[workoutId] === i ? workoutId : planIdForIndex(i), d = id && (window.EXD || {})[id], meta = [];
    if (d) meta.push('<span><b>' + d[1] + '</b> ' + L('مجموعات', 'sets') + '</span><span><b>' + d[2] + '–' + d[3] + '</b> ' + L('تكرار', 'reps') + '</span>');
    meta.push('<span>' + esc(d ? d[5] : (window.EXM && window.EXM[i]) || '') + '</span>');
    var mm = document.getElementById('dmMeta'); if (mm) mm.innerHTML = meta.join('');
    var lt = document.getElementById('dmLast'); if (lt) lt.textContent = lastOf(id);
    ov.classList.add('on');
    document.body.style.overflow = 'hidden';
    paint();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
    return true;
  };
  window.pumpDemoByName = function (name) { return window.pumpDemo(idxOfName(name)); };
  window.pumpDemoToggle = function () { paused = !paused; t0 = 0; paint(); };
  window.pumpDemoSpeed = function () { speed = speed === 1 ? 0.5 : (speed === 0.5 ? 1.5 : 1); paint(); };
  window.pumpDemoStep = function () {
    paused = true;
    if (tval > 0.9) { tval = 0; dir = 1; } else if (tval < 0.1) { tval = 1; dir = -1; } else { tval = tval < 0.5 ? 1 : 0; dir = tval > 0.5 ? -1 : 1; }
    paint();
  };
  window.pumpDemoRest = function () {
    var e = ex(open);
    if (typeof window.rtStart === 'function') { window.rtStart(90, e ? e[0] : '', 0); }
    pumpDemoClose();
  };
  window.pumpDemoClose = function () {
    open = -1; cancelAnimationFrame(raf); raf = 0;
    if (ov) ov.classList.remove('on');
    document.body.style.overflow = '';
  };
  window.pumpDemoOpen = function () { return open >= 0; };

  /* ---------- زرار "شاهد الحركة" على كل كارت تمرين ---------- */
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  function decorate(root) {
    try {
      var scope = root || document;
      var SEL = '.card.has-an, #exg .exc, #exg .card, #exg li, #wex .card';
      var cards;
      if (scope !== document && scope.nodeType === 1) {
        cards = [];
        if (scope.matches && scope.matches(SEL)) cards.push(scope);
        var inner = scope.querySelectorAll(SEL);
        for (var ii = 0; ii < inner.length; ii++) cards.push(inner[ii]);
      } else {
        cards = scope.querySelectorAll(SEL);
      }
      for (var i = 0; i < cards.length; i++) {
        var c = cards[i];
        if (c.querySelector('.dmbtn')) continue;
        var svg = c.querySelector('svg.an, svg.lz');
        if (!svg) continue;
        var idx = svg.getAttribute('data-i');
        var workoutId = c.getAttribute('data-pump-workout-id');
        if (idx == null) {
          var nm = svg.getAttribute('aria-label') || '';
          var k = idxOfName(nm);
          if (k < 0) continue;
          idx = String(k);
        }
        var w = document.createElement('div');
        w.className = 'dmwrap';
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'dmbtn';
        b.innerHTML = PLAY + L('شاهد الحركة', 'Watch the move');
        b.setAttribute('data-i', idx);
        if (workoutId) b.setAttribute('data-pump-workout-id', workoutId);
        b.onclick = function (ev) {
          ev.preventDefault(); ev.stopPropagation();
          window.pumpDemo(+this.getAttribute('data-i'), null, this.getAttribute('data-pump-workout-id'));
        };
        w.appendChild(b);
        var anchor = svg.parentNode === c ? svg : (c.querySelector('svg.an, svg.lz') || {}).parentNode;
        if (c.closest('#wex')) c.appendChild(w);
        else if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(w, anchor.nextSibling);
        else c.appendChild(w);
      }
    } catch (e) {}
  }
  window.pumpDemoDecorate = decorate;

  /* الضغط على الرسم نفسه يفتح العرض */
  document.addEventListener('click', function (e) {
    try {
      var t = e.target;
      if (!t || !t.closest) return;
      if (t.closest('#exd, #lwv, #rts')) return;
      var svg = t.closest('svg.an, svg.lz');
      if (!svg) return;
      var card = svg.closest('.card, li');
      if (!card) return;
      /* من غير ما نعطل أي سلوك قديم: بنفتح بس لو الكارت فيه زرار العرض */
      var btn = card.querySelector('.dmbtn');
      if (!btn) return;
      window.pumpDemo(+btn.getAttribute('data-i'), null, btn.getAttribute('data-pump-workout-id'));
    } catch (err) {}
  }, true);

  function boot() {
    css();
    decorate(document);
    try {
      var mo = new MutationObserver(function (muts) {
        for (var i = 0; i < muts.length; i++) {
          var add = muts[i].addedNodes;
          for (var j = 0; j < add.length; j++) {
            var n = add[j];
            if (n.nodeType === 1) decorate(n);      /* العنصر الجديد بس، مش الصفحة كلها */
          }
        }
      });
      mo.observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('load', function () { setTimeout(function () { decorate(document); }, 1500); });
  if (typeof window.tab === 'function') {
    var _tab = window.tab;
    window.tab = function () { var r = _tab.apply(this, arguments); setTimeout(function () { decorate(document); }, 500); return r; };
  }
})();
