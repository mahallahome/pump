/* v389-more-content.js — دفعة محتوى إضافية: أطباق مصرية (بمكوّنات موجودة في جدول F فقط،
   فالسعرات بتتحسب بنفس طريقة التطبيق) + تمارين جديدة على نفس محرك الرسومات ZP.
   مفيش أي حاجة بتتكتب فوق موجود: الطبق أو التمرين بيتخطى لو الاسم موجود بالفعل. */
(function () {
  'use strict';
  if (window.__pumpMore389) return; window.__pumpMore389 = 1;

  function normName(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  function num(v) { v = +v; return isFinite(v) ? v : 0; }

  /* [key, ar, en, emoji, slot, pool, [[ingredient, grams], ...]] */
  var MEALADD = [
    ["eg389_fattah_beef","فتة باللحمة","Beef fattah","🍚","l","P",[["bread",90],["rice",100],["beef",120],["garlic",8],["ghee",8],["tomato",50]]],
    ["eg389_fattah_chicken","فتة بالفراخ","Chicken fattah","🍚","l","P",[["bread",90],["rice",100],["chicken",130],["garlic",8],["ghee",8]]],
    ["eg389_rice_pudding","رز بلبن","Rice pudding","🍮","d","C",[["rice",60],["milk",220],["sugar",12]]],
    ["eg389_rice_pudding_nuts","رز بلبن بالمكسرات","Rice pudding with nuts","🍮","d","C",[["rice",60],["milk",200],["sugar",10],["almond",10],["pistachio",8]]],
    ["eg389_rokak_meat","رقاق باللحمة المفرومة","Rokak with minced beef","🥟","l","P",[["rokak",90],["beef",120],["onion",50],["ghee",8],["tomato",40]]],
    ["eg389_rokak_honey","رقاق بالعسل","Rokak with honey","🍯","s","C",[["rokak",80],["honey",20],["ghee",6]]],
    ["eg389_couscous_veg","كسكسي بالخضار","Couscous with vegetables","🍲","l","C",[["couscous",200],["tomato",80],["onion",50],["ghee",8]]],
    ["eg389_couscous_nuts_milk","كسكسي باللبن والمكسرات","Couscous with milk and nuts","🥣","s","C",[["couscous",140],["milk",180],["almond",12],["honey",10]]],
    ["eg389_beef_rice_tomato","لحمة بالرز والطماطم","Beef with rice and tomato","🍲","l","P",[["beef",140],["rice",150],["tomato",60],["onion",40]]],
    ["eg389_milk_honey_almond","لبن بالعسل واللوز","Milk with honey and almonds","🥛","s","C",[["milk",250],["honey",15],["almond",10]]],
    ["eg389_rice_coconut_milk","طاجن رز بلبن بجوز الهند","Baked rice pudding with coconut","🍮","d","C",[["rice",70],["milk",200],["coconut",12],["sugar",8]]],
    ["eg389_rokak_milk_honey","رقاق باللبن والعسل","Rokak with milk and honey","🍯","s","C",[["rokak",70],["milk",180],["honey",12]]],
    ["eg389_chicken_rice_garlic","فراخ بالرز والثوم","Chicken with garlic rice","🍗","l","P",[["chicken",160],["rice",150],["garlic",10],["ghee",6],["onion",40]]],
    ["eg389_beef_rokak_bake","صينية رقاق باللحمة","Baked rokak with beef","🥘","d","P",[["rokak",80],["beef",110],["milk",120],["onion",40],["ghee",6]]],
    ["eg389_couscous_chicken_veg","كسكسي بالفراخ والخضار","Couscous with chicken and vegetables","🍲","l","P",[["couscous",190],["chicken",150],["tomato",70],["onion",50],["ghee",6]]],
    ["eg389_lentil_soup_lite","شوربة عدس خفيفة","Light lentil soup","🥣","s","C",[["lentil",120],["onion",40],["tomato",40],["ghee",4]]],
    ["eg389_yogurt_cucumber","زبادي بالخيار","Yogurt with cucumber","🥗","s","P",[["yogurt",150],["cucumber",80]]],
    ["eg389_tuna_salad","سلطة تونة","Tuna salad","🥗","l","P",[["tuna",100],["tomato",60],["cucumber",60],["onion",30],["lemon",10]]]
  ];

  /* [name, equip, gender, pose, muscleKey, muscleLabel, level, sets, reps, rest, howto, mistakes, alt, en] */
  var EXADD = [
    ["بنش دمبل مايل بالتبادل","دمبل","m","incline","chest","صدر","متوسط","3","10-12","75","اتكئ على بنش مايل ٣٠ درجة، وانزل بالدمبل لحد ما تحس بشد في الصدر، واطلع بالتبادل.","نزول سريع بالوزن؛ فتح الكوع لآخر مدى","بنش بار مايل","Incline dumbbell press"],
    ["كابل كروس من أعلى","كابل","m","flyd","chest","صدر","متوسط","3","12-15","60","اقف في نص الجهاز، والذراعين مفتوحين قليلًا، وضمهم لتحت قدامك من غير ما تلف الكوع.","لف الجسم بالوزن؛ استخدام وزن كبير","كابل كروس من تحت","High cable crossover"],
    ["سحب أرضي بالكابل واسع","كابل","m","rowi","back","ضهر","متوسط","3","10-12","75","اقعد والضهر مفرود، واسحب المقبض ناحية وسطك وضم لوح الكتف.","تقويس الضهر؛ سحب بالدراع مش بالضهر","سحب أرضي بالبار","Wide cable row"],
    ["سحب علوي قبضة ضيقة","جهاز","m","apu","back","ضهر","مبتدئ","3","10-12","60","اسحب البار ناحية صدرك العلوي بقبضة ضيقة، وانزل بهدوء.","شد البار ورا الرقبة؛ استخدام زخم","سحب علوي واسع","Close grip pulldown"],
    ["سكوات جوبليت","دمبل","m","fsquat","legs","رجل","مبتدئ","3","12-15","60","امسك الدمبل على صدرك، وانزل بين رجليك مع ضهر مفرود، واطلع بالكعب.","رفع الكعب؛ نزول بسرعة","سكوات بالبار","Goblet squat"],
    ["رفعة رومانية بالبار","بار","m","dead","legs","رجل","متقدم","3","8-10","90","امسك البار قدامك، ولف من الورك مع ثبات الركبة شبه مفرودة، وانزل لحد نص الساق.","تقويس الضهر؛ استخدام وزن أكبر من التحكم","رفعة رومانية بالدمبل","Romanian deadlift"],
    ["لانجز ماشي بالدمبل","دمبل","m","lungeD","legs","رجل","متوسط","3","10-12","75","خطوة واسعة لقدام، انزل بالركبة الخلفية قريب من الأرض، وارجع وبدّل.","ميل الجسم لقدام؛ خطوة قصيرة","لانجز ثابت","Walking lunge"],
    ["دفع كتف بالدمبل جالس","دمبل","m","ohp","shoulder","أكتاف","متوسط","3","8-12","75","اقعد بضهر مسند، واطلع بالدمبل لفوق من غير ما تقفل الكوع بقوة.","تقويس الضهر؛ نزول سريع","دفع كتف بالبار","Seated dumbbell shoulder press"],
    ["رفرفة جانبية بالكابل","كابل","m","cflh","shoulder","أكتاف","مبتدئ","3","12-15","45","اقف جنب الجهاز، وارفع الإيد لفوق لحد مستوى الكتف مع كوع ثابت شبه مفرود.","رفع بالجسم؛ وزن كبير","رفرفة جانبية بالدمبل","Cable lateral raise"],
    ["بايسبس بار EZ","بار","m","curlc","biceps","باي","مبتدئ","3","10-12","60","امسك البار بقبضة متوسطة، واطلع بالكوع ثابت من غير ما تتحرك من مكانك.","تأرجح الجسم؛ نزول سريع","بايسبس دمبل","EZ bar curl"],
    ["مطرقة دمبل","دمبل","m","mcurl","biceps","باي","مبتدئ","3","10-12","60","امسك الدمبل بقبضة محايدة واطلع بيهم مع تثبيت الكوع جنبك.","رفع الكتف؛ استخدام زخم","بايسبس بالكابل","Hammer curl"],
    ["تراي بالحبل","كابل","m","cpd","triceps","تراي","مبتدئ","3","12-15","45","امسك الحبل وافرد الكوع لتحت لحد الآخر، وافتح الحبل شوية في الآخر.","تحريك الكوع لقدام؛ وزن كبير","تراي بالبار","Rope triceps pushdown"],
    ["كرانش بالكابل","كابل","m","mcrunch","abs","بطن","متوسط","3","12-15","45","اقعد على ركبك قدام الجهاز، واطبق بطنك ولف ضهرك لتحت من غير سحب بالدراعات.","سحب بالدراعات؛ استخدام وزن كبير","كرانش أرضي","Cable crunch"],
    ["سكوات هاك","جهاز","m","hack","legs","رجل","متقدم","3","8-10","90","حط كتفك تحت المسند، وانزل لحد ما تكون الركبة قريبة ٩٠ درجة، واطلع بالكعب.","نزول سريع؛ رفع الكعب","سكوات أمامي","Hack squat"]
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
      R.push({ id: 'm389_' + (i + 1), cat: slot, n: ar, en: m[2], i: m[3], parts: parts,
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
    var m = 0, x = 0;
    try { m = addMeals(); } catch (e) {}
    try { x = addEx(); } catch (e) {}
    try { window.__pump389 = { meals: m, ex: x }; } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
