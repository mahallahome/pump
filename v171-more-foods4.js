/* v171-more-foods4.js — جولة محتوى خامسة: أطباق مصرية أكتر (نفس طريقة الحساب من جداول التطبيق)
   كل طبق بيتحسب من مكوّناته في window.F، وبيتضاف لمجموعات خطة الأسبوع، ومش بيتكرر بالاسم. */
(function () {
  'use strict';
  if (window.__pumpMore171) return; window.__pumpMore171 = 1;

  function normName(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  function num(v) { v = +v; return isFinite(v) ? v : 0; }

  var MEALADD = [
    ["m171_kawareeh_soup","شوربة كوارع","Trotter soup","🥣","l","P",[["kawareeh",180],["onion",30],["tomato",40]]],
    ["m171_mombar","ممبار بالرز","Stuffed intestine with rice","🍽","l","P",[["mumbar",200],["salad",50]]],
    ["m171_fesikh_bread","فسيخ بالعيش","Fesikh with bread and lemon","🐟","l","P",[["fesikh",120],["bread",80],["salad",60]]],
    ["m171_renga_bread","رنجة بالعيش","Smoked herring with bread","🐟","l","P",[["renga",120],["bread",80],["onion",30]]],
    ["m171_sayadia_rice","سمك صيادية بالرز","Sayadiya fish with rice","🍚","l","P",[["sayadia",200],["rice",150]]],
    ["m171_tagin_okra_meat","طاجن بامية باللحمة","Okra tagine with beef","🍲","l","P",[["taginokra",250],["beef",80]]],
    ["m171_ricemoamar_plain","رز معمر باللبن","Baked rice with milk","🍚","l","C",[["ricemoamar",220],["milk",40]]],
    ["m171_freek_chicken","فريك بالفراخ","Freek with chicken","🍲","l","P",[["freek",200],["chicken",130]]],
    ["m171_burghul_salad","سلطة برغل","Bulgur salad","🥗","s","C",[["burghul",150],["tomato",60],["cucumber",60],["oil",4]]],
    ["m171_hummus_dip_bread","حمص الشام بالعيش","Hummus dip with bread","🥣","s","C",[["hummusdip",120],["bread",60]]],
    ["m171_babaghanouj_bread","بابا غنوج بالعيش","Baba ghanoush with bread","🍆","s","C",[["babaghanouj",120],["bread",60]]],
    ["m171_mish_cheese","جبنة مش بالزيتون","Mish cheese with olives","🧀","b","P",[["mish",70],["olive",15],["bread",60]]],
    ["m171_feta_watermelon","فيتا بالبطيخ","Feta with watermelon","🍉","s","P",[["feta",60],["watermelon",250]]],
    ["m171_termos_snack","ترمس سناك","Lupin beans snack","🫘","s","P",[["termos",150]]],
    ["m171_corn_boiled","ذرة مسلوقة","Boiled corn","🌽","s","C",[["cornboiled",180]]],
    ["m171_grilled_cheese_sandwich","ساندوتش جبنة مشوية","Grilled cheese sandwich","🥪","b","P",[["mozz",60],["bread",80],["tomato",30]]],
    ["m171_egg_shakshuka_bread","شكشوكة بالعيش","Shakshuka with bread","🍳","b","P",[["shakshuka",200],["bread",80]]],
    ["m171_foul_tahini_bread","فول بالطحينة بالعيش","Foul with tahini and bread","🫘","b","P",[["foultahini",220],["bread",80]]],
    ["m171_chicken_liver_sandwich","ساندوتش كبدة فراخ","Chicken liver sandwich","🥙","l","P",[["chickenliver",120],["bread",80],["pepper",30]]],
    ["m171_beef_sausage_eggs","سجق بالبيض","Sausage with eggs","🍳","b","P",[["sausage",80],["egg",100]]],
    ["m171_potato_egg_salad","سلطة بطاطس بالبيض","Potato and egg salad","🥗","l","C",[["potato",180],["egg",100],["cucumber",50],["oil",4]]],
    ["m171_tuna_pasta","مكرونة تونة","Tuna pasta","🍝","l","P",[["pasta",200],["tuna",100],["tomato",60]]],
    ["m171_chicken_pasta_white","مكرونة بالفراخ بالبشاميل","Chicken pasta with bechamel","🍝","l","P",[["pasta",180],["chicken",120],["bechamel",50]]],
    ["m171_lentil_soup_lemon","شوربة عدس بالليمون","Lentil soup with lemon","🥣","l","C",[["lentilsoup",300],["bread",40]]],
    ["m171_yogurt_cucumber_dip","زبادي بالخيار","Yogurt cucumber dip","🥣","s","P",[["yogurt",170],["cucumber",60]]],
    ["m171_banana_peanut_shake","ميلك شيك موز وفول سوداني","Banana peanut shake","🥤","s","C",[["milk",200],["banana",100],["peanut",15]]]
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
        id: 'm171_' + (i + 1), cat: slot, n: ar, en: m[2], i: m[3], parts: parts,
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
    try { window.__pump171 = { meals: n }; } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
