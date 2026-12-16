/* v199-portions.js — portion sizes for Egyptian dishes.
   Same data structure as every other dish: each variant is an entry whose ingredient grams are
   scaled (half / large) from the original dish, so its calories are computed from window.F by the
   app's own method. Nothing is hand-written. */
(function () {
  'use strict';
  if (window.__pumpPortions199) return; window.__pumpPortions199 = 1;

  // dish ids that get portion variants (Egyptian dishes, classic + the 198 batch)
  var IDS = [
    'كسكسي بالفراخ', 'كسكسي باللحمة', 'أم علي بالمكسرات الزيادة', 'رقاق باللبن', 'رقاق باللبن والعسل',
    'كسكسي باللبن', 'محشي بصل', 'طاجن عكاوي', 'قشطوطة', 'فتة بالثوم', 'مرقة دجاج بالرز',
    'ملوخية بالفراخ والرز', 'ملوخية باللحمة والرز', 'فتة بالحمام', 'حواوشي بالسلطة',
    'مكرونة بشاميل باللحمة', 'صينية رقاق باللحمة', 'كفتة داود باشا', 'ممبار بالرز',
    'طاجن بامية بالفراخ', 'بامية بالصلصة واللحمة', 'محشي كرنب بالكفتة', 'كباب بالرز'
  ];
  var SIZES = [
    { key: 'half', ar: 'نص حصة', en: 'half portion', f: 0.5 },
    { key: 'big', ar: 'حصة كبيرة', en: 'large portion', f: 1.5 }
  ];

  function num(v) { v = +v; return isFinite(v) ? v : 0; }
  function normName(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }

  function run() {
    var F = window.F, S = window.S || {}, R = window.RMEALS || (window.RMEALS = []);
    if (!F || !R.length) return 0;
    var have = {};
    for (var k in F) if (F[k] && F[k].n) have[normName(F[k].n)] = 1;
    var added = 0;
    for (var i = 0; i < R.length; i++) {
      var src = R[i];
      if (!src || IDS.indexOf(src.n) < 0 || !src.parts || !src.parts.length) continue;
      for (var s = 0; s < SIZES.length; s++) {
        var sz = SIZES[s], key = 'p199_' + normName(src.n).replace(/ /g, '_') + '_' + sz.key;
        var ar = src.n + ' - ' + sz.ar, en = (src.en || src.n) + ' - ' + sz.en;
        if (F[key] || have[normName(ar)]) continue;
        var parts = [], tot = { c: 0, p: 0, cb: 0, f: 0 }, g = 0, ok = true;
        for (var j = 0; j < src.parts.length; j++) {
          var fk = src.parts[j][0], gr = Math.round(num(src.parts[j][1]) * sz.f), it = F[fk];
          if (!it) { ok = false; break; }
          parts.push([fk, gr]); g += gr;
          tot.c += num(it.c) * gr / 100; tot.p += num(it.p) * gr / 100;
          tot.cb += num(it.cb) * gr / 100; tot.f += num(it.f) * gr / 100;
        }
        if (!ok || g <= 0) continue;
        F[key] = {
          n: ar, en: en,
          c: Math.round(tot.c / g * 1000) / 10, p: Math.round(tot.p / g * 1000) / 10,
          cb: Math.round(tot.cb / g * 1000) / 10, f: Math.round(tot.f / g * 1000) / 10
        };
        have[normName(ar)] = 1;
        var slot = src.cat, pool = src.pool;
        if (!pool) { pool = (src.p || 0) >= 20 ? 'P' : 'C'; }
        try { if (S[slot] && S[slot][pool] && S[slot][pool].indexOf(key) < 0) S[slot][pool].push(key); } catch (e) {}
        R.push({
          id: key, cat: slot, n: ar, en: en, i: src.i, parts: parts, portion: sz.key, of: src.id,
          c: Math.round(tot.c), p: Math.round(tot.p * 10) / 10,
          cb: Math.round(tot.cb * 10) / 10, f: Math.round(tot.f * 10) / 10, g: g
        });
        added++;
      }
    }
    return added;
  }

  function boot() { run(); setTimeout(run, 900); setTimeout(run, 2500); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
