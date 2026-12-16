/* v163-more-foods2.js — جولة محتوى تالتة: أطباق مصرية أكتر + تمارين ناقصة من القاموس
   ---------------------------------------------------------------------------
   الأطباق: كل قيمة غذائية بتتحسب من نفس قاعدة الأكل بتاعة التطبيق (window.F):
   مجموع المكوّنات بالجرام ÷ الوزن الكلي × 100. مفيش رقم مكتوب بالإيد، ومفيش طبق
   بيتضاف لو اسمه موجود بالفعل.
   التمارين: بس الأسماء اللي في قاموس الأوضاع (window.ZN) ومش موجودة في المكتبة،
   فكل تمرين جديد له رسمة جاهزة — مفيش رسم مخترع.
   إضافة بس: مفيش حاجة قديمة بتتغيّر. */
(function () {
  'use strict';
  if (window.__pumpMore163) return; window.__pumpMore163 = 1;

  function normName(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  function num(v) { v = +v; return isFinite(v) ? v : 0; }
  function pushEN(ar, en) {
    try {
      var a = window.PUMP_EN_NAMES || (window.PUMP_EN_NAMES = []);
      a.push(ar + '|' + en);
    } catch (e) {}
  }

  /* [key, ar, en, emoji, slot, pool, parts] — الجرامات للطبق الواحد */
  var MEALADD = [
    ["m163_tagen_kawareeh","طاجن كوارع بالصلصة","Trotters tagine in tomato sauce","🍲","l","P",[["kawareeh",200],["tomato",80],["onion",40],["oil",5]]],
    ["m163_sausage_tomato","سجق بالطماطم","Sausage with tomato","🍳","l","P",[["sausage",120],["tomato",100],["onion",30],["oil",5]]],
    ["m163_rokak_meat","صينية رقاق باللحمة","Rokak bake with beef","🥘","l","P",[["rokak",180],["beef",120],["onion",30]]],
    ["m163_rice_maamar_chicken","رز معمر بالفراخ","Baked rice with chicken and milk","🍚","l","P",[["ricemoamar",200],["chicken",120],["milk",30]]],
    ["m163_bechamel_meat","مكرونة بشاميل باللحمة","Bechamel pasta with beef","🍝","l","C",[["bechamel",250],["beef",100]]],
    ["m163_kofta_tomato","كفتة بالطماطم","Kofta in tomato sauce","🍅","l","P",[["kofta",150],["tomato",100],["onion",25],["oil",5]]],
    ["m163_kebab_rice","كباب بالرز","Kebab with rice and salad","🍢","l","P",[["kebab",150],["rice",200],["salad",60]]],
    ["m163_bouri_rice","سمك بوري مشوي بالرز","Grilled bouri with rice","🐟","l","P",[["bouri",180],["rice",180],["salad",60]]],
    ["m163_shrimp_garlic","جمبري بالثوم","Garlic shrimp","🍤","l","P",[["shrimp",180],["onion",30],["pepper",30],["oil",8]]],
    ["m163_adas_rice","عدس بالرز","Lentils with rice","🍛","l","C",[["adas",150],["rice",150]]],
    ["m163_lobia_rice","لوبيا بالرز","Black-eyed peas with rice","🍛","l","C",[["lobia",150],["rice",150]]],
    ["m163_moussaka_meat","مسقعة باللحمة","Moussaka with minced beef","🍆","l","P",[["moussaka",200],["beef",80]]],
    ["m163_cabbage_chicken","محشي كرنب بالفراخ","Stuffed cabbage with chicken","🥬","l","P",[["cabbage",220],["chicken",120]]],
    ["m163_fatta_hamam","فتة بالحمام","Fatta with pigeon","🍲","l","P",[["fatta",200],["hamam",150]]],
    ["m163_shakshuka_cheese","شكشوكة بالجبنة","Shakshuka with white cheese","🍳","b","P",[["shakshuka",200],["whitecheese",40],["bread",60]]],
    ["m163_chickenliver_lemon","كبدة فراخ بالليمون","Chicken liver with peppers","🍗","l","P",[["chickenliver",150],["pepper",40],["onion",30],["oil",5]]],
    ["m163_basterma_eggs","بسطرمة بالبيض","Basterma and eggs","🍳","b","P",[["basterma",60],["egg",100]]],
    ["m163_tuna_salad","سلطة تونة","Tuna salad","🥗","s","P",[["tuna",100],["salad",100],["tomato",60],["oil",5]]],
    ["m163_tuna_sandwich","ساندوتش تونة","Tuna sandwich","🥪","s","P",[["tuna",80],["bread",80],["tomato",30]]],
    ["m163_qareesh_cucumber_sandwich","ساندوتش قريش بالخيار","Cottage cheese and cucumber sandwich","🥪","s","P",[["qareesh",120],["bread",80],["cucumber",40]]],
    ["m163_sweetpotato_yogurt","بطاطا بالزبادي","Sweet potato with yogurt","🍠","s","C",[["sweetpotato",200],["yogurt",100]]],
    ["m163_rice_pudding_nuts","رز بلبن بالمكسرات","Rice pudding with pistachio","🍮","s","C",[["rizbelaban",200],["pistachio",10]]],
    ["m163_mango_milk","عصير مانجو باللبن","Mango milkshake","🥤","s","C",[["mango",150],["milk",150]]],
    ["m163_halawa_bread","حلاوة طحينية بالعيش","Halva with bread","🍯","b","C",[["halawa",40],["bread",60]]]
  ];

  /* [ar, en, equipLabel, equipChar, muscleLabel, cue] — بس اللي في ZN ومش في المكتبة */
  var EXADD = [
    ["بنش بريس بقبضة ضيقة","Close-grip bench press","بار","b","صدر + تراي","قبضة أضيق من الكتف بعرض. نزّل للصدر وادفع، والكوع قريب من الجسم."],
    ["بلوفر بالدمبل","Dumbbell pullover","دامبل","d","صدر + لاتس","استلقي على البنش، الدامبل فوق صدرك، نزّله ورا راسك بمدى مريح وارجع."],
    ["كيك باك","Kickback","دامبل","d","تراي","ميل بضهرك للأمام، الكوع ثابت جنبك، افرد الذراع لورا وارجع بتحكم."],
    ["ستيب أب بالدمبل","Dumbbell step-up","دامبل","d","أرجل","اطلع على صندوق ثابت بدفع من الرجل اللي فوق، وانزل بتحكم."],
    ["بلغاري سبليت سكوات","Bulgarian split squat","دامبل","d","أرجل","رجل ورا على بنش، انزل بالرجل اللي قدام لحد ما الفخذ يوازي الأرض."],
    ["جود مورنينج","Good morning","بار","b","أرجل + ظهر","البار على كتافك، ميل بضهرك للأمام مع ثبات الرجل، وارجع."],
    ["شراغز بالبار","Barbell shrug","بار","b","كتف","قف مستقيم، ارفع كتافك لفوق من غير ما تلوي الكوع."],
    ["ضغط أرنولد","Arnold press","دامبل","d","كتف","ابدأ بكفّين ناحية وشك، لف وادفع لفوق، وارجع بنفس المسار."],
    ["هامر كيرل","Hammer curl","دامبل","d","باي","الكفّين في بعض طول الحركة، ارفع من غير تزحيك للكوع."],
    ["كيرل تركيز","Concentration curl","دامبل","d","باي","كوعك مستند على فخذك، ارفع ببطء ونزّل ببطء."],
    ["ستيف ليج ديد ليفت","Stiff-leg deadlift","بار","b","أرجل + ظهر","رجل شبه مفرودة، نزّل البار على طول الرجل مع ضهر مستقيم."],
    ["جوبلت سكوات","Goblet squat","دامبل","d","أرجل","الدامبل على صدرك، انزل بين رجليك وادفع بالأرض."]
  ];

  function addExercises() {
    var EX = window.EX, EXK = window.EXK, EXM = window.EXM, ZN = window.ZN, ZP = window.ZP;
    if (!EX || !EXK || !EXM || !ZN || !ZP) return 0;
    var have = {}, i;
    for (i = 0; i < EX.length; i++) if (EX[i] && EX[i][0]) have[String(EX[i][0]).trim()] = 1;
    var n = 0;
    for (i = 0; i < EXADD.length; i++) {
      var a = EXADD[i], name = a[0];
      if (have[name]) continue;
      var zn = ZN[name];
      if (!zn || !zn[0]) continue;
      var zp = ZP[zn[0]];
      if (!zp || !zp.A || !zp.B) continue;
      EX.push([name, a[2], a[3], zp.A, zp.B, a[5]]);
      EXK.push(zn[0]);
      EXM.push(zn[1]);
      try { if (window.__EXG) window.__EXG.push(a[4]); } catch (e) {}
      have[name] = 1; n++;
      pushEN(name, a[1]);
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
        id: 'm163_' + (i + 1), cat: slot, n: ar, en: m[2], i: m[3], parts: parts,
        c: Math.round(tot.c), p: Math.round(tot.p * 10) / 10,
        cb: Math.round(tot.cb * 10) / 10, f: Math.round(tot.f * 10) / 10, g: g
      });
      n++;
      pushEN(ar, m[2]);
    }
    return n;
  }

  function init() {
    var ex = 0, meals = 0;
    try { ex = addExercises(); } catch (e) {}
    try { meals = addMeals(); } catch (e) {}
    try { window.__pump163 = { ex: ex, meals: meals }; } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
