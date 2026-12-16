/* v157-settags.js — وسم المجموعة (تسخين / درة / للفشل) زي JEFIT set types
   بيضيف صف شيبس جوّه بلوك الملاحظة اللي v156 بيعمله تحت كل تمرين. الضغط بيحفظ الوسم
   مربوط بالمجموعة اللي سجلتها النهاردة. إضافة بس. */
(function () {
  'use strict';
  if (window.__pumpSetTags) return; window.__pumpSetTags = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function todayKey() {
    try { if (typeof window.today === 'function') return String(window.today()); } catch (e) {}
    var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function all() {
    try { var o = JSON.parse(localStorage.getItem('pump_settags') || '{}'); return (o && typeof o === 'object') ? o : {}; } catch (e) { return {}; }
  }
  function put(o) { try { localStorage.setItem('pump_settags', JSON.stringify(o)); } catch (e) {} }
  function setCount(exId) {
    try {
      var h = JSON.parse(localStorage.getItem('gymawi_h') || '{}') || {};
      var arr = h[exId] || [], t = todayKey(), n = 0;
      for (var i = 0; i < arr.length; i++) if (arr[i] && arr[i].d === t) n++;
      return n || 1;
    } catch (e) { return 1; }
  }

  var TAGS = [
    { k: 'w', ar: 'تسخين', en: 'Warm-up', c: '#9d968a' },
    { k: 'd', ar: 'درة', en: 'Drop', c: '#e2704e' },
    { k: 'f', ar: 'للفشل', en: 'To failure', c: '#e2b24e' }
  ];

  var CSS = ''
    + '.stRow{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 8px}'
    + '.stRow button{flex:0 0 auto;padding:7px 11px;border-radius:999px;font:inherit;font-size:11.5px;font-weight:800;'
    + 'background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.14);color:#b9b2a4}'
    + '.stRow button.on{background:rgba(226,178,78,.18);border-color:rgba(226,178,78,.55);color:#e2b24e}'
    + '.stList{margin:6px 0 0;font-size:12px;color:#b9b2a4;line-height:1.9}'
    + '.stList b{color:#e2b24e;font-weight:800}';

  function css() {
    if (document.getElementById('stCss')) return;
    var s = document.createElement('style'); s.id = 'stCss'; s.textContent = CSS; document.head.appendChild(s);
  }

  function listHtml(exId) {
    var db = all(), k = todayKey() + '|' + exId, arr = db[k] || [];
    if (!arr.length) return '';
    return arr.map(function (x) {
      var names = (x.t || []).map(function (kk) { var t = TAGS.filter(function (z) { return z.k === kk; })[0]; return t ? T(t.ar, t.en) : ''; }).filter(Boolean).join(' + ');
      return '<span><b>' + T('مجموعة ' + x.n, 'Set ' + x.n) + ':</b> ' + names + '</span>';
    }).join('');
  }

  function attach(wrap, exId) {
    if (!wrap || wrap.querySelector('.stRow')) return;
    var row = document.createElement('div');
    row.className = 'stRow';
    row.innerHTML = TAGS.map(function (t) { return '<button type="button" data-k="' + t.k + '">' + T(t.ar, t.en) + '</button>'; }).join('');
    var lst = document.createElement('div');
    lst.className = 'stList';
    lst.innerHTML = listHtml(exId);
    wrap.insertBefore(row, wrap.firstChild);
    wrap.appendChild(lst);
    row.addEventListener('click', function (ev) {
      var b = ev.target && ev.target.closest ? ev.target.closest('button') : null;
      if (!b) return;
      var k = b.getAttribute('data-k');
      var db = all(), key = todayKey() + '|' + exId, arr = db[key] || [];
      var n = setCount(exId);
      var rec = arr.filter(function (x) { return x.n === n; })[0];
      if (!rec) { rec = { n: n, t: [] }; arr.push(rec); }
      var i = rec.t.indexOf(k);
      if (i >= 0) rec.t.splice(i, 1); else rec.t.push(k);
      if (!rec.t.length) arr = arr.filter(function (x) { return x !== rec; });
      db[key] = arr.slice(-12);
      put(db);
      b.classList.toggle('on');
      lst.innerHTML = listHtml(exId);
    });
  }

  function mount() {
    css();
    var v7 = document.getElementById('v7');
    if (!v7) return;
    var wraps = v7.querySelectorAll('.snWrap');
    for (var i = 0; i < wraps.length; i++) {
      var card = wraps[i].closest ? wraps[i].closest('.card') : null;
      var inp = card ? card.querySelector('input[id^="w_"]') : null;
      if (!inp) continue;
      var exId = (inp.id || '').slice(2);
      attach(wraps[i], exId);
      var lst = wraps[i].querySelector('.stList');
      if (lst) { var want = listHtml(exId); if (lst.innerHTML !== want) lst.innerHTML = want; }
    }
  }

  function boot() {
    mount();
    var n = 0;
    var iv = setInterval(function () { n++; mount(); if (n > 240) clearInterval(iv); }, 600);
    document.addEventListener('click', function () { setTimeout(mount, 400); }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
