/* v97-extra-foods.js — adds common Egyptian items that were missing from the food table,
   so a photo scan can match them instead of showing "not in the food list".
   Values are estimates per 100 g, same as the rest of the table. Nothing is overwritten:
   an item is only added when the table has no entry with the same name. */
(function () {
  'use strict';
  if (window.__pumpFoods2) return; window.__pumpFoods2 = 1;
  function norm(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
      .replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  var ADD = [
    { k: 'salsa', n: 'صلصة كشري', en: 'Koshari sauce', c: 50, p: 1.3 },
    { k: 'duqqa', n: 'دقة', en: 'Dukkah sauce', c: 30, p: 1 },
    { k: 'onion', n: 'بصل مقلي', en: 'Fried onions', c: 500, p: 6 }
  ];
  function apply() {
    var F = null;
    try { F = (typeof F !== 'undefined' && F) ? F : (window.F || null); } catch (e) { F = window.F || null; }
    if (!F) return false;
    var have = {};
    Object.keys(F).forEach(function (k) { var d = F[k]; if (d && d.n) have[norm(d.n)] = 1; });
    ADD.forEach(function (f) {
      if (have[norm(f.n)]) return;
      F['x_' + f.k] = { n: f.n, en: f.en, c: f.c, p: f.p };
    });
    return true;
  }
  if (!apply()) { var n = 0, iv = setInterval(function () { if (apply() || ++n > 80) clearInterval(iv); }, 250); }
})();
