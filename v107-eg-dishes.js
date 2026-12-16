/* v107-eg-dishes.js — Egyptian dishes added to the food database, with numbers taken from
   USDA FoodData Central (SR Legacy) per-100 g values and a documented home-recipe composition.
   Ingredient table (FDC id + values) and every recipe are written out in CONTENT-SOURCES.md,
   so any number here can be recomputed from its ingredients.
   Nothing is overwritten: a dish is skipped when the table already has that name. */
(function () {
  'use strict';
  function init() {
  if (window.__pumpEg107) return; window.__pumpEg107 = 1;
  var Fn = (typeof F !== 'undefined' && F) ? F : window.F;
  if (!Fn) return;
  function norm(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  /* key, arabic name, kcal, protein, carbs, fat per 100 g, english name */
  var ADD = [
    ['eg_mahshi_betingan','محشي باذنجان باللحمة',120.4,5.9,12.2,5.4,'Stuffed eggplant with beef and rice'],
    ['eg_mahshi_salq','محشي سلق باللحمة',117.1,6.4,11.0,5.4,'Stuffed chard rolls with beef and rice'],
    ['eg_fatta_farkha','فتة بالفراخ',188.1,10.9,22.4,6.2,'Fatta with chicken, rice and toasted bread'],
    ['eg_nargesko','مكرونة نجرسكو',160.9,11.6,15.6,5.5,'Nargesko pasta with chicken and bechamel'],
    ['eg_cordon_bleu','كوردن بلو',290.1,23.1,12.0,16.1,'Chicken cordon bleu'],
    ['eg_kebda_roda','كبدة بالردة',236.9,23.6,9.7,11.0,'Liver dusted in flour and pan fried'],
    ['eg_kebda_lemon','كبدة بالليمون',173.9,19.6,5.6,7.8,'Liver with lemon and peppers'],
    ['eg_kabab_halla','كباب حلة',142.4,16.1,3.0,7.1,'Beef stew (kabab halla)'],
    ['eg_hamam_mahshi','حمام محشي',156.2,13.2,8.6,7.3,'Stuffed pigeon with rice'],
    ['eg_batta','بطة مشوية',309.3,17.3,1.4,25.5,'Roast duck'],
    ['eg_arnab_mashwi','أرنب مشوي',207.8,26.3,0.9,10.3,'Roast rabbit'],
    ['eg_kousa_bechamel','كوسة بالبشاميل',108.9,7.6,4.9,6.6,'Zucchini bechamel bake with minced beef'],
    ['eg_batatis_bechamel','بطاطس بالبشاميل',136.7,7.0,13.6,6.0,'Potato bechamel bake with minced beef'],
    ['eg_fasolia_bayda','فاصوليا بيضاء باللحمة',136.6,11.1,12.8,4.7,'White beans with beef'],
    ['eg_tagen_batatis','طاجن بطاطس باللحمة',112.2,7.5,11.5,4.0,'Potato and beef tagine'],
    ['eg_tagen_kousa_gambari','طاجن كوسة بالجمبري',59.3,5.6,3.6,2.6,'Zucchini and shrimp tagine'],
    ['eg_biftik','بفتيك',239.2,27.3,4.1,11.9,'Pan-fried beef biftik'],
    ['eg_tamatem_mahshi','طماطم محشي بالرز',72.6,1.5,11.5,2.4,'Rice-stuffed tomatoes'],
    ['eg_chk_breadcrumb','صدر فراخ بالردة بالفرن',218.5,26.5,6.8,8.7,'Oven-baked breaded chicken breast'],
    ['eg_kofta_farkha','كفتة فراخ',161.4,25.1,5.7,3.5,'Chicken kofta'],
    ['eg_bolti_roda','بلطي بالردة',212.7,22.5,10.5,9.0,'Breaded tilapia fillet'],
    ['eg_kofta_samak','كفتة السمك',131.4,21.1,5.6,2.8,'Fish kofta'],
    ['eg_bouri_oven','بوري بالفرن',119.4,14.4,2.2,5.7,'Baked mullet with tomato'],
    ['eg_roz_gambari','رز بالجمبري',119.3,7.5,14.4,3.3,'Shrimp rice'],
    ['eg_bamia_zeit','بامية بالزيت',63.7,1.6,6.8,4.0,'Okra with tomato and garlic'],
    ['eg_cauli_bechamel','قرنبيط بالبشاميل',71.8,3.4,6.5,3.9,'Cauliflower bechamel bake'],
    ['eg_sogok_basal','سجق بالبصل',255.6,12.1,3.2,21.3,'Sausage with onions'],
    ['eg_salata_baladi','سلطة بلدي',47.2,0.8,4.6,3.3,'Egyptian country salad'],
    ['eg_balah_elsham','بلح الشام',324.6,5.3,33.4,19.1,'Balah el sham (fried dough with syrup)'],
    ['eg_ghorayba','غريبة',481.9,6.3,55.3,26.7,'Ghorayba (shortbread cookies)'],
    ['eg_menin','منين',323.7,15.7,33.5,13.5,'Menin pastry with minced beef'],
  ];
  var have = {};
  Object.keys(Fn).forEach(function (k) { var d = Fn[k]; if (d && d.n) have[norm(d.n)] = 1; });
  ADD.forEach(function (r) {
    if (Fn[r[0]] || have[norm(r[1])]) return;
    if (typeof add === 'function') add(r[0], r[1], r[2], r[3], r[4], r[5]);
    else Fn[r[0]] = { n: r[1], c: r[2], p: r[3], cb: r[4], f: r[5] };
    if (Fn[r[0]]) Fn[r[0]].en = r[6];
    have[norm(r[1])] = 1;
  });
  /* meal-plan pools: the dish shows up in the weekly plan's swap lists */
  var P = {"lP": ["eg_mahshi_betingan", "eg_mahshi_salq", "eg_fatta_farkha", "eg_nargesko", "eg_cordon_bleu", "eg_kebda_roda", "eg_kebda_lemon", "eg_kabab_halla", "eg_hamam_mahshi", "eg_batta", "eg_arnab_mashwi", "eg_kousa_bechamel", "eg_batatis_bechamel", "eg_fasolia_bayda", "eg_tagen_batatis", "eg_tagen_kousa_gambari", "eg_biftik", "eg_tamatem_mahshi", "eg_chk_breadcrumb", "eg_kofta_farkha", "eg_bolti_roda", "eg_kofta_samak", "eg_bouri_oven", "eg_sogok_basal"], "dP": ["eg_mahshi_betingan", "eg_mahshi_salq", "eg_fatta_farkha", "eg_nargesko", "eg_cordon_bleu", "eg_kebda_roda", "eg_kebda_lemon", "eg_kabab_halla", "eg_hamam_mahshi", "eg_batta", "eg_arnab_mashwi", "eg_kousa_bechamel", "eg_batatis_bechamel", "eg_fasolia_bayda", "eg_tagen_batatis", "eg_tagen_kousa_gambari", "eg_biftik", "eg_tamatem_mahshi", "eg_chk_breadcrumb", "eg_kofta_farkha", "eg_bolti_roda", "eg_kofta_samak", "eg_bouri_oven", "eg_sogok_basal"], "lC": ["eg_roz_gambari", "eg_bamia_zeit", "eg_cauli_bechamel"], "dC": ["eg_roz_gambari", "eg_bamia_zeit", "eg_cauli_bechamel"], "sC": ["eg_balah_elsham", "eg_ghorayba"], "bC": ["eg_menin"]};
  var S = window.S || {};
  Object.keys(P).forEach(function (p) {
    var m = p.charAt(0), t = p.charAt(1);
    if (!S[m] || !S[m][t]) return;
    P[p].forEach(function (k) { if (S[m][t].indexOf(k) < 0) S[m][t].push(k); });
  });
  /* ready meals built on the new dishes: numbers computed from the food table itself */
  var COMBO = [
    ['b','منين باللحمة مع كوباية شاي بلبن','Menin pastry with a cup of tea',[["eg_menin", 150], ["tea", 200]],
     '🥟'],
    ['b','فطير مشلتت بالعسل الأبيض','Feteer meshaltet with honey',[["mshaltet", 150], ["honey", 25]],
     '🥘'],
    ['b','جبنة قريش بزيت الزيتون مع عيش بلدي','Qareesh with olive oil and baladi bread',[["qareesh", 150], ["oil", 10], ["bread", 120]],
     '🥘'],
    ['l','محشي باذنجان باللحمة مع سلطة بلدي','Stuffed eggplant with country salad',[["eg_mahshi_betingan", 300], ["eg_salata_baladi", 100]],
     '🍆'],
    ['l','محشي سلق باللحمة مع رز أبيض','Stuffed chard with white rice',[["eg_mahshi_salq", 300], ["rice", 150]],
     '🥬'],
    ['l','فتة بالفراخ مع سلطة بلدي','Chicken fatta with country salad',[["eg_fatta_farkha", 350], ["eg_salata_baladi", 100]],
     '🍗'],
    ['l','مكرونة نجرسكو مع سلطة خضار','Nargesko pasta with vegetable salad',[["eg_nargesko", 300], ["salad", 100]],
     '🍝'],
    ['l','كوردن بلو مع بطاطس مسلوقة','Cordon bleu with boiled potatoes',[["eg_cordon_bleu", 180], ["potato", 200]],
     '🍗'],
    ['l','كبدة بالردة مع عيش بلدي وسلطة','Breaded liver with baladi bread and salad',[["eg_kebda_roda", 200], ["bread", 120], ["salad", 100]],
     '🍖'],
    ['l','كبدة بالليمون مع رز أبيض','Liver with lemon and white rice',[["eg_kebda_lemon", 200], ["rice", 150]],
     '🍖'],
    ['l','كباب حلة مع رز أبيض','Beef kabab halla with white rice',[["eg_kabab_halla", 250], ["rice", 150]],
     '🥘'],
    ['l','حمام محشي مع سلطة بلدي','Stuffed pigeon with country salad',[["eg_hamam_mahshi", 300], ["eg_salata_baladi", 100]],
     '🍗'],
    ['l','بطة مشوية مع عيش بلدي','Roast duck with baladi bread',[["eg_batta", 200], ["bread", 120]],
     '🦆'],
    ['l','أرنب مشوي مع رز أبيض','Roast rabbit with white rice',[["eg_arnab_mashwi", 250], ["rice", 150]],
     '🍖'],
    ['l','كوسة بالبشاميل مع سلطة بلدي','Zucchini bechamel with country salad',[["eg_kousa_bechamel", 350], ["eg_salata_baladi", 100]],
     '🥒'],
    ['l','بطاطس بالبشاميل مع سلطة خضار','Potato bechamel with vegetable salad',[["eg_batatis_bechamel", 350], ["salad", 100]],
     '🥔'],
    ['l','فاصوليا بيضاء باللحمة مع رز أبيض','White beans with beef and rice',[["eg_fasolia_bayda", 300], ["rice", 150]],
     '🫘'],
    ['l','طاجن بطاطس باللحمة مع عيش بلدي','Potato and beef tagine with bread',[["eg_tagen_batatis", 350], ["bread", 80]],
     '🥘'],
    ['l','طاجن كوسة بالجمبري مع رز أبيض','Zucchini and shrimp tagine with rice',[["eg_tagen_kousa_gambari", 350], ["rice", 150]],
     '🍤'],
    ['l','بفتيك مع بطاطس مسلوقة','Biftik with boiled potatoes',[["eg_biftik", 200], ["potato", 200]],
     '🥩'],
    ['l','طماطم محشي بالرز مع سلطة خضار','Rice-stuffed tomatoes with vegetable salad',[["eg_tamatem_mahshi", 300], ["salad", 100]],
     '🍅'],
    ['l','صدر فراخ بالردة مع سلطة بلدي','Breaded chicken breast with country salad',[["eg_chk_breadcrumb", 200], ["eg_salata_baladi", 100]],
     '🍗'],
    ['l','كفتة فراخ مع رز أبيض وسلطة','Chicken kofta with rice and salad',[["eg_kofta_farkha", 200], ["rice", 150], ["salad", 100]],
     '🍗'],
    ['l','بلطي بالردة مع سلطة خضار','Breaded tilapia with vegetable salad',[["eg_bolti_roda", 200], ["salad", 100]],
     '🐟'],
    ['l','كفتة السمك مع رز أبيض','Fish kofta with white rice',[["eg_kofta_samak", 200], ["rice", 150]],
     '🐟'],
    ['l','بوري بالفرن مع رز أبيض','Baked mullet with white rice',[["eg_bouri_oven", 250], ["rice", 150]],
     '🐟'],
    ['l','رز بالجمبري مع سلطة بلدي','Shrimp rice with country salad',[["eg_roz_gambari", 300], ["eg_salata_baladi", 100]],
     '🍚'],
    ['l','بامية بالزيت مع عيش بلدي','Okra with tomato and bread',[["eg_bamia_zeit", 300], ["bread", 120]],
     '🫛'],
    ['l','قرنبيط بالبشاميل مع سلطة خضار','Cauliflower bechamel with vegetable salad',[["eg_cauli_bechamel", 350], ["salad", 100]],
     '🥦'],
    ['l','سجق بالبصل مع عيش بلدي','Sausage with onions and bread',[["eg_sogok_basal", 200], ["bread", 120]],
     '🌭'],
    ['d','شوربة عدس مع عيش بلدي','Lentil soup with baladi bread',[["lentilsoup", 300], ["bread", 120]],
     '🥗'],
    ['d','جبنة قريش بالخيار مع عيش بلدي','Qareesh with cucumber and baladi bread',[["d2_qareesh_cuc", 200], ["bread", 120]],
     '🥗'],
    ['d','كبدة بالردة مع سلطة خضار','Breaded liver with vegetable salad',[["eg_kebda_roda", 180], ["salad", 100]],
     '🍖'],
    ['d','كوسة بالبشاميل مع سلطة خضار','Zucchini bechamel with vegetable salad',[["eg_kousa_bechamel", 300], ["salad", 100]],
     '🥒'],
    ['d','تونة مع عيش بلدي وسلطة بلدي','Tuna with baladi bread and country salad',[["tuna", 120], ["bread", 120], ["eg_salata_baladi", 100]],
     '🥗'],
    ['d','بيض مسلوق مع جبنة قريش وعيش بلدي','Boiled eggs with qareesh and bread',[["egg", 100], ["qareesh", 100], ["bread", 120]],
     '🥗'],
    ['d','طاجن كوسة بالجمبري مع سلطة','Zucchini and shrimp tagine with salad',[["eg_tagen_kousa_gambari", 300], ["salad", 100]],
     '🍤'],
    ['s','بلح الشام حبتين','Two pieces of balah el sham',[["eg_balah_elsham", 60]],
     '🍩'],
    ['s','غريبة قطعتين','Two ghorayba cookies',[["eg_ghorayba", 40]],
     '🍪'],
    ['s','تمر مع لبن','Dates with milk',[["dates", 40], ["milk", 200]],
     '🍮'],
    ['s','زبادي مع عسل','Yogurt with honey',[["yogurt", 150], ["honey", 15]],
     '🍮'],
  ];
  var ME = window.MEALS || (window.MEALS = []);
  var RM = window.RMEALS || (window.RMEALS = []);
  var seen = {};
  ME.forEach(function (m) { if (m && m[1]) seen[norm(m[1])] = 1; });
  var n = 0;
  COMBO.forEach(function (c) {
    if (seen[norm(c[1])]) return;
    var tot = { c: 0, p: 0, cb: 0, f: 0, g: 0 }, ok = true;
    c[3].forEach(function (pt) {
      var d = Fn[pt[0]]; if (!d) { ok = false; return; }
      var g = pt[1] / 100;
      tot.c += (d.c || 0) * g; tot.p += (d.p || 0) * g; tot.cb += (d.cb || 0) * g; tot.f += (d.f || 0) * g; tot.g += pt[1];
    });
    if (!ok) return;
    ME.push([c[0], c[1], c[3]]);
    seen[norm(c[1])] = 1;
    n++;
    RM.push({
      id: 'eg' + (1000 + n), cat: c[0], n: c[1], en: c[2], i: c[4], parts: c[3],
      c: Math.round(tot.c), p: Math.round(tot.p * 10) / 10, cb: Math.round(tot.cb * 10) / 10,
      f: Math.round(tot.f * 10) / 10, g: tot.g
    });
  });
  /* English names for the dish names themselves (used by the name map when it builds) */
  try {
    var EN = window.PUMP_EN_NAMES || (window.PUMP_EN_NAMES = []);
    ADD.forEach(function (r) { EN.push(r[1] + '|' + r[6]); });
    COMBO.forEach(function (c) { EN.push(c[1] + '|' + c[2]); });
  } catch (e) {}
  }
  /* deferred files (v65/v72/v87) build the ready-meals library first: run after them */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
