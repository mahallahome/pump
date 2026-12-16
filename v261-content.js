/* v261-content.js — دفعة أكل للجيم: مكوّنات أساسية ناقصة + أطباق عالية البروتين.
   كل رقم هنا مش مكتوب بإيدي: المكوّنات الأساسية قيمها من USDA FoodData Central
   (رقم الـFDC مكتوب جنب كل واحد)، والأطباق بتتحسب من مكوّناتها بطريقة التطبيق نفسها.
   المصادر:
     flour     = USDA FDC 169761  Wheat flour, white, all-purpose        364 kcal / 10.3 P / 76.3 C / 1.0 F
     semolina  = USDA FDC 169715  Semolina, enriched                     360 kcal / 12.7 P / 72.8 C / 1.1 F
     drypasta  = USDA FDC 169736  Pasta, dry, enriched                   371 kcal / 13.0 P / 74.7 C / 1.5 F
     cocoa     = USDA FDC 19165   Cocoa, dry powder, unsweetened         228 kcal / 19.6 P / 57.9 C / 13.7 F
     raisin    = USDA FDC 168165  Raisins, dark, seedless                299 kcal /  3.3 P / 79.3 C / 0.3 F
   باقي المكوّنات موجودة في التطبيق من قبل وبنفس أرقام USDA. */
(function () {
  'use strict';
  if (window.__pumpMore261) return; window.__pumpMore261 = 1;

  function normName(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  function num(v) { v = +v; return isFinite(v) ? v : 0; }

  /* مكوّنات أساسية: القيم لكل ١٠٠ جم من المصدر المكتوب فوق */
  var BASE = [
    ['flour', 'دقيق أبيض', 'White flour', 364, 10.3, 76.3, 1.0],
    ['semolina', 'سميد', 'Semolina', 360, 12.7, 72.8, 1.1],
    ['drypasta', 'مكرونة ناشفة', 'Dry pasta', 371, 13, 74.7, 1.5],
    ['cocoa', 'كاكاو بودرة (غير محلّى)', 'Unsweetened cocoa powder', 228, 19.6, 57.9, 13.7],
    ['raisin', 'زبيب', 'Raisins', 299, 3.3, 79.3, 0.3]
  ];

  /* أطباق عالية البروتين: [key, ar, en, emoji, slot, pool, [[مكوّن, جرام], ...]] */
  var MEALADD = [
    ['g261_oats_whey', 'شوفان بالواي واللبن', 'Whey oats with milk', '🥣', 'b', 'P',
      [['oats', 60], ['whey', 30], ['milk', 200], ['banana', 80]]],
    ['g261_yogurt_whey', 'زبادي بالواي والعسل', 'Whey yogurt with honey', '🍶', 's', 'P',
      [['yogurt', 200], ['whey', 25], ['honey', 10]]],
    ['g261_protein_pancake', 'بان كيك بروتين', 'Protein pancakes', '🥞', 'b', 'P',
      [['flour', 40], ['egg', 50], ['eggwhite', 60], ['whey', 25], ['milk', 80], ['oil', 5]]],
    ['g261_fatta_beef', 'فتة باللحمة', 'Fatta with beef', '🍛', 'l', 'P',
      [['rice', 150], ['bread', 60], ['beef', 120], ['garlic', 8], ['ghee', 10], ['tomato', 80]]],
    ['g261_liver_tomato', 'كبدة بالطماطم', 'Liver with tomato', '🍳', 'l', 'P',
      [['kebda', 150], ['tomato', 120], ['garlic', 8], ['ghee', 8], ['pepper', 30]]],
    ['g261_chicken_pasta_yogurt', 'مكرونة بالفراخ والزبادي', 'Chicken pasta with yogurt', '🍝', 'l', 'P',
      [['drypasta', 90], ['chicken', 150], ['yogurt', 60], ['garlic', 6], ['oil', 5]]],
    ['g261_chicken_salad', 'سلطة فراخ بالزبادي', 'Chicken salad with yogurt', '🥗', 'd', 'P',
      [['chicken', 150], ['salad', 120], ['yogurt', 40], ['lemon', 10], ['oil', 5]]]
  ];

  function addBase(F, have) {
    var n = 0;
    for (var i = 0; i < BASE.length; i++) {
      var b = BASE[i], key = b[0];
      if (F[key] || have[normName(b[1])]) continue;
      F[key] = { n: b[1], en: b[2], c: b[3], p: b[4], cb: b[5], f: b[6] };
      have[normName(b[1])] = 1;
      n++;
      try { (window.PUMP_EN_NAMES || (window.PUMP_EN_NAMES = [])).push(b[1] + '|' + b[2]); } catch (e) {}
    }
    return n;
  }

  function addMeals(F, have) {
    var S = window.S || {}, R = (window.RMEALS || (window.RMEALS = []));
    var n = 0;
    for (var i = 0; i < MEALADD.length; i++) {
      var m = MEALADD[i], key = m[0], ar = m[1];
      if (F[key] || have[normName(ar)]) continue;
      var parts = m[6], tot = { c: 0, p: 0, cb: 0, f: 0 }, g = 0, ok = true;
      for (var j = 0; j < parts.length; j++) {
        var fk = parts[j][0], gr = num(parts[j][1]), it = F[fk];
        if (!it) { ok = false; break; }
        g += gr;
        tot.c += num(it.c) * gr / 100; tot.p += num(it.p) * gr / 100;
        tot.cb += num(it.cb) * gr / 100; tot.f += num(it.f) * gr / 100;
      }
      if (!ok || g <= 0) continue;
      F[key] = {
        n: ar, en: m[2],
        c: Math.round(tot.c / g * 1000) / 10,
        p: Math.round(tot.p / g * 1000) / 10,
        cb: Math.round(tot.cb / g * 1000) / 10,
        f: Math.round(tot.f / g * 1000) / 10
      };
      have[normName(ar)] = 1;
      var slot = m[4], pool = m[5];
      try { if (S[slot] && Array.isArray(S[slot][pool]) && S[slot][pool].indexOf(key) < 0) S[slot][pool].push(key); } catch (e) {}
      R.push({
        id: 'm261_' + (i + 1), cat: slot, n: ar, en: m[2], i: m[3], parts: parts,
        c: Math.round(tot.c), p: Math.round(tot.p * 10) / 10,
        cb: Math.round(tot.cb * 10) / 10, f: Math.round(tot.f * 10) / 10, g: g
      });
      n++;
      try { (window.PUMP_EN_NAMES || (window.PUMP_EN_NAMES = [])).push(ar + '|' + m[2]); } catch (e) {}
    }
    return n;
  }

  function init() {
    var F = (typeof F !== 'undefined' && F) ? F : window.F;
    if (!F) return;
    var have = {}, k;
    for (k in F) if (F[k] && F[k].n) have[normName(F[k].n)] = 1;
    var b = 0, m = 0;
    try { b = addBase(F, have); } catch (e) {}
    try { m = addMeals(F, have); } catch (e) {}
    try { window.__pump261 = { base: b, meals: m }; } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
