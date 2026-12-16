/* v198-more-eg-dishes.js - Egyptian dish batch (Om Ali, couscous, rokak with milk, stuffed onions, trotters tagine, qashtouta, garlic fattah, chicken broth). Calories come from window.F ingredients with the app own method. */
(function () {
  'use strict';
  if (window.__pumpMore198) return; window.__pumpMore198 = 1;

  function normName(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  function num(v) { v = +v; return isFinite(v) ? v : 0; }

  var MEALADD = [
    ["eg198_om_ali","أم علي","Om Ali","🍮","d","C",[["milk",250],["bread",60],["sugar",15],["almond",12],["cashew",12],["coconut",15]]],
    ["eg198_om_ali_nuts","أم علي بالمكسرات الزيادة","Om Ali with extra nuts","🍮","d","C",[["milk",220],["bread",55],["sugar",12],["almond",20],["pistachio",12],["coconut",12]]],
    ["eg198_couscous_chicken","كسكسي بالفراخ","Couscous with chicken","🍲","l","P",[["couscous",220],["chicken",150],["onion",60],["tomato",80],["ghee",8]]],
    ["eg198_couscous_beef","كسكسي باللحمة","Couscous with beef","🍲","l","P",[["couscous",220],["beef",140],["onion",60],["tomato",80],["ghee",8]]],
    ["eg198_rokak_milk","رقاق باللبن","Rokak with milk","🥛","b","C",[["rokak",140],["milk",220],["ghee",6]]],
    ["eg198_mahshi_basal","محشي بصل","Stuffed onions","🧅","l","C",[["onion",220],["rice",120],["beef",80],["tomato",60],["ghee",6]]],
    ["eg198_tagen_akawi","طاجن عكاوي","Trotters tagine","🍲","l","P",[["beef",160],["onion",70],["tomato",90],["garlic",8],["ghee",8]]],
    ["eg198_eshtouta","قشطوطة","Qashtouta","🍮","d","C",[["rokak",90],["milk",200],["sugar",12],["coconut",12]]],
    ["eg198_fatta_garlic","فتة بالثوم","Garlic fattah","🍚","l","C",[["bread",90],["rice",120],["garlic",10],["ghee",8],["lemon",10]]],
    ["eg198_chicken_broth_rice","مرقة دجاج بالرز","Chicken broth with rice","🍲","l","P",[["chicken",140],["rice",150],["onion",50],["tomato",60],["ghee",5]]],
    ["eg198_milk_honey_rokak","رقاق باللبن والعسل","Rokak with milk and honey","🍯","s","C",[["rokak",70],["milk",180],["honey",15]]],
    ["eg198_couscous_milk","كسكسي باللبن","Couscous with milk","🥣","s","C",[["couscous",150],["milk",200],["honey",12]]]
  ];
;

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
        id: 'm198_' + (i + 1), cat: slot, n: ar, en: m[2], i: m[3], parts: parts,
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
    try { window.__pump198 = { meals: n }; } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
