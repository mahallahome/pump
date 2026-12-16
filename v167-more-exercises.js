/* v167-more-exercises.js — تمارين بأساليب (ماشين/كابل/دمبل) ناقصة من المكتبة
   كل اسم هنا موجود في قاموس الأوضاع (window.ZN) وله رسمة جاهزة، ومش موجود في المكتبة
   بالاسم ده. اتخطّيت الأسماء اللي هي نفس التمرين الموجود باسم تاني (زي «بنش بريس مسطح»
   = «بنش بريس بالبار») عشان المكتبة ما تتكررش. إضافة بس. */
(function () {
  'use strict';
  if (window.__pumpEx167) return; window.__pumpEx167 = 1;

  var EXADD = [
    ["سحب الكابل للذقن","Cable upright row","كابل","c","كتف + ترابيس","البار منخفض، اسحب لفوق لحد الصدر العلوي والكوع عالي، ونزّل بتحكم."],
    ["تراي بوش داون بالحبل","Rope pushdown","كابل","c","تراي","الكوع ثابت جنبك، افرد الذراع وافتح الحبل في الآخر."],
    ["تراي أوفر هيد بالحبل","Rope overhead extension","كابل","c","تراي","الحبل ورا راسك، الكوع لفوق، افرد وارجع ببطء."],
    ["كيرل كابل بالبار","Cable curl (bar)","كابل","c","باي","قف بعيد عن الجهاز، ارفع البار بالكوع الثابت ونزّل بتحكم."],
    ["شولدر برس ماشين","Machine shoulder press","ماشين","m","كتف","اضبط الكرسي لحد ما المقابض تبقى عند كتفك، ادفع لفوق ونزّل ببطء."],
    ["لات بول داون ماشين قبضة واسعة","Wide-grip lat pulldown","ماشين","m","ظهر","اسحب البار لعضم الترقوة مع فتح الصدر، وارجع بتحكم."],
    ["سيتد رو ماشين","Machine seated row","ماشين","m","ظهر","صدرك مستند، اسحب المقابض لجسمك وضيّق لوح الكتف."],
    ["سمانة واقف ماشين","Standing calf raise machine","ماشين","m","أرجل","قف على أطراف أصابعك، اطلع لأقصى نقطة وارتجع ببطء."],
    ["سمانة جالس ماشين","Seated calf raise machine","ماشين","m","أرجل","الركبة مثنية ٩٠ درجة، اطلع ونزّل بتحكم."],
    ["أب كرانش ماشين","Machine ab crunch","ماشين","m","بطن","اتكئ على الظهر، اقبض بطنك ولف الجسم لفوق ببطء."],
    ["شولدر برس سميث جالس","Smith machine shoulder press","سميث","s","كتف","البار مسار ثابت، نزّل لحد الذقن وادفع لفوق."],
    ["كيبل فلاي متوسط","Mid cable fly","كابل","c","صدر","المقابض في مستوى صدرك، ضمهم لبعض قدامك وارجع بتحكم."],
    ["رفرفة جانبية كابل بذراع واحدة","Single-arm cable lateral raise","كابل","c","كتف","الكابل ورا جسمك، ارفع بإيد واحدة لحد مستوى الكتف."],
    ["سيتد كيبل رو قبضة ضيقة","Close-grip cable row","كابل","c","ظهر","قبضة ضيقة، اسحب للبطن مع ثبات الجسم."],
    ["ضغط كابل للصدر واقف","Standing cable chest press","كابل","c","صدر","خطوة واحدة لقدام، ادفع المقابض قدامك وارجع بتحكم."],
    ["سمانة جالس بالدمبل","Seated dumbbell calf raise","دامبل","d","أرجل","دامبل على ركبتك، اطلع بالسمانة ونزّل ببطء."],
    ["روماني ديد ليفت بالدمبل","Dumbbell Romanian deadlift","دامبل","d","أرجل + ظهر","الدامبلز قدام فخدك، نزّل بضهر مستقيم وارجع بدفع الحوض."],
    ["فرنش بريس نايم بالدمبل","Lying dumbbell triceps extension","دامبل","d","تراي","استلقي، نزّل الدامبلز جنب راسك وافرد الكوع."],
    ["كرانش بالدمبل على الصدر","Weighted crunch","دامبل","d","بطن","الدامبل على صدرك، ارفع كتافك من الأرض واقبض بطنك."],
    ["لانجز ماشي بالدمبل","Dumbbell walking lunge","دامبل","d","أرجل","خطوة واسعة، انزل بركبتك الورا لفوق شوية وكمّل خطوات."]
  ];

  function normName(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }

  function add() {
    var EX = window.EX, EXK = window.EXK, EXM = window.EXM, ZN = window.ZN, ZP = window.ZP;
    if (!EX || !EXK || !EXM || !ZN || !ZP) return 0;
    var have = {}, i;
    for (i = 0; i < EX.length; i++) if (EX[i] && EX[i][0]) have[normName(EX[i][0])] = 1;
    var n = 0;
    for (i = 0; i < EXADD.length; i++) {
      var a = EXADD[i], name = a[0];
      if (have[normName(name)]) continue;
      var zn = ZN[name];
      if (!zn || !zn[0]) continue;
      var zp = ZP[zn[0]];
      if (!zp || !zp.A || !zp.B) continue;
      EX.push([name, a[2], a[3], zp.A, zp.B, a[5]]);
      EXK.push(zn[0]);
      EXM.push(zn[1]);
      try { if (window.__EXG) window.__EXG.push(a[4]); } catch (e) {}
      try { (window.PUMP_EN_NAMES || (window.PUMP_EN_NAMES = [])).push(name + '|' + a[1]); } catch (e) {}
      have[normName(name)] = 1; n++;
    }
    return n;
  }

  function init() {
    var n = 0;
    try { n = add(); } catch (e) {}
    try { window.__pump167 = { ex: n, total: (window.EX || []).length }; } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
