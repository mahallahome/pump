/* v390-more-content-2.js — دفعة محتوى تانية: مفاتيح مكوّنات أساسية ناقصة (عدس، جبنة، بطاطس،
   مكرونة، بامية، فول، بيض، زبادي، تونة، خيار، دقيق، زيت) بقيم USDA لكل ١٠٠ جرام، وبعدها
   أطباق شعبية بأسماء جديدة + تمارين إضافية على نفس محرك ZP. مفيش كتابة فوق موجود. */
(function () {
  'use strict';
  if (window.__pumpMore390) return; window.__pumpMore390 = 1;

  function normName(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  function num(v) { v = +v; return isFinite(v) ? v : 0; }

  /* مكوّنات لكل ١٠٠ جرام — USDA FoodData Central (SR Legacy) */
  var ING = {
    lentil:  { n: 'عدس مطبوخ', en: 'Lentils cooked', c: 116, p: 9.0, cb: 20.1, f: 0.4 },
    cheese:  { n: 'جبنة بيضاء', en: 'White cheese', c: 264, p: 14.0, cb: 4.1, f: 21.0 },
    potato:  { n: 'بطاطس مسلوقة', en: 'Boiled potato', c: 87, p: 1.9, cb: 20.1, f: 0.1 },
    pasta:   { n: 'مكرونة مسلوقة', en: 'Pasta cooked', c: 131, p: 5.0, cb: 25.0, f: 1.1 },
    okra:    { n: 'بامية', en: 'Okra', c: 33, p: 1.9, cb: 7.5, f: 0.2 },
    fava:    { n: 'فول مدمس', en: 'Fava beans', c: 110, p: 7.6, cb: 19.0, f: 0.4 },
    egg:     { n: 'بيض', en: 'Egg', c: 155, p: 13.0, cb: 1.1, f: 11.0 },
    yogurt:  { n: 'زبادي', en: 'Yogurt', c: 61, p: 3.5, cb: 4.7, f: 3.3 },
    tuna:    { n: 'تونة', en: 'Tuna', c: 132, p: 28.0, cb: 0, f: 1.0 },
    cucumber:{ n: 'خيار', en: 'Cucumber', c: 15, p: 0.7, cb: 3.6, f: 0.1 },
    flour:   { n: 'دقيق', en: 'Flour', c: 364, p: 10.3, cb: 76.3, f: 1.0 },
    oil:     { n: 'زيت', en: 'Oil', c: 884, p: 0, cb: 0, f: 100 }
  };

  var MEALADD = [
    ["eg390_lentil_veg_soup","شوربة عدس بالخضار","Lentil vegetable soup","🥣","s","C",[["lentil",120],["onion",40],["tomato",40],["oil",4]]],
    ["eg390_lentil_rice","عدس بجبة بالرز","Lentils with rice","🍚","l","C",[["lentil",150],["rice",120],["onion",30],["oil",4]]],
    ["eg390_koshari_small","كشري","Koshari","🍚","l","C",[["rice",120],["lentil",100],["pasta",80],["onion",40],["tomato",60],["oil",6]]],
    ["eg390_pasta_sauce","مكرونة بالصلصة","Pasta with tomato sauce","🍝","l","C",[["pasta",200],["tomato",100],["onion",40],["oil",8]]],
    ["eg390_potato_chicken_oven","بطاطس بالفراخ في الفرن","Baked chicken with potato","🍗","l","P",[["potato",200],["chicken",150],["onion",40],["oil",6]]],
    ["eg390_okra_beef","بامية باللحمة","Okra with beef","🍲","l","P",[["okra",200],["beef",120],["tomato",80],["onion",40],["oil",6]]],
    ["eg390_fava_oil","فول مدمس بالزيت","Fava beans with oil","🥣","b","C",[["fava",200],["oil",8],["lemon",10]]],
    ["eg390_taameya","طعمية","Falafel","🧆","b","C",[["fava",150],["onion",30],["flour",20],["oil",10]]],
    ["eg390_cheese_cucumber","جبنة بيضاء بالخيار","White cheese with cucumber","🧀","b","P",[["cheese",80],["cucumber",100],["bread",60]]],
    ["eg390_egg_cheese","بيض بالجبنة","Eggs with cheese","🍳","b","P",[["egg",100],["cheese",40],["oil",4]]],
    ["eg390_tuna_cucumber","تونة بالخيار","Tuna with cucumber","🥗","l","P",[["tuna",100],["cucumber",80],["lemon",10],["oil",4]]],
    ["eg390_yogurt_fruit","زبادي بالفواكه","Yogurt with fruit","🥛","s","C",[["yogurt",150],["honey",10],["almond",8]]],
    ["eg390_potato_yogurt","بطاطس مشوية بالزبادي","Baked potato with yogurt","🥔","d","C",[["potato",200],["yogurt",80]]],
    ["eg390_pasta_tuna","مكرونة بالتونة","Pasta with tuna","🍝","l","P",[["pasta",180],["tuna",80],["tomato",60],["oil",5]]],
    ["eg390_lentil_salad","سلطة عدس","Lentil salad","🥗","l","C",[["lentil",150],["tomato",60],["cucumber",60],["lemon",10],["oil",5]]]
  ];

  var EXADD = [
    ["تفتيح صدر بالدمبل مستوي","دمبل","m","flye","chest","صدر","متوسط","3","12-15","60","اتكئ على بنش مستوي، والدراعين شبه مفرودين، وافتح ونزّل بالدمبل بهدوء لحد ما تحس بشد.","نزول عميق أوي؛ وزن كبير","كابل كروس","Flat dumbbell fly"],
    ["ضغط صدر بالكابل واقف","كابل","m","cfm","chest","صدر","متوسط","3","12-15","60","اقف في نص الجهاز وضم الإيدين لقدامك مع كوع ثابت شبه مفرود.","ميل الجسم؛ لف الكوع","ضغط صدر بالدمبل","Standing cable press"],
    ["سحب بار منحني للضهر","بار","m","bnp","back","ضهر","متوسط","3","10-12","75","اقف مايل لقدام والضهر مفرود، واسحب البار ناحية بطنك.","تقويس الضهر؛ استخدام زخم","سحب أرضي بالكابل","Bent over barbell row"],
    ["سحب أرضي بدمبل دراع واحدة","دمبل","m","rowi","back","ضهر","متوسط","3","10-12","60","حط إيدك على بنش، واسحب الدمبل ناحية وسطك مع تثبيت الجسم.","لف الجسم؛ سحب بالكتف","سحب أرضي بالبار","One arm dumbbell row"],
    ["رفعة عالية بالكابل للضهر","كابل","m","csa","back","ضهر","مبتدئ","3","12-15","45","اسحب المقبض ناحية صدرك العلوي مع فتح لوح الكتف.","رفع الكتف؛ استخدام وزن كبير","سحب علوي","High cable pull"],
    ["سكوات بالبار خلفي","بار","m","fsquat","legs","رجل","متقدم","4","6-10","120","حط البار على كتفك، وانزل بضهر مفرود لحد ما ركبتك توصل ٩٠ درجة.","رفع الكعب؛ تقويس الضهر","سكوات جوبليت","Back squat"],
    ["ديدليفت بالبار","بار","m","dead","legs","رجل","متقدم","4","5-8","150","امسك البار من الأرض بضهر مفرود، واطلع بدفع الأرض بالكعب.","تقويس الضهر؛ سحب بالدراعات","رفعة رومانية","Barbell deadlift"],
    ["سمانة واقف بالجهاز","جهاز","m","gm","legs","رجل","مبتدئ","3","15-20","45","قف على مشط رجلك واطلع بأعلى نقطة وارجع بهدوء.","ارتداد سريع؛ مدى حركة قصير","سمانة جالس","Standing calf raise"],
    ["رفرفة خلفية بالكابل","كابل","m","rwch","shoulder","أكتاف","متوسط","3","12-15","45","اسحب الكابل ناحية جنبك مع كوع ثابت شبه مفرود.","لف الجسم؛ وزن كبير","رفرفة خلفية بالدمبل","Reverse cable fly"],
    ["رفرفة أمامية بالدمبل","دمبل","m","cfhl","shoulder","أكتاف","مبتدئ","3","12-15","45","ارفع الدمبل قدامك لحد مستوى الكتف بكوع شبه مفرود.","استخدام زخم؛ رفع فوق الكتف","رفرفة جانبية بالكابل","Front raise"],
    ["شراغ بالدمبل","دمبل","m","shrug","back","ضهر","مبتدئ","3","12-15","45","امسك الدمبل جنبك وارفع كتفك لفوق وثبت لحظة وانزل بهدوء.","لف الكتف؛ وزن كبير","شراغ بالبار","Dumbbell shrug"],
    ["دفع كتف بالبار واقف","بار","m","ohps","shoulder","أكتاف","متقدم","3","6-10","90","اقف بضهر مفرود، وادفع البار لفوق من عند الكتف.","تقويس الضهر؛ تمرير البار ورا الرقبة","دفع كتف بالدمبل","Standing barbell press"],
    ["بايسبس على البريك","جهاز","m","preach","biceps","باي","مبتدئ","3","10-12","60","حط دراعك على المسند واطلع بالبار من غير ما ترفع الكوع.","فرد الذراع بسرعة؛ وزن كبير","بايسبس بالكابل","Preacher curl"],
    ["ضغط ضيق للتراي","بار","m","cpd","triceps","تراي","متوسط","3","8-12","75","امسك البار بقبضة ضيقة وانزل ناحية صدرك مع تثبيت الكوع جنبك.","فتح الكوع؛ وزن كبير","تراي بالحبل","Close grip press"],
    ["كرانش جانبي","وزن الجسم","m","mcrunch","abs","بطن","متوسط","3","12-15","45","لف جنبك وانزل بالكوع ناحية ركبتك بالتبادل مع شد البطن.","سحب بالرقبة؛ سرعة زيادة","كرانش بالكابل","Side crunch"]
  ];

  function addIng() {
    var F = (typeof F !== 'undefined' && F) ? F : window.F;
    if (!F) return 0;
    var n = 0;
    for (var k in ING) {
      if (!Object.prototype.hasOwnProperty.call(ING, k)) continue;
      if (F[k]) continue;
      var it = ING[k];
      F[k] = { n: it.n, en: it.en, c: it.c, p: it.p, cb: it.cb, f: it.f };
      n++;
    }
    return n;
  }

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
      F[key] = { n: ar, en: m[2],
        c: Math.round(tot.c / g * 1000) / 10, p: Math.round(tot.p / g * 1000) / 10,
        cb: Math.round(tot.cb / g * 1000) / 10, f: Math.round(tot.f / g * 1000) / 10 };
      have[normName(ar)] = 1;
      var slot = m[4], pool = m[5];
      try { if (S[slot] && Array.isArray(S[slot][pool]) && S[slot][pool].indexOf(key) < 0) S[slot][pool].push(key); } catch (e) {}
      R.push({ id: 'm390_' + (i + 1), cat: slot, n: ar, en: m[2], i: m[3], parts: parts,
        c: Math.round(tot.c), p: Math.round(tot.p * 10) / 10,
        cb: Math.round(tot.cb * 10) / 10, f: Math.round(tot.f * 10) / 10, g: g });
      n++;
      try { (window.PUMP_EN_NAMES || (window.PUMP_EN_NAMES = [])).push(ar + '|' + m[2]); } catch (e) {}
    }
    return n;
  }

  function addEx() {
    var EX = window.EX, EXK = window.EXK, EXM = window.EXM, ZP = window.ZP;
    if (!EX || !EXK || !EXM || !ZP) return 0;
    var n = 0;
    for (var i = 0; i < EXADD.length; i++) {
      var a = EXADD[i], name = a[0], dup = false;
      for (var k = 0; k < EX.length; k++) { if (EX[k][0] === name) { dup = true; break; } }
      if (dup) continue;
      var zp = ZP[a[3]];
      if (!zp || !zp.A || !zp.B) continue;
      EX.push([name, a[1], a[2], zp.A, zp.B, a[10]]);
      EXK.push(a[3]); EXM.push(a[4]);
      try {
        var PRO = window.EXPRO || (window.EXPRO = {});
        PRO[name] = { m: a[5], lv: a[6], s: a[7], r: a[8], rest: a[9], how: a[10], mis: a[11], alt: a[12] };
      } catch (e) {}
      try { (window.PUMP_EN_NAMES || (window.PUMP_EN_NAMES = [])).push(name + '|' + a[13]); } catch (e) {}
      n++;
    }
    return n;
  }

  function init() {
    var ing = 0, m = 0, x = 0;
    try { ing = addIng(); } catch (e) {}
    try { m = addMeals(); } catch (e) {}
    try { x = addEx(); } catch (e) {}
    try { window.__pump390 = { ing: ing, meals: m, ex: x }; } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
