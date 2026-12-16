/* v177-more-foods8.js — جولة محتوى تاسعة: أطباق أكتر (نفس طريقة الحساب من جداول التطبيق)
   كل طبق بيتحسب من مكوّناته في window.F، وبيتضاف لمجموعات خطة الأسبوع، ومش بيتكرر بالاسم. */
(function () {
  'use strict';
  if (window.__pumpMore177) return; window.__pumpMore177 = 1;

  function normName(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  function num(v) { v = +v; return isFinite(v) ? v : 0; }

  var MEALADD = [
    ["m177_oats_mango","شوفان بالمانجو","Oats with mango","🥣","b","C",[["oats",60],["milk",200],["mango",120]]],
    ["m177_oats_walnut_dates","شوفان بالجوز والتمر","Oats with walnuts and dates","🥣","b","C",[["oats",60],["milk",180],["walnut",15],["dates",30]]],
    ["m177_avocado_tomato_toast","توست أفوكادو وطماطم","Avocado and tomato toast","🥑","b","C",[["bread",80],["avocado",80],["tomato",70]]],
    ["m177_zucchini_omelette","عجة بالكوسة","Zucchini omelette","🍳","b","P",[["egg",150],["zucchini",120],["oil",5]]],
    ["m177_cheese_cucumber_sandwich","ساندوتش جبنة بيضاء وخيار","White cheese and cucumber sandwich","🥪","b","P",[["bread",80],["whitecheese",70],["cucumber",80]]],
    ["m177_egg_mozz","بيض بالجبنة الموتزاريلا","Eggs with mozzarella","🍳","b","P",[["egg",150],["mozz",50],["oil",4]]],
    ["m177_yogurt_oats_banana","زبادي بالشوفان والموز","Yogurt with oats and banana","🥣","b","P",[["yogurt",170],["oats",40],["banana",100]]],
    ["m177_sweetpotato_tahini","بطاطا مشوية بالطحينة","Baked sweet potato with tahini","🍠","b","C",[["sweetpotato",220],["tahini",20]]],
    ["m177_chicken_lemon_olive","فراخ بالليمون والزيتون","Chicken with lemon and olives","🍗","l","P",[["chicken",160],["lemon",25],["olive",20],["rice",140]]],
    ["m177_beef_onion_pepper","لحمة بالبصل والفلفل","Beef with onions and peppers","🥩","l","P",[["beef",150],["onion",60],["pepper",60],["rice",140]]],
    ["m177_kofta_zucchini","كفتة بالكوسة","Kofta with zucchini","🍢","l","P",[["kofta",150],["zucchini",180],["rice",120]]],
    ["m177_shrimp_tomato_rice","جمبري بالطماطم والرز","Shrimp with tomato and rice","🍤","l","P",[["shrimp",160],["tomato",120],["rice",150]]],
    ["m177_salmon_potato_lemon","سلمون بالبطاطس والليمون","Salmon with potatoes and lemon","🐟","l","P",[["salmon",150],["potato",200],["lemon",25]]],
    ["m177_pasta_shrimp","مكرونة بالجمبري","Pasta with shrimp","🍝","l","P",[["pasta",180],["shrimp",130],["tomato",100],["oil",5]]],
    ["m177_liver_olive_rice","رز بالكبدة والزيتون","Rice with chicken liver and olives","🍚","l","P",[["chickenliver",140],["rice",150],["olive",15]]],
    ["m177_cabbage_beef","محشي كرنب باللحمة","Stuffed cabbage with beef","🥬","l","P",[["cabbage",200],["beef",120]]],
    ["m177_okra_chicken_rice","بامية بالفراخ والرز","Okra with chicken and rice","🍲","l","P",[["okra",230],["chicken",130],["rice",130]]],
    ["m177_sardine_salad_lettuce","سردين بالسلطة والخس","Sardines with salad and lettuce","🐟","l","P",[["sardine",120],["salad",100],["lettuce",60]]],
    ["m177_potato_mozz","بطاطس بالجبنة الموتزاريلا","Potatoes with mozzarella","🧀","l","P",[["potato",220],["mozz",60],["oil",5]]],
    ["m177_greenbeans_egg","فاصوليا خضراء بالبيض","Green beans with eggs","🫛","l","P",[["greenbeans",200],["egg",120],["oil",6]]],
    ["m177_tuna_lettuce_lemon","تونة بالخس والليمون","Tuna with lettuce and lemon","🐟","l","P",[["tuna",130],["lettuce",100],["lemon",20],["oil",5]]],
    ["m177_hawawshi_tahini","حواوشي بالطحينة والسلطة","Hawawshi with tahini and salad","🥙","l","P",[["hawawshi",180],["tahini",20],["salad",90]]],
    ["m177_rice_peas_carrot","رز بالبسلة والجزر","Rice with peas and carrots","🍚","l","C",[["rice",170],["peas",120],["carrot",80],["oil",5]]],
    ["m177_chicken_broccoli_sweetpotato","فراخ بالبروكلي والبطاطا","Chicken with broccoli and sweet potato","🍗","l","P",[["chicken",150],["broccoli",130],["sweetpotato",180]]],
    ["m177_spinach_strawberry_salad","سلطة سبانخ وفراولة","Spinach and strawberry salad","🥗","d","C",[["spinach",120],["strawberry",120],["almond",15],["oil",5]]],
    ["m177_cucumber_yogurt_salad","سلطة خيار ولبن","Cucumber yogurt salad","🥒","d","P",[["cucumber",200],["yogurt",150],["garlic",5]]],
    ["m177_eggplant_tahini_tomato","باذنجان بالطحينة والطماطم","Eggplant with tahini and tomato","🍆","d","C",[["eggplant",220],["tahini",22],["tomato",90]]],
    ["m177_cauliflower_cheese","قرنبيط بالجبنة البيضاء","Cauliflower with white cheese","🥦","d","P",[["cauliflower",220],["whitecheese",70],["oil",5]]],
    ["m177_zucchini_mozz","كوسة بالجبنة الموتزاريلا","Zucchini with mozzarella","🥒","d","P",[["zucchini",220],["mozz",60],["oil",5]]],
    ["m177_greenbean_tuna_salad","سلطة فاصوليا وتونة","Green bean and tuna salad","🥗","d","P",[["greenbeans",180],["tuna",110],["oil",5],["lemon",15]]],
    ["m177_banana_yogurt_honey","موز وزبادي بالعسل","Banana yogurt with honey","🍌","s","P",[["banana",120],["yogurt",150],["honey",15]]],
    ["m177_chia_strawberry","شيا بالفراولة","Chia with strawberries","🍓","s","C",[["chia",12],["yogurt",150],["strawberry",100]]],
    ["m177_mango_orange_juice","عصير مانجو وبرتقال","Mango orange juice","🥤","s","C",[["mango",150],["orange",200]]],
    ["m177_almond_dates","لوز وتمر","Almonds with dates","🥜","s","C",[["almond",20],["dates",50]]],
    ["m177_cashew_raisins","كاجو وزبيب","Cashews with raisins","🥜","s","C",[["cashew",25],["raisins",25]]],
    ["m177_apple_yogurt_honey","تفاح وزبادي بالعسل","Apple yogurt with honey","🍎","s","P",[["apple",150],["yogurt",150],["honey",12]]],
    ["m177_coconut_banana","جوز هند وموز","Coconut with banana","🥥","s","C",[["coconut",22],["banana",120]]]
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
        id: 'm177_' + (i + 1), cat: slot, n: ar, en: m[2], i: m[3], parts: parts,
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
    try { window.__pump177 = { meals: n }; } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
