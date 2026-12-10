/* v95-remaining.js — "what is left today" card. Reads the member's own calorie and protein goal and what
   is logged so far, then suggests ready meals that fit the remainder. Changes through the day.
   Offline, no server. Numbers come from the food database (same as the ready-meals list). */
(function () {
  'use strict';
  if (window.__pumpRem) return; window.__pumpRem = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  var shift = 0;
  function goal() {
    try { var g = JSON.parse(localStorage.getItem('gymawi') || '{}'); if (g.T && g.T.cal > 0) return { c: +g.T.cal, p: +g.T.pro || 0 }; } catch (e) {}
    return null;
  }
  function dk() { return (typeof today === 'function') ? today() : new Date().toISOString().slice(0, 10); }
  function done() { var d = (typeof DL !== 'undefined' && DL[dk()]) || [0, 0]; return { c: +d[0] || 0, p: +d[1] || 0 }; }
  var cache = null;
  function meals() {
    if (cache) return cache; cache = [];
    (window.RMEALS || []).forEach(function (m) {
      if (m.cat === 'dr' || m.cat === 'sw') return;
      var c = 0, p = 0; m.parts.forEach(function (pt) { var d = F[pt[0]]; if (!d) return; var r = pt[1] / 100; c += d.c * r; p += d.p * r; });
      if (c >= 120) cache.push({ m: m, c: Math.round(c), p: Math.round(p * 10) / 10 });
    });
    return cache;
  }
  function pick(R, P) {
    var tc = Math.min(R, 650), tp = R > 0 ? P * tc / R : 0, seen = {}, out = [];
    var sc = meals().filter(function (x) { return x.c <= R; }).map(function (x) {
      return [Math.abs(x.c - tc) / tc + (tp > 0 ? Math.max(0, tp - x.p) / Math.max(tp, 1) * 0.8 : 0), x];
    }).sort(function (a, b) { return a[0] - b[0]; });
    for (var i = 0; i < sc.length && out.length < 12; i++) { var k = sc[i][1].m.cat; if ((seen[k] || 0) < 2) { seen[k] = (seen[k] || 0) + 1; out.push(sc[i][1]); } }
    return out;
  }
  window.__remPick = pick;
  function isPro() { return (typeof PRO !== 'undefined') && !!PRO; }
  window.remAdd = function (i) {
    if (!isPro()) return;
    var s = window.__remList && window.__remList[i]; if (!s) return;
    try {
      var d = dk(), cur = DL[d] || [0, 0];
      DL[d] = [Math.round(cur[0] + s.c), Math.round((cur[1] + s.p) * 10) / 10];
      localStorage.setItem('gymawi_d', JSON.stringify(DL));
      if (typeof hDraw === 'function') hDraw(); if (typeof cDraw === 'function') cDraw();
    } catch (e) {}
    shift = 0; draw();
  };
  window.remMore = function () { shift += 3; draw(); };
  function nm(m) { return EN() ? (m.en || null) : m.n; }
  function draw() {
    var h = document.getElementById('remCard'); if (!h) return;
    var g = goal(); if (!g) { h.style.display = 'none'; return; }
    h.style.display = '';
    if (!isPro()) {
      h.innerHTML = '<div class="dh"><b>' + T('الباقي النهارده', 'Left today') + '</b><span class="note">PRO</span></div>'
        + '<p class="note" style="margin:6px 0 0">' + T('بيحسب الباقي من سعراتك وبروتينك، ويقترحلك وجبات مصرية تناسبه، وبيتغيّر طول اليوم.', 'Works out what is left of your calories and protein and suggests Egyptian meals that fit, updating through the day.') + '</p>'
        + '<button class="btn" onclick="tab(18)"><i class="pb">PRO</i> ' + T('فعّل الاقتراحات', 'Unlock suggestions') + '</button>';
      window.__remList = []; return;
    }
    var d = done(), R = Math.round(g.c - d.c), P = Math.round(g.p - d.p);
    if (R < 120) { h.innerHTML = '<div class="dh"><b>' + T('الباقي النهارده', 'Left today') + '</b></div><div class="note">' + T('وصلت لهدف سعراتك النهارده. كمّل مياه وحركة.', 'You reached today\'s calorie goal. Keep up water and movement.') + '</div>'; window.__remList = []; return; }
    var all = pick(R, Math.max(P, 0)).filter(function (x) { return nm(x.m); });
    var list = []; for (var i = 0; i < 3 && all.length; i++) list.push(all[(shift + i) % all.length]);
    window.__remList = list;
    h.innerHTML = '<div class="dh"><b>' + T('الباقي النهارده', 'Left today') + '</b><span class="note">' + R + T(' سعر', ' kcal') + (P > 0 ? ' · ' + P + T(' جم بروتين', ' g protein') : '') + '</span></div>'
      + list.map(function (x, i) { return '<div class="rmRow"><div><div class="rmN">' + nm(x.m) + '</div><div class="note">' + x.c + T(' سعر · ', ' kcal · ') + x.p + T(' جم بروتين', ' g protein') + '</div></div><button class="btn out" onclick="remAdd(' + i + ')">' + T('سجّلها', 'Log') + '</button></div>'; }).join('')
      + (all.length > 3 ? '<button class="btn out" style="width:100%;margin-top:8px" onclick="remMore()">' + T('اقتراحات تانية', 'More ideas') + '</button>' : '');
  }
  function mount() {
    if (document.getElementById('remCard')) { draw(); return; }
    var a = document.querySelector('#v1 .card.dash'); if (!a || !a.parentNode) return;
    var d = document.createElement('div'); d.id = 'remCard'; d.className = 'card'; a.parentNode.insertBefore(d, a.nextSibling); draw();
  }
  ['hDraw', 'cDraw'].forEach(function (n) { var o = window[n]; if (typeof o === 'function') window[n] = function () { var r = o.apply(this, arguments); try { draw(); } catch (e) {} return r; }; });
  if (typeof window.tab === 'function') { var _t = window.tab; window.tab = function (n) { var r = _t.apply(this, arguments); if (+n === 1) setTimeout(mount, 80); return r; }; }
  if (typeof window.applyPro === 'function') { var _ap = window.applyPro; window.applyPro = function () { var r = _ap.apply(this, arguments); try { draw(); } catch (e) {} return r; }; }
  var st = document.createElement('style');
  st.textContent = '#remCard .rmRow{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:10px 0;border-top:1px solid var(--line)}#remCard .rmN{font-weight:800;font-size:14.5px;line-height:1.35}#remCard .rmRow>div{flex:1;min-width:0}#remCard .rmRow .btn{flex:none;width:auto!important;min-width:84px;min-height:44px;padding:0 16px}';
  document.head.appendChild(st);
  function boot() { mount(); } if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 450); }); else setTimeout(boot, 450);
  setTimeout(mount, 1600);
})();
