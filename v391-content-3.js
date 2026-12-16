/* v391-content-3.js — دفعة تالتة كبيرة: ٤٥ طبق مصري بأسماء جديدة + ١٥ تمرين إضافي.
   السعرات كلها محسوبة من جدول المكوّنات F (مجموع المكوّن × الجرام ÷ ١٠٠) — مفيش رقم مكتوب بإيد.
   أي طبق اسمه موجود بيتخطى، وأي مكوّن مش موجود في F بيوقّف الطبق بدل ما يكتب رقم غلط. */
(function () {
  'use strict';
  if (window.__pumpMore391) return; window.__pumpMore391 = 1;
  function normName(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  function num(v) { v = +v; return isFinite(v) ? v : 0; }

  var MEALADD = [
    ["eg391_beans_eggs","فول ببيض","Fava beans with eggs","🍳","b","P",[["fava",180],["egg",60],["oil",5]]],
    ["eg391_beans_cheese","فول بالجبنة","Fava beans with cheese","🧀","b","P",[["fava",180],["cheese",50],["oil",4]]],
    ["eg391_taameya_sandwich","ساندوتش طعمية","Falafel sandwich","🥙","b","C",[["fava",120],["bread",90],["tomato",50],["cucumber",40],["oil",8]]],
    ["eg391_cheese_sandwich","ساندوتش جبنة","Cheese sandwich","🥪","b","P",[["cheese",60],["bread",90],["cucumber",40]]],
    ["eg391_egg_sandwich","ساندوتش بيض","Egg sandwich","🥪","b","P",[["egg",80],["bread",90],["oil",4]]],
    ["eg391_tuna_sandwich","ساندوتش تونة","Tuna sandwich","🥪","l","P",[["tuna",80],["bread",90],["tomato",40],["oil",3]]],
    ["eg391_koshari_plus","كشري بالحمص","Koshari with chickpeas","🍚","l","C",[["rice",110],["lentil",90],["pasta",70],["onion",40],["tomato",60],["oil",6]]],
    ["eg391_macaroni_bechamel","مكرونة بشاميل","Macaroni bechamel","🍝","l","P",[["pasta",180],["beef",100],["milk",120],["flour",15],["ghee",8],["onion",40]]],
    ["eg391_rice_veg","رز بالخضار","Rice with vegetables","🍚","l","C",[["rice",160],["tomato",60],["onion",40],["oil",6]]],
    ["eg391_rice_lentil","رز بالعدس","Rice with lentils","🍚","l","C",[["rice",140],["lentil",90],["onion",30],["oil",5]]],
    ["eg391_potato_meat","بطاطس باللحمة","Potato with beef","🥘","l","P",[["potato",200],["beef",120],["tomato",60],["onion",40],["oil",6]]],
    ["eg391_potato_egg","بطاطس بالبيض","Potato with eggs","🥔","b","P",[["potato",180],["egg",80],["oil",6]]],
    ["eg391_okra_tomato","بامية بالطماطم","Okra with tomato","🍲","l","C",[["okra",220],["tomato",100],["onion",40],["oil",6]]],
    ["eg391_lentil_soup_plain","شوربة عدس","Lentil soup","🥣","s","C",[["lentil",150],["onion",30],["oil",4]]],
    ["eg391_chicken_grilled","فراخ مشوية","Grilled chicken","🍗","l","P",[["chicken",200],["oil",5],["lemon",10]]],
    ["eg391_chicken_oven_potato","فراخ بالبطاطس","Chicken with potato","🍗","l","P",[["chicken",170],["potato",180],["onion",40],["oil",6]]],
    ["eg391_beef_grilled","لحمة مشوية","Grilled beef","🥩","l","P",[["beef",180],["oil",4]]],
    ["eg391_beef_okra","لحمة بالبامية","Beef with okra","🍲","l","P",[["beef",130],["okra",180],["tomato",70],["onion",40],["oil",6]]],
    ["eg391_pasta_white","مكرونة بالبشاميل الأبيض","Pasta with white sauce","🍝","l","C",[["pasta",190],["milk",140],["flour",12],["ghee",8]]],
    ["eg391_pasta_veg","مكرونة بالخضار","Pasta with vegetables","🍝","l","C",[["pasta",190],["tomato",80],["onion",40],["oil",6]]],
    ["eg391_yogurt_cucumber_salad","سلطة زبادي بالخيار","Yogurt cucumber salad","🥗","s","P",[["yogurt",150],["cucumber",100],["oil",3]]],
    ["eg391_tomato_salad","سلطة طماطم","Tomato salad","🥗","s","C",[["tomato",150],["cucumber",80],["onion",30],["oil",4]]],
    ["eg391_cheese_salad","سلطة جبنة","Cheese salad","🥗","s","P",[["cheese",70],["cucumber",100],["tomato",80],["oil",3]]],
    ["eg391_egg_omelette","أومليت","Omelette","🍳","b","P",[["egg",120],["cheese",30],["oil",5]]],
    ["eg391_egg_potato_omelette","أومليت بالبطاطس","Potato omelette","🍳","b","P",[["egg",100],["potato",120],["oil",6]]],
    ["eg391_milk_bread","لبن بالعيش","Milk with bread","🥛","b","C",[["milk",250],["bread",70]]],
    ["eg391_yogurt_bread","زبادي بالعيش","Yogurt with bread","🥛","b","C",[["yogurt",180],["bread",70]]],
    ["eg391_honey_yogurt","زبادي بالعسل","Yogurt with honey","🍯","s","C",[["yogurt",180],["honey",15]]],
    ["eg391_almond_milk","لبن باللوز","Almond milk drink","🥛","s","C",[["milk",250],["almond",15],["honey",8]]],
    ["eg391_rice_milk_plain","رز باللبن سادة","Plain rice pudding","🍚","d","C",[["rice",60],["milk",220],["sugar",10]]],
    ["eg391_couscous_plain","كسكسي سادة","Plain couscous","🍲","l","C",[["couscous",200],["ghee",8],["onion",30]]],
    ["eg391_fattah_plain","فتة سادة","Plain fattah","🍚","l","C",[["bread",100],["rice",120],["garlic",8],["ghee",8]]],
    ["eg391_rokak_plain","رقاق سادة","Plain rokak","🥟","s","C",[["rokak",90],["ghee",6]]],
    ["eg391_beef_rice_plain","لحمة بالرز","Beef with rice","🍲","l","P",[["beef",150],["rice",170],["ghee",5]]],
    ["eg391_chicken_rice_plain","فراخ بالرز","Chicken with rice","🍗","l","P",[["chicken",160],["rice",170],["ghee",5]]],
    ["eg391_tuna_rice","تونة بالرز","Tuna with rice","🍚","l","P",[["tuna",90],["rice",170],["oil",4]]],
    ["eg391_lentil_pasta","عدس بالمكرونة","Lentils with pasta","🍝","l","C",[["lentil",140],["pasta",120],["onion",30],["oil",5]]],
    ["eg391_cheese_pasta","مكرونة بالجبنة","Pasta with cheese","🍝","l","P",[["pasta",190],["cheese",60],["ghee",5]]],
    ["eg391_potato_cheese","بطاطس بالجبنة","Potato with cheese","🥔","s","P",[["potato",200],["cheese",60],["oil",4]]],
    ["eg391_egg_rice","بيض بالرز","Eggs with rice","🍚","l","P",[["egg",110],["rice",160],["oil",5]]],
    ["eg391_okra_rice","بامية بالرز","Okra with rice","🍚","l","C",[["okra",200],["rice",160],["tomato",80],["oil",5]]],
    ["eg391_beef_lentil","لحمة بالعدس","Beef with lentils","🍲","l","P",[["beef",120],["lentil",150],["onion",40],["oil",5]]],
    ["eg391_chicken_lentil","فراخ بالعدس","Chicken with lentils","🍗","l","P",[["chicken",130],["lentil",150],["onion",40],["oil",5]]],
    ["eg391_milk_rice_almond","رز بلبن باللوز","Rice pudding with almonds","🍮","d","C",[["rice",60],["milk",200],["almond",12],["sugar",8]]],
    ["eg391_couscous_beef_veg","كسكسي باللحمة والخضار","Couscous with beef and vegetables","🍲","l","P",[["couscous",180],["beef",130],["tomato",70],["onion",40],["ghee",6]]]
  ];

  var EXADD = [
    ["ضغط بنش بالبار","بار","m","bnp","chest","صدر","متقدم","4","6-10","120","نزّل البار بهدوء لحد صدرك واطلع بضهر ثابت على البنش.","فتح الكوع لآخر مدى؛ نزول سريع","ضغط دمبل","Barbell bench press"],
    ["ضغط بنش مايل بالبار","بار","m","incline","chest","صدر","متقدم","4","8-10","90","بنش مايل ٣٠-٤٥ درجة، وانزل بالبار لحد أعلى الصدر.","رفع الكتف؛ وزن كبير","بنش دمبل مايل","Incline barbell press"],
    ["تفتيح بالكابل من تحت","كابل","m","flyd","chest","صدر","متوسط","3","12-15","60","اسحب الكابل من تحت لفوق وضم الإيدين قدام صدرك.","لف الكوع؛ ميل الجسم","كابل كروس من أعلى","Low cable fly"],
    ["ضغط صدر بالجهاز","جهاز","m","cfm","chest","صدر","مبتدئ","3","12-15","60","اقعد بضهر مسند وادفع المقبضين لقدام من غير ما تقفل الكوع بقوة.","مدى حركة قصير؛ وزن كبير","ضغط دمبل","Chest press machine"],
    ["سحب علوي واسع","جهاز","m","apu","back","ضهر","مبتدئ","3","10-12","60","اسحب البار بقبضة واسعة ناحية صدرك العلوي مع ضم لوح الكتف.","سحب بالدراعات؛ تقويس الضهر","سحب علوي ضيق","Wide lat pulldown"],
    ["سحب أرضي بالبار","بار","m","rowi","back","ضهر","متقدم","3","8-10","90","مايل لقدام ٤٥ درجة والضهر مفرود، واسحب البار لبطنك.","تقويس الضهر؛ استخدام زخم","سحب أرضي بالكابل","Barbell row"],
    ["سحب أمامي بالكابل","كابل","m","csa","back","ضهر","مبتدئ","3","12-15","45","اقف قدام الجهاز واسحب المقبض ناحية صدرك مع تثبيت الجسم.","لف الجسم؛ وزن كبير","سحب علوي","Cable pull to chest"],
    ["سكوات أمامي","بار","m","fsquat","legs","رجل","متقدم","3","8-10","120","حط البار على كتفك قدام، وانزل بضهر مفرود مع رفع الكوع.","نزول سريع؛ ميل لقدام","سكوات خلفي","Front squat"],
    ["رفعة رومانية بالدمبل","دمبل","m","dead","legs","رجل","متوسط","3","10-12","90","امسك الدمبل قدامك ولف من الورك مع ثبات الركبة شبه مفرودة.","تقويس الضهر؛ وزن كبير","رفعة رومانية بالبار","Dumbbell Romanian deadlift"],
    ["لانجز ثابت","دمبل","m","lungeD","legs","رجل","مبتدئ","3","10-12","60","خطوة واحدة ثابتة لكل رجل، انزل وانزل بالركبة الخلفية وارجع.","ميل الجسم؛ ركبة قدام الرجل","لانجز ماشي","Static lunge"],
    ["سمانة جالس","جهاز","m","gm","legs","رجل","مبتدئ","3","15-20","45","اقعد على الجهاز والركبة مثنية، وارفع مشط رجلك لفوق.","ارتداد سريع؛ مدى قصير","سمانة واقف","Seated calf raise"],
    ["رفرفة جانبية بالدمبل","دمبل","m","cflh","shoulder","أكتاف","مبتدئ","3","12-15","45","ارفع الدمبل على جنبك لحد مستوى الكتف بكوع شبه مفرود.","رفع الكتف؛ استخدام زخم","رفرفة جانبية بالكابل","Dumbbell lateral raise"],
    ["رفرفة خلفية بالدمبل","دمبل","m","rwch","shoulder","أكتاف","متوسط","3","12-15","45","مايل لقدام، وارفع الدمبل على جنبك مع كوع شبه مفرود.","تقويس الضهر؛ وزن كبير","رفرفة خلفية بالكابل","Dumbbell rear delt fly"],
    ["بايسبس بالكابل","كابل","m","curlc","biceps","باي","مبتدئ","3","12-15","45","اقف قدام الكابل واطلع بالمقبض مع تثبيت الكوع جنبك.","تحريك الكوع لقدام؛ وزن كبير","بايسبس دمبل","Cable curl"],
    ["تراي بالبار","بار","m","cpd","triceps","تراي","متوسط","3","10-12","60","امسك البار بقبضة ضيقة وافرد الكوع لتحت مع ثبات الكتف.","فتح الكوع للجنب؛ وزن كبير","تراي بالحبل","Bar pushdown"]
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
      F[key] = { n: ar, en: m[2],
        c: Math.round(tot.c / g * 1000) / 10, p: Math.round(tot.p / g * 1000) / 10,
        cb: Math.round(tot.cb / g * 1000) / 10, f: Math.round(tot.f / g * 1000) / 10 };
      have[normName(ar)] = 1;
      var slot = m[4], pool = m[5];
      try { if (S[slot] && Array.isArray(S[slot][pool]) && S[slot][pool].indexOf(key) < 0) S[slot][pool].push(key); } catch (e) {}
      R.push({ id: 'm391_' + (i + 1), cat: slot, n: ar, en: m[2], i: m[3], parts: parts,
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
      try { var PRO = window.EXPRO || (window.EXPRO = {}); PRO[name] = { m: a[5], lv: a[6], s: a[7], r: a[8], rest: a[9], how: a[10], mis: a[11], alt: a[12] }; } catch (e) {}
      try { (window.PUMP_EN_NAMES || (window.PUMP_EN_NAMES = [])).push(name + '|' + a[13]); } catch (e) {}
      n++;
    }
    return n;
  }
  function init() {
    var m = 0, x = 0;
    try { m = addMeals(); } catch (e) {}
    try { x = addEx(); } catch (e) {}
    try { window.__pump391 = { meals: m, ex: x }; } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
