/* v175-more-foods6.js — جولة محتوى سابعة: أطباق أكتر (نفس طريقة الحساب من جداول التطبيق)
   كل طبق بيتحسب من مكوّناته في window.F، وبيتضاف لمجموعات خطة الأسبوع، ومش بيتكرر بالاسم. */
(function () {
  'use strict';
  if (window.__pumpMore175) return; window.__pumpMore175 = 1;

  function normName(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  function num(v) { v = +v; return isFinite(v) ? v : 0; }

  var MEALADD = [
    ["m175_oats_apple","شوفان بالتفاح واللبن","Oats with apple and milk","🥣","b","C",[["oats",60],["milk",200],["apple",120]]],
    ["m175_mozz_tomato_toast","توست موتزاريلا وطماطم","Mozzarella and tomato toast","🧀","b","P",[["bread",80],["mozz",60],["tomato",80]]],
    ["m175_cheese_omelette","عجة بالجبنة البيضاء","Omelette with white cheese","🍳","b","P",[["egg",150],["whitecheese",50],["oil",5]]],
    ["m175_tuna_lettuce_sandwich","ساندوتش تونة بالخس","Tuna lettuce sandwich","🥪","b","P",[["bread",80],["tuna",100],["lettuce",50]]],
    ["m175_sweetpotato_yogurt","بطاطا مشوية بالزبادي","Baked sweet potato with yogurt","🍠","b","P",[["sweetpotato",200],["yogurt",120]]],
    ["m175_foul_olive_tomato","فول بالزيتون والطماطم","Foul with olives and tomato","🫘","b","P",[["foultahini",220],["olive",20],["tomato",80]]],
    ["m175_kofta_tahini","كفتة بالطحينة","Kofta with tahini","🍢","l","P",[["kofta",160],["tahini",25],["bread",60]]],
    ["m175_salmon_rice","سلمون بالرز","Salmon with rice","🐟","l","P",[["salmon",150],["rice",160]]],
    ["m175_shrimp_garlic_lemon","جمبري بالثوم والليمون","Shrimp with garlic and lemon","🍤","l","P",[["shrimp",180],["garlic",10],["lemon",25],["oil",6]]],
    ["m175_beef_potato","لحمة مشوية بالبطاطس","Grilled beef with potatoes","🥩","l","P",[["beef",150],["potato",220],["oil",5]]],
    ["m175_molokhia_beef_rice","ملوخية باللحمة والرز","Molokhia with beef and rice","🍲","l","P",[["molokhia",250],["beef",110],["rice",140]]],
    ["m175_cabbage_kofta","محشي كرنب بالكفتة","Stuffed cabbage with kofta","🥬","l","P",[["cabbage",200],["kofta",130]]],
    ["m175_chicken_broccoli_rice","فراخ مشوية بالبروكلي","Grilled chicken with broccoli and rice","🍗","l","P",[["chicken",150],["broccoli",150],["rice",130]]],
    ["m175_rice_shrimp_peas","رز بالجمبري والبسلة","Rice with shrimp and peas","🍚","l","P",[["rice",170],["shrimp",120],["peas",100]]],
    ["m175_tuna_tomato_rice","طاجن تونة بالطماطم والرز","Tuna tomato bake with rice","🍲","l","P",[["tuna",130],["tomato",120],["rice",140],["oil",5]]],
    ["m175_lentil_carrot_soup","شوربة عدس بالجزر","Lentil soup with carrots","🥣","l","C",[["lentilsoup",300],["carrot",80],["bread",50]]],
    ["m175_veg_pasta","مكرونة بالخضار","Pasta with vegetables","🍝","l","C",[["pasta",180],["zucchini",120],["carrot",80],["oil",6]]],
    ["m175_potato_beef_oven","بطاطس باللحمة في الفرن","Potato and beef bake","🍲","l","P",[["potato",230],["beef",130],["onion",50],["oil",5]]],
    ["m175_sardine_rice","سردين بالرز والسلطة","Sardines with rice and salad","🐟","l","P",[["sardine",130],["rice",150],["salad",100]]],
    ["m175_avocado_tuna_salad","سلطة أفوكادو وتونة","Avocado tuna salad","🥗","d","P",[["avocado",90],["tuna",120],["lettuce",80],["oil",6]]],
    ["m175_cheese_olive_salad","سلطة جبنة بيضاء وزيتون","White cheese and olive salad","🥗","d","P",[["whitecheese",90],["olive",25],["cucumber",100],["oil",5]]],
    ["m175_cauliflower_lemon","قرنبيط مسلوق بالليمون","Cauliflower with lemon","🥦","d","C",[["cauliflower",250],["lemon",25],["oil",6]]],
    ["m175_zucchini_egg","كوسة بالبيض","Zucchini with eggs","🍳","d","P",[["zucchini",200],["egg",120],["oil",5]]],
    ["m175_spinach_cheese","سبانخ بالجبنة البيضاء","Spinach with white cheese","🥬","d","P",[["spinach",180],["whitecheese",70]]],
    ["m175_eggplant_tahini","باذنجان مشوي بالطحينة","Grilled eggplant with tahini","🍆","d","C",[["eggplant",220],["tahini",25],["bread",50]]],
    ["m175_yogurt_honey_almond","زبادي بالعسل واللوز","Yogurt with honey and almonds","🍯","s","P",[["yogurt",170],["honey",20],["almond",15]]],
    ["m175_banana_peanut","موز بالفول السوداني","Banana with peanuts","🍌","s","C",[["banana",120],["peanut",20]]],
    ["m175_orange_juice","عصير برتقال طبيعي","Fresh orange juice","🍊","s","C",[["orange",250]]],
    ["m175_apple_yogurt","تفاح وزبادي","Apple with yogurt","🍎","s","P",[["apple",150],["yogurt",150]]],
    ["m175_chia_milk","بذور شيا باللبن","Chia with milk","🥛","s","C",[["chia",15],["milk",220]]],
    ["m175_mango_yogurt","مانجو بالزبادي","Mango with yogurt","🥭","s","P",[["mango",150],["yogurt",150]]],
    ["m175_coconut_dates","جوز هند بالتمر","Coconut with dates","🥥","s","C",[["coconut",25],["dates",60]]],
    ["m175_cashew_snack","كاجو سناك","Cashew snack","🥜","s","C",[["cashew",30]]]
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
        id: 'm175_' + (i + 1), cat: slot, n: ar, en: m[2], i: m[3], parts: parts,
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
    try { window.__pump175 = { meals: n }; } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
