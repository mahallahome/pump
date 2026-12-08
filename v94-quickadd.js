/* v94-quickadd.js — free alternative to dish-photo counting: smart search + quick entry.
   Search covers the ready meals and every food in the database (typo tolerant, Arabic spelling
   variants), with grams. Quick entry takes calories and protein by hand. Adds to today's log. */
(function () {
  'use strict';
  if (window.__pumpQA) return; window.__pumpQA = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function norm(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[^a-z0-9\u0621-\u064A ]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function lev(a, b) {
    if (a === b) return 0; if (Math.abs(a.length - b.length) > 2) return 9;
    var p = [], i, j; for (j = 0; j <= b.length; j++) p[j] = j;
    for (i = 1; i <= a.length; i++) { var c = [i]; for (j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
    return p[b.length];
  }
  function tokScore(q, words) {
    var best = 9, k;
    for (k = 0; k < words.length; k++) {
      var w = words[k];
      if (w.indexOf(q) === 0) return 0;
      if (w.indexOf(q) > -1) best = Math.min(best, 1);
      if (q.length >= 4) best = Math.min(best, 1 + lev(q, w.slice(0, q.length + 1)));
    }
    return best;
  }
  var idx = null;
  function build() {
    if (idx) return idx; idx = [];
    try {
      (window.RMEALS || []).forEach(function (m) {
        var mc = 0, mp = 0, g = 0;
        m.parts.forEach(function (pt) { var d = F[pt[0]]; if (!d) return; var r = pt[1] / 100; mc += d.c * r; mp += d.p * r; g += pt[1]; });
        idx.push({ k: 'm', n: m.n, en: m.en || '', w: norm(m.n + ' ' + (m.en || '')).split(' '), c100: g ? mc * 100 / g : 0, p100: g ? mp * 100 / g : 0, g: g || 100, i: m.i || '🍽️' });
      });
    } catch (e) {}
    try {
      Object.keys(F).forEach(function (key) {
        var d = F[key]; if (!d || !d.n) return;
        idx.push({ k: 'f', n: d.n, en: d.en || '', w: norm(d.n + ' ' + (d.en || '')).split(' '), c100: d.c, p100: d.p, g: 100, i: '🥣' });
      });
    } catch (e) {}
    return idx;
  }
  function search(q) {
    q = norm(q); if (!q) return [];
    var qs = q.split(' '), out = [];
    build().forEach(function (x) {
      var s = 0, ok = true;
      qs.forEach(function (t) { var r = tokScore(t, x.w); if (r > 2) ok = false; s += r; });
      if (ok) out.push([s + (x.k === 'm' ? -0.2 : 0) + x.n.length / 400, x]);
    });
    out.sort(function (a, b) { return a[0] - b[0]; });
    return out.slice(0, 12).map(function (a) { return a[1]; });
  }
  function dayKey() { return (typeof today === 'function') ? today() : new Date().toISOString().slice(0, 10); }
  function addLog(kcal, prot) {
    try {
      var d = dayKey(), cur = DL[d] || [0, 0];
      DL[d] = [Math.round(cur[0] + kcal), Math.round((cur[1] + prot) * 10) / 10];
      localStorage.setItem('gymawi_d', JSON.stringify(DL));
      if (typeof hDraw === 'function') hDraw();
      if (typeof cDraw === 'function') cDraw();
      return true;
    } catch (e) { return false; }
  }
  function toast(m) { var t = document.querySelector('#qa .qa-t'); if (!t) return; t.textContent = m; t.classList.add('on'); setTimeout(function () { t.classList.remove('on'); }, 1800); }

  window.__qa = { search: search, add: addLog, toast: toast, norm: norm, render: function () { render(); } };

  var CSS = '#qaBtn{margin:0 0 12px}#qaBtn button{width:100%;display:flex;align-items:center;gap:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:18px;padding:14px 16px;font-family:inherit;cursor:pointer;text-align:start}'
    + '#qaBtn b{display:block;font-size:15.5px;font-weight:800}#qaBtn small{display:block;font-size:12px;color:var(--mute);margin-top:2px}#qaBtn .ic{font-size:24px}'
    + '#qa{position:fixed;inset:0;z-index:212;background:var(--bg);display:none;flex-direction:column}#qa.on{display:flex}'
    + '#qa .qa-top{padding:calc(env(safe-area-inset-top,0px) + 12px) 14px 10px;border-bottom:1px solid var(--line)}'
    + '#qa .qa-h{display:flex;align-items:center;gap:10px;margin-bottom:10px}#qa h2{margin:0;font-size:19px;font-weight:800;flex:1}'
    + '#qa .qa-x{border:1px solid var(--line);background:var(--soft);color:var(--ink);border-radius:12px;width:38px;height:38px;font-size:18px;cursor:pointer;font-family:inherit}'
    + '#qa input{width:100%;box-sizing:border-box;background:var(--soft);border:1px solid var(--line);border-radius:14px;color:var(--ink);padding:12px 14px;font-family:inherit;font-size:15px;min-height:44px}'
    + '#qa .qa-b{flex:1;overflow:auto;padding:12px 14px calc(28px + env(safe-area-inset-bottom,0px))}'
    + '#qa .qa-i{border:1px solid var(--line);background:var(--card);border-radius:16px;padding:12px 14px;margin-bottom:10px}'
    + '#qa .qa-n{font-weight:800;font-size:14.5px}#qa .qa-k{font-size:12px;color:var(--mute);margin-top:3px}'
    + '#qa .qa-r{display:flex;gap:8px;align-items:center;margin-top:10px}#qa .qa-r input{width:90px;flex:none}'
    + '#qa .qa-add{margin-inline-start:auto;border:0;border-radius:12px;background:linear-gradient(180deg,#f0d38d,#c9a455);color:#150f05;font-family:inherit;font-weight:800;font-size:13.5px;padding:11px 18px;cursor:pointer}'
    + '#qa .qa-sec{font-size:13px;font-weight:800;color:var(--mute);margin:16px 0 8px}'
    + '#qa .qa-g{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px}'
    + '#qa .qa-e{color:var(--mute);text-align:center;padding:18px 10px;font-size:14px}'
    + '#qa .qa-t{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(96px + env(safe-area-inset-bottom,0px));background:#1fa764;color:#fff;font-weight:800;font-size:13.5px;padding:11px 18px;border-radius:999px;opacity:0;transition:opacity .2s;pointer-events:none;z-index:220}#qa .qa-t.on{opacity:1}';

  function render() {
    var q = document.getElementById('qaQ').value, res = search(q), l = document.getElementById('qaL');
    if (!q.trim()) { l.innerHTML = '<div class="qa-e">' + T('اكتب اسم الأكلة: كشري، ملوخية، فراخ مشوية…', 'Type a dish: koshari, molokhia, grilled chicken…') + '</div>'; return; }
    if (!res.length) { l.innerHTML = '<div class="qa-e">' + T('مفيش نتيجة. اكتب السعرات بإيدك من الأسفل.', 'No match. Enter calories by hand below.') + '</div>'; return; }
    l.innerHTML = res.map(function (x, i) {
      var nm = EN() ? (x.en || null) : x.n; if (!nm) return '';
      var c = Math.round(x.c100 * x.g / 100), p = Math.round(x.p100 * x.g) / 100 * 1;
      p = Math.round(x.p100 * x.g / 100 * 10) / 10;
      return '<div class="qa-i" data-i="' + i + '"><div class="qa-n">' + x.i + ' ' + nm + '</div><div class="qa-k"><span class="qa-pk">' + c + '</span> ' + T('سعر · بروتين ', 'kcal · protein ') + '<span class="qa-pp">' + p + '</span>g</div>'
        + '<div class="qa-r"><input type="number" inputmode="numeric" min="10" max="2000" value="' + x.g + '" aria-label="g"><span class="qa-k">' + T('جرام', 'grams') + '</span><button class="qa-add" type="button">' + T('ضيف لليوم', 'Add to today') + '</button></div></div>';
    }).join('');
    l.querySelectorAll('.qa-i').forEach(function (el) {
      var x = res[+el.getAttribute('data-i')], inp = el.querySelector('input');
      function upd() { var g = Math.max(0, +inp.value || 0); el.querySelector('.qa-pk').textContent = Math.round(x.c100 * g / 100); el.querySelector('.qa-pp').textContent = Math.round(x.p100 * g / 100 * 10) / 10; }
      inp.oninput = upd;
      el.querySelector('.qa-add').onclick = function () {
        var g = +inp.value; if (!(g >= 10 && g <= 2000)) { toast(T('الجرامات من 10 لـ 2000', 'Grams: 10 to 2000')); return; }
        toast(addLog(x.c100 * g / 100, x.p100 * g / 100) ? T('اتضافت ✓', 'Added ✓') : T('مش قادر أضيف', 'Could not add'));
      };
    });
  }
  function open() { var o = document.getElementById('qa'); o.classList.add('on'); document.body.style.overflow = 'hidden'; render(); setTimeout(function () { document.getElementById('qaQ').focus(); }, 120); }
  function close() { var o = document.getElementById('qa'); if (o) o.classList.remove('on'); document.body.style.overflow = ''; }
  function mk() {
    if (document.getElementById('qa')) return;
    var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
    var b = document.createElement('div'); b.id = 'qaBtn';
    b.innerHTML = '<button type="button"><span class="ic">🔎</span><span><b>' + T('سجّل أكلتك بسرعة', 'Quick log a meal') + '</b><small>' + T('دوّر بالاسم أو اكتب السعرات بإيدك', 'Search by name or type calories') + '</small></span></button>';
    var host = document.getElementById('v2'); if (host) host.insertBefore(b, host.firstChild);
    var o = document.createElement('div'); o.id = 'qa';
    o.innerHTML = '<div class="qa-top"><div class="qa-h"><h2>' + T('سجّل أكلتك بسرعة', 'Quick log a meal') + '</h2><button class="qa-x" type="button">✕</button></div>'
      + '<input id="qaQ" type="search" placeholder="' + T('اسم الأكلة…', 'Dish name…') + '"></div>'
      + '<div class="qa-b"><div id="qaL"></div><div class="qa-sec">' + T('أو اكتب بإيدك', 'Or enter by hand') + '</div>'
      + '<div class="qa-g"><input id="qaC" type="number" inputmode="numeric" placeholder="' + T('سعرات', 'Calories') + '"><input id="qaP" type="number" inputmode="decimal" placeholder="' + T('بروتين (جم)', 'Protein (g)') + '"></div>'
      + '<button class="qa-add" id="qaM" type="button" style="width:100%">' + T('ضيف لليوم', 'Add to today') + '</button>'
      + '<div class="qa-k" style="margin-top:12px">' + T('الأرقام تقريبية. تصوير الأكلة لحساب السعرات مش موجود دلوقتي.', 'Numbers are estimates. Photo-based calorie counting is not available yet.') + '</div></div><div class="qa-t"></div>';
    document.body.appendChild(o);
    o.querySelector('.qa-x').onclick = close;
    document.getElementById('qaQ').oninput = render;
    b.querySelector('button').onclick = open;
    document.getElementById('qaM').onclick = function () {
      var c = +document.getElementById('qaC').value, p = +document.getElementById('qaP').value || 0;
      if (!(c >= 10 && c <= 5000) || p < 0 || p > 400) { toast(T('سعرات من 10 لـ 5000', 'Calories: 10 to 5000')); return; }
      if (addLog(c, p)) { toast(T('اتضافت ✓', 'Added ✓')); document.getElementById('qaC').value = ''; document.getElementById('qaP').value = ''; }
    };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(mk, 500); }); else setTimeout(mk, 500);
})();
