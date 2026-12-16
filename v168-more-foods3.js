/* v168-more-foods3.js — جولة محتوى رابعة: أطباق مصرية أكتر (نفس طريقة الحساب)
   كل قيمة غذائية بتتحسب من جدول مكوّنات التطبيق (window.F)، ومفيش طبق بيتضاف لو اسمه موجود. */
(function () {
  'use strict';
  if (window.__pumpMore168) return; window.__pumpMore168 = 1;

  function normName(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  function num(v) { v = +v; return isFinite(v) ? v : 0; }

  var MEALADD = [
    ["m168_kofta_dawood","كفتة داود باشا","Kofta Dawood Basha with tomato","🍅","l","P",[["kofta",150],["tomato",100],["onion",30],["oil",5]]],
    ["m168_potato_chicken_bechamel","بطاطس بالبشاميل بالفراخ","Potato and chicken bechamel bake","🥘","l","P",[["potato",180],["chicken",120],["bechamel",60]]],
    ["m168_vermi_meat","طاجن لسان عصفور باللحمة","Orzo pasta with beef","🍲","l","C",[["vermi",200],["beef",100],["onion",30]]],
    ["m168_alexliver_bread","كبدة إسكندراني بالعيش","Alexandrian liver with bread","🥙","l","P",[["alexliver",150],["bread",80],["pepper",30]]],
    ["m168_rice_pudding_strawberry","رز بلبن بالفراولة","Rice pudding with strawberry","🍓","s","C",[["rizbelaban",200],["strawberry",60]]],
    ["m168_fruit_salad","سلطة فواكه","Fruit salad","🍎","s","C",[["apple",80],["banana",80],["orange",80]]],
    ["m168_watermelon_cheese","بطيخ بالجبنة","Watermelon with white cheese","🍉","s","P",[["watermelon",250],["whitecheese",50]]],
    ["m168_kunafa_qeshta","كنافة بالقشطة","Kunafa with cream","🍮","s","C",[["kunafa",120],["qeshta",40]]],
    ["m168_basbousa_milk","بسبوسة باللبن","Basbousa with milk","🍰","s","C",[["basbousa",90],["milk",150]]],
    ["m168_lentil_soup_bread","شوربة عدس بالعيش","Lentil soup with bread","🥣","l","C",[["lentilsoup",300],["bread",60]]],
    ["m168_tahini_salad_veg","سلطة طحينة بالخضار","Tahini salad with vegetables","🥗","s","C",[["tahinisalad",60],["cucumber",80],["tomato",80]]],
    ["m168_foul_oil","فول بالزيت الحار","Foul with hot oil","🫘","b","P",[["foul",220],["oil",5],["bread",60]]],
    ["m168_egg_basterma_cheese","بيض بالبسطرمة والجبنة","Eggs with basterma and cheese","🍳","b","P",[["egg",100],["basterma",40],["whitecheese",30]]],
    ["m168_tuna_mayo","تونة بالمايونيز","Tuna with mayonnaise","🥫","s","P",[["tuna",100],["mayo",15],["bread",60]]],
    ["m168_romi_tomato_bread","جبنة رومي بالطماطم","Roumi cheese with tomato and bread","🧀","b","P",[["romi",60],["tomato",80],["bread",60]]],
    ["m168_yogurt_fruit","زبادي بالفواكه","Yogurt with fruit","🍓","s","P",[["yogurt",170],["strawberry",80],["honey",10]]],
    ["m168_oats_milk_dates","شوفان باللبن والتمر","Oats with milk and dates","🥣","b","C",[["oats",50],["milk",200],["dates",40]]],
    ["m168_sweetpotato_honey","بطاطا بالعسل","Sweet potato with honey","🍠","s","C",[["sweetpotato",200],["honey",15]]],
    ["m168_redpasta_chicken","مكرونة ريد صوص بالفراخ","Pasta with red sauce and chicken","🍝","l","P",[["redpasta",250],["chicken",120]]],
    ["m168_salmon_rice","سلمون مشوي بالرز","Grilled salmon with rice","🐟","l","P",[["salmon",150],["rice",180],["salad",60]]],
    ["m168_shrimp_rice","جمبري بالرز","Shrimp with rice","🍤","l","P",[["shrimp",150],["rice",180],["salad",50]]],
    ["m168_beef_rice","لحمة مشوية بالرز","Grilled beef with rice and salad","🥩","l","P",[["beef",150],["rice",180],["salad",60]]],
    ["m168_cheese_sandwich","ساندوتش جبنة بيضاء","White cheese sandwich","🥪","b","P",[["whitecheese",80],["bread",80],["cucumber",30]]],
    ["m168_chicken_shawarma_plate","طبق شاورما فراخ","Chicken shawarma plate","🌯","l","P",[["shawarma",180],["bread",60],["salad",80]]]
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
        id: 'm168_' + (i + 1), cat: slot, n: ar, en: m[2], i: m[3], parts: parts,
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
    try { window.__pump168 = { meals: n, foods: Object.keys(window.F || {}).length }; } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
