/* v174-more-foods5.js — جولة محتوى سادسة: أطباق مصرية وعربية أكتر (نفس طريقة الحساب من جداول التطبيق)
   كل طبق بيتحسب من مكوّناته في window.F، وبيتضاف لمجموعات خطة الأسبوع، ومش بيتكرر بالاسم. */
(function () {
  'use strict';
  if (window.__pumpMore174) return; window.__pumpMore174 = 1;

  function normName(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  function num(v) { v = +v; return isFinite(v) ? v : 0; }

  var MEALADD = [
    ["m174_oats_milk_banana","شوفان بالحليب والموز","Oats with milk and banana","🥣","b","C",[["oats",60],["milk",200],["banana",100]]],
    ["m174_oats_honey_almond","شوفان بالعسل واللوز","Oats with honey and almonds","🥣","b","C",[["oats",60],["milk",180],["honey",20],["almond",15]]],
    ["m174_avocado_toast_egg","توست أفوكادو وبيض","Avocado toast with egg","🥑","b","P",[["bread",80],["avocado",80],["egg",100]]],
    ["m174_white_cheese_plate","جبنة بيضاء بالطماطم والخيار","White cheese with tomato and cucumber","🧀","b","P",[["whitecheese",80],["tomato",80],["cucumber",80],["bread",60]]],
    ["m174_egg_spinach","بيض بالسبانخ","Eggs with spinach","🍳","b","P",[["egg",150],["spinach",120],["oil",5]]],
    ["m174_banana_pancake","بان كيك الشوفان بالموز","Banana oat pancakes","🥞","b","C",[["oats",60],["egg",100],["banana",100],["milk",60]]],
    ["m174_molokhia_chicken_rice","ملوخية بالفراخ والرز","Molokhia with chicken and rice","🍲","l","P",[["molokhia",250],["chicken",130],["rice",150]]],
    ["m174_kofta_rice_salad","كفتة بالرز والسلطة","Kofta with rice and salad","🍢","l","P",[["kofta",150],["rice",150],["salad",100]]],
    ["m174_hawawshi_salad","حواوشي بالسلطة","Hawawshi with salad","🥙","l","P",[["hawawshi",200],["salad",100]]],
    ["m174_shrimp_rice","جمبري بالرز","Shrimp with rice","🍤","l","P",[["shrimp",180],["rice",150],["tomato",60]]],
    ["m174_salmon_potato","سلمون بالبطاطس","Salmon with potatoes","🐟","l","P",[["salmon",150],["potato",200],["oil",5]]],
    ["m174_okra_beef_rice","بامية بالصلصة واللحمة","Okra with beef and rice","🍲","l","P",[["okra",250],["beef",100],["rice",120]]],
    ["m174_cabbage_chicken","محشي كرنب بالفراخ","Stuffed cabbage with chicken","🥬","l","P",[["cabbage",220],["chicken",120]]],
    ["m174_pasta_beef_sauce","مكرونة باللحمة والصلصة","Pasta with beef and tomato sauce","🍝","l","P",[["pasta",180],["beef",100],["tomato",80],["oil",5]]],
    ["m174_greenbeans_beef_rice","فاصوليا خضراء باللحمة","Green beans with beef and rice","🫛","l","P",[["greenbeans",200],["beef",100],["rice",120]]],
    ["m174_lentil_soup_bread_lemon","شوربة عدس بالعيش والليمون","Lentil soup with bread and lemon","🥣","l","C",[["lentilsoup",300],["bread",60],["lemon",20]]],
    ["m174_kawareeh_rice","كوارع بالرز","Trotters with rice","🍲","l","P",[["kawareeh",200],["rice",150]]],
    ["m174_tuna_lettuce_salad","سلطة تونة بالخس","Tuna lettuce salad","🥗","d","P",[["tuna",120],["lettuce",100],["tomato",80],["oil",5]]],
    ["m174_feta_cucumber_olive","فيتا بالخيار والزيتون","Feta with cucumber and olives","🧀","d","P",[["feta",80],["cucumber",100],["olive",20],["bread",60]]],
    ["m174_sweetpotato_chicken","بطاطا مشوية بالفراخ","Baked sweet potato with chicken","🍠","d","P",[["sweetpotato",200],["chicken",130]]],
    ["m174_shakshuka_cheese","شكشوكة بالجبنة البيضاء","Shakshuka with white cheese","🍳","d","P",[["shakshuka",200],["whitecheese",60],["bread",60]]],
    ["m174_sardine_bread_lemon","سردين بالعيش والليمون","Sardines with bread and lemon","🐟","d","P",[["sardine",120],["bread",80],["lemon",20]]],
    ["m174_cauliflower_tahini","قرنبيط بالطحينة","Cauliflower with tahini","🥦","d","C",[["cauliflower",220],["tahini",25]]],
    ["m174_dates_almond","تمر باللوز","Dates with almonds","🌴","s","C",[["dates",60],["almond",20]]],
    ["m174_yogurt_strawberry_banana","زبادي بالفراولة والموز","Yogurt with strawberry and banana","🍓","s","P",[["yogurt",170],["strawberry",100],["banana",80]]],
    ["m174_mango_milk_shake","عصير مانجو بالحليب","Mango milkshake","🥤","s","C",[["mango",150],["milk",200]]],
    ["m174_dark_choc_walnut","شيكولاتة داكنة بالعين جمل","Dark chocolate with walnuts","🍫","s","C",[["darkchoc",25],["walnut",20]]],
    ["m174_pistachio_snack","فستق سناك","Pistachio snack","🥜","s","C",[["pistachio",30]]]
  ];

  function addMeals() {
    var F = (typeof F !== 'undefined' && F) ? F : window.F;
    if (!F) return 0;
    var S = window.S || {}, R = (window.RMEALS || (window.RMEALS = []));
    var have = {}, k;
    for (k in F) if (F[k] && F[k].n) have[normName(F[k].n)] = 1;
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
        id: 'm174_' + (i + 1), cat: slot, n: ar, en: m[2], i: m[3], parts: parts,
        c: Math.round(tot.c), p: Math.round(tot.p * 10) / 10,
        cb: Math.round(tot.cb * 10) / 10, f: Math.round(tot.f * 10) / 10, g: g
      });
      n++;
      try { (window.PUMP_EN_NAMES || (window.PUMP_EN_NAMES = [])).push(ar + '|' + m[2]); } catch (e) {}
    }
    return n;
  }

  function init() {
    var n = 0;
    try { n = addMeals(); } catch (e) {}
    try { window.__pump174 = { meals: n }; } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
