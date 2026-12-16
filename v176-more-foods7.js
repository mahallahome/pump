/* v176-more-foods7.js — جولة محتوى تامنة: أطباق أكتر (نفس طريقة الحساب من جداول التطبيق)
   كل طبق بيتحسب من مكوّناته في window.F، وبيتضاف لمجموعات خطة الأسبوع، ومش بيتكرر بالاسم. */
(function () {
  'use strict';
  if (window.__pumpMore176) return; window.__pumpMore176 = 1;

  function normName(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  function num(v) { v = +v; return isFinite(v) ? v : 0; }

  var MEALADD = [
    ["m176_oats_dates_milk","شوفان بالتمر واللبن","Oats with dates and milk","🥣","b","C",[["oats",60],["milk",200],["dates",40]]],
    ["m176_cheese_tomato_toast","توست جبنة بيضاء وطماطم","White cheese and tomato toast","🧀","b","P",[["bread",80],["whitecheese",70],["tomato",80]]],
    ["m176_boiled_egg_lettuce","بيض مسلوق بالخس","Boiled eggs with lettuce","🥚","b","P",[["egg",150],["lettuce",80],["oil",5]]],
    ["m176_sweetpotato_honey","بطاطا مشوية بالعسل","Baked sweet potato with honey","🍠","b","C",[["sweetpotato",220],["honey",20]]],
    ["m176_hawawshi_cheese","ساندوتش حواوشي بالجبنة","Hawawshi sandwich with cheese","🥙","b","P",[["hawawshi",180],["whitecheese",40]]],
    ["m176_mozz_cucumber","موتزاريلا بالخيار والزيتون","Mozzarella with cucumber and olives","🧀","b","P",[["mozz",70],["cucumber",100],["olive",15]]],
    ["m176_oats_strawberry","شوفان بالفراولة","Oats with strawberries","🍓","b","C",[["oats",60],["milk",180],["strawberry",120]]],
    ["m176_kofta_potato","كفتة بالبطاطس","Kofta with potatoes","🍢","l","P",[["kofta",160],["potato",200],["oil",5]]],
    ["m176_chicken_tahini","فراخ بالطحينة","Chicken with tahini","🍗","l","P",[["chicken",160],["tahini",25],["bread",60]]],
    ["m176_shrimp_broccoli_rice","جمبري بالبروكلي والرز","Shrimp with broccoli and rice","🍤","l","P",[["shrimp",150],["broccoli",150],["rice",140]]],
    ["m176_salmon_veg","سلمون بالخضار","Salmon with vegetables","🐟","l","P",[["salmon",150],["zucchini",120],["carrot",80],["oil",6]]],
    ["m176_pasta_beef_cheese","مكرونة باللحمة والجبنة","Pasta with beef and cheese","🍝","l","P",[["pasta",180],["beef",110],["mozz",40]]],
    ["m176_rice_beef_peas","رز باللحمة والبسلة","Rice with beef and peas","🍚","l","P",[["rice",170],["beef",110],["peas",100]]],
    ["m176_potato_egg","بطاطس بالبيض","Potatoes with eggs","🍳","l","P",[["potato",220],["egg",120],["oil",6]]],
    ["m176_kawareeh_bread","كوارع بالعيش","Trotters with bread","🍲","l","P",[["kawareeh",200],["bread",80]]],
    ["m176_sardine_potato","سردين بالبطاطس والليمون","Sardines with potatoes and lemon","🐟","l","P",[["sardine",130],["potato",200],["lemon",20]]],
    ["m176_greenbeans_rice","فاصوليا خضراء بالرز","Green beans with rice","🫛","l","C",[["greenbeans",220],["rice",160],["oil",6]]],
    ["m176_okra_rice","بامية بالرز","Okra with rice","🥬","l","C",[["okra",250],["rice",160]]],
    ["m176_tuna_potato","تونة بالبطاطس","Tuna with potatoes","🐟","l","P",[["tuna",130],["potato",200],["oil",6]]],
    ["m176_liver_rice_pepper","كبدة فراخ بالرز والفلفل","Chicken liver with rice and peppers","🍚","l","P",[["chickenliver",150],["rice",150],["pepper",60]]],
    ["m176_hawawshi_rice_salad","حواوشي بالرز والسلطة","Hawawshi with rice and salad","🥙","l","P",[["hawawshi",180],["rice",140],["salad",100]]],
    ["m176_tagin_okra_chicken","طاجن بامية بالفراخ","Okra tagine with chicken","🍲","l","P",[["taginokra",240],["chicken",120]]],
    ["m176_greenbean_salad","سلطة فاصوليا خضراء","Green bean salad","🥗","d","C",[["greenbeans",220],["tomato",80],["oil",6],["olive",15]]],
    ["m176_carrot_lemon_salad","سلطة جزر وليمون","Carrot and lemon salad","🥕","d","C",[["carrot",200],["lemon",25],["oil",6]]],
    ["m176_spinach_garlic","سبانخ بالثوم","Spinach with garlic","🥬","d","C",[["spinach",220],["garlic",10],["oil",6]]],
    ["m176_zucchini_tahini","كوسة بالطحينة","Zucchini with tahini","🥒","d","C",[["zucchini",220],["tahini",25],["bread",50]]],
    ["m176_feta_olive_lettuce","فيتا بالزيتون والخس","Feta with olives and lettuce","🧀","d","P",[["feta",80],["olive",25],["lettuce",100],["oil",5]]],
    ["m176_eggplant_beef","باذنجان باللحمة","Eggplant with beef","🍆","d","P",[["eggplant",220],["beef",110],["oil",6]]],
    ["m176_yogurt_chia","زبادي بالشيا","Yogurt with chia","🥛","s","P",[["yogurt",170],["chia",12]]],
    ["m176_almond_raisins","لوز وزبيب","Almonds with raisins","🥜","s","C",[["almond",20],["raisins",30]]],
    ["m176_apple_peanut","تفاح بالفول السوداني","Apple with peanuts","🍎","s","C",[["apple",150],["peanut",20]]],
    ["m176_orange_yogurt","برتقال وزبادي","Orange with yogurt","🍊","s","P",[["orange",200],["yogurt",150]]],
    ["m176_banana_milk","موز باللبن","Banana with milk","🍌","s","C",[["banana",120],["milk",220]]],
    ["m176_dates_milk","تمر بالحليب","Dates with milk","🌴","s","C",[["dates",60],["milk",220]]],
    ["m176_mango_strawberry","مانجو وفراولة","Mango with strawberries","🥭","s","C",[["mango",150],["strawberry",120]]],
    ["m176_coconut_almond","جوز هند باللوز","Coconut with almonds","🥥","s","C",[["coconut",25],["almond",20]]]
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
        id: 'm176_' + (i + 1), cat: slot, n: ar, en: m[2], i: m[3], parts: parts,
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
    try { window.__pump176 = { meals: n }; } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
