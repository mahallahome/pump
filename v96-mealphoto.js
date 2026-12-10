/* v96-mealphoto.js — photo of a meal -> estimate (PRO). Lives inside the quick-log screen (v94).
   The photo is shrunk on the phone, sent to the app's server function, and not stored.
   The server only names the dishes and guesses grams. Calories come from our own food database,
   and the member reviews every item before it is logged. */
(function () {
  'use strict';
  if (window.__pumpMP) return; window.__pumpMP = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function isPro() { return (typeof PRO !== 'undefined') && !!PRO; }
  var NOTE_KEY = 'pump_mp_ok_v1', busy = false, items = [], photo = '', railTimer = null;

  /* protein-forward dishes from our own food table; the protein number is read from the
     table at runtime so the rail always shows our real values */
  var DISHES = [
    { n: 'صدور فراخ مشوية', en: 'Grilled chicken breast', f: 'img/dish-chicken.jpg' },
    { n: 'شيش طاووق', en: 'Shish tawook', f: 'img/dish-shish.jpg' },
    { n: 'لحمة مشوية قليلة الدهن', en: 'Lean grilled beef', f: 'img/dish-beef.jpg' },
    { n: 'ديك رومي مشوي', en: 'Roast turkey breast', f: 'img/dish-turkey.jpg' },
    { n: 'تونة (مصفّاة)', en: 'Tuna', f: 'img/dish-tuna.jpg' },
    { n: 'بيض مسلوق', en: 'Boiled eggs', f: 'img/dish-eggs.jpg' }
  ];  function dishProtein(d) {
    try {
      var r = window.__qa.search(d.n);
      for (var i = 0; i < r.length; i++) if (r[i].k === 'f' && window.__qa.norm(r[i].n) === window.__qa.norm(d.n)) return Math.round(r[i].p100);
      if (r.length && r[0].k === 'f') return Math.round(r[0].p100);
    } catch (e) {}
    return null;
  }

  var CSS = ''
    + '#mpRes{position:absolute;inset:0;z-index:6;background:var(--bg);display:none;flex-direction:column}'
    + '#mpRes.on{display:flex}'
    + '#mpRes .mp-top{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 12px) 14px 10px}'
    + '#mpRes .mp-ttl{flex:1;font-size:18px;font-weight:800;color:var(--ink)}'
    + '#mpRes .mp-ic{width:38px;height:38px;flex:none;border:1px solid var(--line);background:var(--soft);color:var(--ink);border-radius:12px;font-size:16px;font-family:inherit;cursor:pointer}'
    + '#mpRes .mp-scroll{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;padding:0 14px 24px}'
    + '#mpRes .mp-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:16px 2px 10px}'
    + '#mpRes .mp-count{font-size:16px;font-weight:800;color:var(--ink);margin:0}'
    + '#mpRes .mp-rail{position:relative;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;-ms-overflow-style:none;border-radius:22px;border:1px solid rgba(201,164,85,.28);background:linear-gradient(180deg,rgba(201,164,85,.10),rgba(201,164,85,0) 60%);padding:10px 0 12px;box-shadow:0 18px 40px -28px rgba(240,211,141,.55) inset}'
    + '#mpRes .mp-rail:before{content:"";position:absolute;inset:0;pointer-events:none;z-index:2;background:linear-gradient(90deg,var(--bg),transparent 12%,transparent 88%,var(--bg))}'
    + '#mpRes .mp-rail::-webkit-scrollbar{display:none}'
    + '#mpRes .mp-row{display:flex;direction:ltr;gap:10px;width:max-content}'
    + '#mpRes .mp-row.rev{display:none}'
    + '@keyframes mpA{from{transform:translateX(0)}to{transform:translateX(-33.3333%)}}'
    + '@keyframes mpB{from{transform:translateX(-25%)}to{transform:translateX(0)}}'
    + '@media (prefers-reduced-motion: reduce){#mpRes .mp-row,#mpRes .mp-row.rev{animation:none}}'
    + '#mpRes .mp-tile{position:relative;flex:none;width:96px;height:96px;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,.06);background:var(--card)}'
    + '#mpRes .mp-tile img{width:100%;height:100%;object-fit:cover;display:block}'
    + '#mpRes .mp-tile:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 42%,rgba(0,0,0,.82))}'
    + '#mpRes .mp-tn{position:absolute;inset-inline:7px;bottom:7px;z-index:1;font-size:10.5px;font-weight:800;line-height:1.25;color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.8)}'
    + '#mpRes .mp-chip{position:absolute;top:6px;inset-inline-start:6px;z-index:1;padding:3px 7px;border-radius:999px;background:rgba(10,8,4,.62);border:1px solid rgba(240,211,141,.5);color:#f0d38d;font-size:9.5px;font-weight:800;backdrop-filter:blur(4px)}'
    + '#mpRes .mp-hero{position:relative;border-radius:22px;overflow:hidden;border:1px solid var(--line);background:var(--card)}'
    + '#mpRes .mp-hero img{display:block;width:100%;height:190px;object-fit:cover}'
    + '#mpRes .mp-badge i{width:7px;height:7px;border-radius:50%;background:#f0d38d;display:inline-block}'
    + '#mpRes .mp-badge{position:absolute;top:12px;inset-inline-start:12px;display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;background:rgba(12,10,6,.72);border:1px solid rgba(201,164,85,.55);color:#f0d38d;font-size:12.5px;font-weight:800;backdrop-filter:blur(6px)}'
    + '#mpRes .mp-count{margin:16px 2px 12px;font-size:16px;font-weight:800;color:var(--ink)}'
    + '#mpRes .mp-c{border:1.5px solid var(--line);background:var(--card);border-radius:20px;padding:16px;margin-bottom:12px;opacity:.45;transition:border-color .15s,opacity .15s,background .15s}'
    + '#mpRes .mp-c.on{border-color:#c9a455;background:rgba(201,164,85,.09);opacity:1}'
    + '#mpRes .mp-r1{display:flex;align-items:flex-start;gap:12px}'
    + '#mpRes .mp-nm{flex:1;font-size:17px;font-weight:800;color:var(--ink);line-height:1.3;padding-top:2px}'
    + '#mpRes .mp-kc{flex:none;text-align:end;line-height:1}'
    + '#mpRes .mp-kc b{display:block;font-size:26px;font-weight:900;color:var(--ink);letter-spacing:-.5px}'
    + '#mpRes .mp-c.on .mp-kc b{color:#f0d38d}'
    + '#mpRes .mp-kc i{display:block;margin-top:5px;font-size:12px;font-style:normal;font-weight:700;color:var(--mute)}'
    + '#mpRes .mp-pick{display:inline-flex;align-items:center;gap:6px;margin-top:10px;padding:0;border:0;background:none;color:var(--mute);font-family:inherit;font-size:13.5px;font-weight:700;cursor:pointer;text-align:start}'
    + '#mpRes .mp-pick.add{color:#c9a455}'
    + '#mpRes .mp-pick u{text-decoration:none;border-bottom:1px dashed currentColor;padding-bottom:1px}'
    + '#mpRes .mp-r2{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:14px}'
    + '#mpRes .mp-st{display:flex;align-items:center;gap:2px;background:var(--soft);border:1px solid var(--line);border-radius:14px;padding:3px}'
    + '#mpRes .mp-st button{width:42px;height:42px;border:0;background:none;color:var(--ink);font-size:22px;font-weight:700;font-family:inherit;cursor:pointer;border-radius:11px}'
    + '#mpRes .mp-st button:active{background:rgba(255,255,255,.06)}'
    + '#mpRes .mp-g{min-width:86px;text-align:center;font-size:15px;font-weight:800;color:var(--ink)}'
    + '#mpRes .mp-on{font-size:13.5px;font-weight:800;color:var(--mute)}'
    + '#mpRes .mp-c.on .mp-on{color:#f0d38d}'
    + '#mpRes .mp-note{font-size:13px;line-height:1.7;color:var(--mute);margin:6px 2px 0}'
    + '#mpRes .mp-again{margin-top:14px;width:100%;height:48px;border-radius:14px;border:1px solid var(--line);background:var(--soft);color:var(--ink);font-family:inherit;font-size:15px;font-weight:800;cursor:pointer}'
    + '#mpRes .mp-foot{flex:none;padding:12px 14px calc(14px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--line);background:var(--bg)}'
    + '#mpRes .mp-tot{display:flex;align-items:baseline;justify-content:center;gap:6px;margin-bottom:10px}'
    + '#mpRes .mp-tot b{font-size:24px;font-weight:900;color:var(--ink);letter-spacing:-.5px}'
    + '#mpRes .mp-tot span{font-size:13px;font-weight:700;color:var(--mute)}'
    + '#mpRes .mp-tot em{font-style:normal;color:var(--line);font-size:14px}'
    + '#mpRes .mp-go{width:100%;height:54px;border:0;border-radius:16px;background:linear-gradient(180deg,#f0d38d,#c9a455);color:#150f05;font-family:inherit;font-size:16.5px;font-weight:900;cursor:pointer}'
    + '#mpRes .mp-go:disabled{opacity:.4}'
    + '#mpRes .mp-sheet{position:absolute;inset:0;z-index:7;background:rgba(0,0,0,.55);display:flex;align-items:flex-end}'
    + '#mpRes .mp-sh{width:100%;background:var(--bg);border-radius:22px 22px 0 0;border-top:1px solid var(--line);padding:16px 14px calc(16px + env(safe-area-inset-bottom,0px));max-height:78%;display:flex;flex-direction:column}'
    + '#mpRes .mp-sh-h{font-size:16px;font-weight:800;color:var(--ink);margin-bottom:12px}'
    + '#mpRes .mp-sh-l{overflow:auto;flex:1}'
    + '#mpRes .mp-sh-l button{display:block;width:100%;text-align:start;padding:15px 14px;margin-bottom:8px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:14px;font-family:inherit;font-size:15px;font-weight:700;cursor:pointer}'
    + '#mpRes .mp-sh-l button.sel{border-color:#c9a455;background:rgba(201,164,85,.12)}'
    + '#mpRes .mp-sh-l button.none{color:var(--mute);font-weight:600}'
    + '#mpRes .mp-sh-x{flex:none;margin-top:6px;width:100%;height:48px;border-radius:14px;border:1px solid var(--line);background:var(--soft);color:var(--ink);font-family:inherit;font-size:15px;font-weight:800;cursor:pointer}';

  function tok() {
    var fromLs = function () {
      try { var s = JSON.parse(localStorage.getItem('gymawi_sb') || 'null'); if (s && s.t) return s.t; } catch (e) {}
      return null;
    };
    var p = null;
    try { if (typeof pwTok === 'function') p = pwTok(); } catch (e) {}
    if (p && typeof p.then === 'function') return p.then(function (t) { return t || fromLs(); });
    return Promise.resolve(p || fromLs());
  }
  function box() { return document.getElementById('qaPhoto'); }
  function say(html) { var b = box(); if (b) b.innerHTML = html; }
  function err(m) { say('<div class="qa-e">' + m + '</div>' + btn()); wire(); }

  function btn() {
    return '<button class="qa-add" id="mpGo" type="button" style="width:100%;margin-bottom:6px">📷 ' + T('صوّر أكلتك', 'Photo of your meal') + ' · PRO</button>'
      + '<div class="qa-k" style="margin-bottom:12px">' + T('تقدير تقريبي. الصورة بتتبعت للتحليل ومبتتخزنش.', 'Rough estimate. The photo is sent for analysis and not stored.') + '</div>';
  }

  function shrink(file) {
    /* read through a data: URL — the app's CSP allows img-src data: but not blob: */
    return new Promise(function (ok, no) {
      var fr = new FileReader();
      fr.onerror = function () { no(new Error('read')); };
      fr.onload = function () {
        var img = new Image();
        img.onload = function () {
          var m = 900, r = Math.min(1, m / Math.max(img.width, img.height)), c = document.createElement('canvas');
          c.width = Math.round(img.width * r) || 1; c.height = Math.round(img.height * r) || 1;
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          var d = c.toDataURL('image/jpeg', 0.72);
          ok({ url: d, b64: d.split(',')[1] });
        };
        img.onerror = function () { no(new Error('img')); };
        img.src = String(fr.result);
      };
      fr.readAsDataURL(file);
    });
  }

  function opts(name) {
    var q = window.__qa; if (!q) return [];
    var res = q.search(name) || [];
    if (!res.length) {
      var t = String(name || '').replace(/^ال/, '');
      if (t !== name) res = q.search(t) || [];
    }
    if (!res.length) {
      var w = String(name || '').split(/\s+/)[0];
      if (w && w !== name) res = q.search(w) || [];
    }
    /* a dish whose name is exactly what the photo says goes first, so a long ready meal cannot push it out */
    var nn = q.norm(name), ex = [], rest = [], all = [];
    try { all = q.all() || []; } catch (e) {}
    all.forEach(function (r) { if (r && r.n && q.norm(r.n) === nn) ex.push(r); });
    res.forEach(function (r) { if (ex.indexOf(r) < 0 && q.norm(r.n) !== nn) rest.push(r); });
    return ex.concat(rest).slice(0, 8);
  }
  function itemName(it) { return it.o[it.pick] || null; }
  function kcal(it) { var m = itemName(it); return m ? Math.round(m.c100 * it.g / 100) : null; }
  function totals() {
    var c = 0, p = 0;
    items.forEach(function (it) {
      var m = itemName(it);
      if (it.on && m) { c += m.c100 * it.g / 100; p += m.p100 * it.g / 100; }
    });
    return [Math.round(c), Math.round(p * 10) / 10];
  }

  function show(list) {
    var q = window.__qa;
    items = list.map(function (x, i) {
      var ar = x.name_ar || x.name_en || '';
      /* English mode: the app's data is already in English, so look the dish up by OUR English name for it */
      var tr = null;
      try { if (EN() && x.name_ar && window.pumpNameTranslate) tr = window.pumpNameTranslate(x.name_ar); } catch (e) {}
      if (tr) ar = tr;
      /* English mode never shows an Arabic name: an entry with no English name is dropped */
      var n = q ? q.norm(ar) : '';
      /* English mode never shows an Arabic name: an entry with no English name is dropped,
         unless it is the very same dish the photo showed, which then keeps the photo's name */
      var o = opts(ar);
      if (!o.length && x.name_en) o = opts(x.name_en);
      o = o.filter(function (r) { return !EN() || r.en || (q && q.norm(r.n) === n); });
      var pick = -1, exact = false, j;
      for (j = 0; j < o.length; j++) if (q && q.norm(o[j].n) === n) { pick = j; exact = true; break; }
      if (pick < 0) for (j = 0; j < o.length; j++) {
        var rn = q ? q.norm(o[j].n) : '';
        if (rn && rn.length <= n.length + 6 && (rn.indexOf(n) === 0 || n.indexOf(rn) === 0)) { pick = j; break; }
      }
      if (pick < 0) {
        /* pre-fill the closest dish so the member only has to confirm it, but leave it off */
        var bl = 1e9;
        for (j = 0; j < o.length; j++) {
          var rr = q ? q.norm(o[j].n) : '';
          if (rr.indexOf(n) > -1 && rr.length < bl) { pick = j; bl = rr.length; }
        }
      }
      /* English name: our own table wins over the model's wording */
      var own = tr || ((pick > -1 && o[pick] && o[pick].en) ? o[pick].en : '');
      var nm = EN() ? (own || x.name_en || ar) : ar;
      if (EN() && nm && !own) nm = nm.charAt(0).toUpperCase() + nm.slice(1).toLowerCase();
      return { n: nm, ar: ar, g: x.grams, o: o, pick: pick, on: pick > -1 };
    });
    openRes();
  }

  function res() { return document.getElementById('mpRes'); }
  function openRes() {
    var qa = document.getElementById('qa'); if (!qa) return;
    var r = res();
    if (!r) {
      r = document.createElement('div'); r.id = 'mpRes';
      r.innerHTML = '<div class="mp-top"><button class="mp-ic" id="mpBack" type="button">✕</button><div class="mp-ttl"></div></div>'
        + '<div class="mp-scroll"><div class="mp-rail" id="mpRail"></div>'
        + '<div class="mp-head"><span class="mp-badge" style="position:static"><i></i>' + T('تحليل ذكي', 'Smart scan') + '</span><div class="mp-count" id="mpCount"></div></div>'
        + '<div id="mpCards"></div><div class="mp-note" id="mpNote"></div>'
        + '<button class="mp-again" id="mpAgain" type="button">' + T('صوّر تاني', 'Retake the photo') + '</button></div>'
        + '<div class="mp-foot"><div class="mp-tot"><b id="mpT">0</b><span>' + T('سعر', 'kcal') + '</span><em>·</em><b id="mpP">0</b><span>' + T('جم بروتين', 'g protein') + '</span></div>'
        + '<button class="mp-go" id="mpAdd" type="button">' + T('أضف لليوم', 'Add to today') + '</button></div>';
      qa.appendChild(r);
      var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
      document.getElementById('mpBack').onclick = closeRes;
      document.getElementById('mpAgain').onclick = function () { closeRes(); say(btn()); wire(); };
      document.getElementById('mpAdd').onclick = addAll;
    }
    r.querySelector('.mp-ttl').textContent = T('نتيجة التحليل', 'Your meal');
    buildRail();
    var n = items.length;
    document.getElementById('mpCount').textContent = EN()
      ? ('We found ' + n + (n === 1 ? ' item' : ' items'))
      : (n === 1 ? 'لقينا صنف واحد' : n === 2 ? 'لقينا صنفين' : 'لقينا ' + n + ' أصناف');
    document.getElementById('mpNote').textContent = T('الأرقام تقدير من صورة، والسعرات محسوبة من قاعدة أكلنا. راجع كل صنف قبل ما تضيفه.', 'Numbers are a guess from a photo; calories come from our own food list. Check each item before adding.');
    r.classList.add('on');
    drawCards();
  }
  function buildRail() {
    var host = document.getElementById('mpRail'); if (!host) return;
    var tile = function (d) {
      var p = dishProtein(d);
      return '<div class="mp-tile"><img src="' + d.f + '" alt="" >'
        + (p ? '<span class="mp-chip">' + p + T(' جم بروتين', ' g protein') + '</span>' : '')
        + '<span class="mp-tn">' + (EN() ? d.en : d.n) + '</span></div>';
    };
    var a = DISHES.map(tile).join('');

    host.innerHTML = '<div class="mp-row">' + a + a + a + '</div>';
    /* move the band by scrolling, not by a CSS transform: scrollLeft behaves the same
       in right-to-left and left-to-right layouts */
    if (railTimer) clearInterval(railTimer);
    var row = host.querySelector('.mp-row');
    var reduce = false;
    try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    if (!row || reduce) return;
    var setW = function () { return Math.max(1, Math.round(row.scrollWidth / 3)); };
    var base = null;
    railTimer = setInterval(function () {
      if (!document.getElementById('mpRail') || !document.body.contains(row)) { clearInterval(railTimer); railTimer = null; return; }
      var w = setW();
      if (base === null) { base = w; row.scrollLeft = w; }
      row.scrollLeft += 1;
      if (row.scrollLeft >= w * 2) row.scrollLeft -= w;
      if (row.scrollLeft < w) row.scrollLeft += w;
    }, 28);
  }
  function closeRes() { var r = res(); if (r) r.classList.remove('on'); }

  function drawCards() {
    var host = document.getElementById('mpCards'); if (!host) return;
    host.innerHTML = items.map(function (it, i) {
      var k = kcal(it), m = itemName(it);
      var q = window.__qa, same = false;
      try { same = !!(m && q && q.norm(m.n) === q.norm(it.ar)); } catch (e) {}
      var sub = !m
        ? '<button class="mp-pick add" data-i="' + i + '">' + T('أضفها بنفسك', 'Add it yourself') + ' ⌄</button>'
        : same
          ? '<button class="mp-pick" data-i="' + i + '">✓ ' + T('من قاعدة الأكل', 'From the food list') + '</button>'
          : '<button class="mp-pick" data-i="' + i + '"><u>' + (EN() ? (m.en || it.n) : m.n) + '</u> ⌄</button>';
      return '<div class="mp-c' + (it.on ? ' on' : '') + '" data-i="' + i + '">'
        + '<div class="mp-r1"><div class="mp-nm">' + it.n + '</div>'
        + '<div class="mp-kc"><b>' + (k === null ? '—' : k) + '</b>' + (k === null ? '' : '<i>' + T('سعر', 'kcal') + '</i>') + '</div></div>'
        + sub
        + '<div class="mp-r2"><div class="mp-st"><button class="mp-m" data-i="' + i + '" type="button">−</button>'
        + '<span class="mp-g">' + it.g + ' ' + T('جم', 'g') + '</span>'
        + '<button class="mp-p" data-i="' + i + '" type="button">+</button></div>'
        + '<span class="mp-on">' + (it.on ? T('متحسوب', 'Counted') : T('مش متحسوب', 'Not counted')) + '</span></div></div>';
    }).join('');

    host.querySelectorAll('.mp-c').forEach(function (el) {
      el.onclick = function (e) {
        if (e.target.closest('.mp-st') || e.target.closest('.mp-pick')) return;
        var i = +el.getAttribute('data-i');
        if (items[i].pick < 0) { sheet(i); return; }
        items[i].on = !items[i].on; drawCards();
      };
    });
    host.querySelectorAll('.mp-m').forEach(function (b) {
      b.onclick = function (e) { e.stopPropagation(); var i = +b.getAttribute('data-i'); items[i].g = Math.max(10, items[i].g - 25); drawCards(); };
    });
    host.querySelectorAll('.mp-p').forEach(function (b) {
      b.onclick = function (e) { e.stopPropagation(); var i = +b.getAttribute('data-i'); items[i].g = Math.min(1500, items[i].g + 25); drawCards(); };
    });
    host.querySelectorAll('.mp-pick').forEach(function (b) {
      b.onclick = function (e) { e.stopPropagation(); sheet(+b.getAttribute('data-i')); };
    });
    upd();
  }

  function sheet(i) {
    var r = res(); if (!r) return;
    var it = items[i], old = r.querySelector('.mp-sheet'); if (old) old.remove();
    var d = document.createElement('div'); d.className = 'mp-sheet';
    d.innerHTML = '<div class="mp-sh"><div class="mp-sh-h">' + T('اختار الصنف الصح', 'Pick the right dish') + '</div><div class="mp-sh-l">'
      + it.o.map(function (x, j) {
        return '<button type="button" data-j="' + j + '" class="' + (j === it.pick ? 'sel' : '') + '">' + (EN() ? (x.en || it.n) : x.n) + '</button>';
      }).join('')
      + '<button type="button" data-j="-1" class="none' + (it.pick < 0 ? ' sel' : '') + '">' + T('مش في قاعدة الأكل', 'Not in the food list') + '</button>'
      + '</div><button class="mp-sh-x" type="button">' + T('إلغاء', 'Cancel') + '</button></div>';
    r.appendChild(d);
    d.onclick = function (e) { if (e.target === d) d.remove(); };
    d.querySelector('.mp-sh-x').onclick = function () { d.remove(); };
    d.querySelectorAll('.mp-sh-l button').forEach(function (b) {
      b.onclick = function () {
        var j = +b.getAttribute('data-j');
        it.pick = j;
        it.on = j > -1;
        d.remove(); drawCards();
      };
    });
  }

  function upd() {
    var t = totals();
    var a = document.getElementById('mpT'), b = document.getElementById('mpP'), g = document.getElementById('mpAdd');
    if (a) a.textContent = t[0]; if (b) b.textContent = t[1];
    if (g) g.disabled = t[0] < 10;
  }

  function addAll() {
    var t = totals();
    if (t[0] < 10) { window.__qa.toast(T('فعّل صنف الأول', 'Turn on an item first')); return; }
    if (items.some(function (it) { return it.on && (it.g < 10 || it.g > 1500); })) { window.__qa.toast(T('الجرامات من 10 لـ 1500', 'Grams: 10 to 1500')); return; }
    window.__qa.toast(window.__qa.add(t[0], t[1]) ? T('اتضافت ✓', 'Added ✓') : T('مش قادر أضيف', 'Could not add'));
    closeRes(); say(btn()); wire();
  }

  function send(b64) {
    say('<div class="qa-e">' + T('بحلّل الصورة… ممكن ياخد ثواني', 'Analysing the photo… may take a few seconds') + '</div>');
    var cfg = (typeof GCFG !== 'undefined') ? GCFG : null;
    if (!cfg || !cfg.url) { err(T('مش قادر أوصل للسيرفر.', 'Cannot reach the server.')); busy = false; return; }
    tok().then(function (t) {
      if (!t) { err(T('سجّل دخولك الأول.', 'Please sign in first.')); busy = false; return; }
      var post = function (attempt) {
        return fetch(cfg.url + '/functions/v1/meal-photo', {
          method: 'POST',
          headers: { 'apikey': cfg.anon || '', 'Authorization': 'Bearer ' + t, 'Content-Type': 'application/json' },
          body: JSON.stringify({ img: b64, mime: 'image/jpeg' })
        }).then(function (r) {
          /* Google is busy in spikes; the server already retried, so try once more from here
             instead of showing the member a failure */
          if (r.status === 429 && attempt < 1) {
            say('<div class="qa-e">' + T('الخدمة مشغولة، بحاول تاني…', 'The service is busy, trying again…') + '</div>');
            return new Promise(function (ok) { setTimeout(ok, 2400); }).then(function () { return post(attempt + 1); });
          }
          busy = false;
          if (r.status === 401) return err(T('سجّل دخولك الأول.', 'Please sign in first.'));
          if (r.status === 402) return err(T('وصلت للحد اليومي للصور أو الميزة للمشتركين بس.', 'Daily photo limit reached, or this is for subscribers only.'));
          if (r.status === 429) return err(T('الخدمة مشغولة دلوقتي. جرّب كمان شوية. ماتحسبتش عليك.', 'The service is busy. Try again soon. It did not count against you.'));
          if (!r.ok) return err(T('حصلت مشكلة. جرّب تاني.', 'Something went wrong. Try again.'));
          return r.json().then(function (j) {
            if (j.not_food || !j.items || !j.items.length) return err(T('مش شايف أكل في الصورة. جرّب صورة أوضح.', 'No food seen in the photo. Try a clearer one.'));
            show(j.items);
          });
        });
      };
      return post(0);
    }).catch(function () { busy = false; err(T('مفيش اتصال. جرّب تاني.', 'No connection. Try again.')); });
  }

  function pick() {
    if (busy) return;
    if (!isPro()) { var o = document.getElementById('qa'); if (o) o.classList.remove('on'); document.body.style.overflow = ''; if (typeof tab === 'function') tab(18); return; }
    var go = function () {
      var f = document.createElement('input'); f.type = 'file'; f.accept = 'image/*'; f.setAttribute('capture', 'environment');
      f.onchange = function () {
        var file = f.files && f.files[0]; if (!file) return;
        busy = true; say('<div class="qa-e">' + T('بجهّز الصورة…', 'Preparing the photo…') + '</div>');
        shrink(file).then(function (p) { photo = p.url; send(p.b64); })
          .catch(function () { busy = false; err(T('الصورة مش مفهومة. جرّب تاني.', 'Could not read that photo. Try again.')); });
      };
      f.click();
    };
    var ok = false; try { ok = localStorage.getItem(NOTE_KEY) === '1'; } catch (e) {}
    if (ok) { go(); return; }
    var msg = T('الصورة هتتبعت لسيرفر التطبيق وبعدها لخدمة Gemini من جوجل عشان تقدّر الأكلة. مبتتخزنش عندنا. الخدمة مجانية من جوجل، فممكن تستخدم الصور لتحسين منتجاتها. متصوّرش وشّك ولا ورق فيه بياناتك. موافق؟', 'The photo is sent to the app server and then to Google Gemini to estimate the meal. We do not store it. This is Google\'s free service, so Google may use photos to improve its products. Do not photograph your face or papers with your details. OK?');
    if (window.confirm(msg)) { try { localStorage.setItem(NOTE_KEY, '1'); } catch (e) {} go(); }
  }
  function wire() { var g = document.getElementById('mpGo'); if (g) g.onclick = pick; }

  function mount() {
    if (document.getElementById('qaPhoto')) return;
    var qb = document.querySelector('#qa .qa-b'); if (!qb) return;
    var d = document.createElement('div'); d.id = 'qaPhoto'; d.innerHTML = btn();
    qb.insertBefore(d, qb.firstChild); wire();
  }
  var tries = 0, iv = setInterval(function () { mount(); if (document.getElementById('qaPhoto') || ++tries > 60) clearInterval(iv); }, 500);
})();
