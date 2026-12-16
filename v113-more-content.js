/* v113-more-content.js — جولة المحتوى التانية: تمارين أكتر في المكتبة + أطباق جديدة.
   ---------------------------------------------------------------------------
   التمارين: المكتبة كانت بتعرض 62 كارت، والقاموس الداخلي (window.ZN) فيه 195 تمرين
   بأوضاع رسم جاهزة (window.ZP). الملف ده بيطلّع 195 تمرين منهم للمكتبة، كل واحد بشرح
   مكتوب وبنفس الوضع اللي القاموس بيشاور عليه، فمفيش رسم جديد ومفيش حركة مخترعة.
   37 اسم اتسابوا برّه عن قصد لأنهم نفس التمرين اللي موجود بكارت تاني (مثلاً
   «بنش بريس مسطح» = «بنش بريس بالبار») — قايمة SKIP تحت بتسمّيهم.
   الأطباق: 1,356 طبق جديد، وكل قيمة غذائية فيها محسوبة من نفس قاعدة الأكل بتاعة التطبيق
   (مجموع المكوّنات بالجرام ÷ الوزن الكلي × 100)، مش أرقام مكتوبة بالإيد.
   إضافة بس: مفيش حاجة موجودة بتتغيّر، وأي اسم موجود بالفعل بيتخطّى.
*/
(function () {
  'use strict';
  if (window.__pumpMore113) return; window.__pumpMore113 = 1;

  var EXADD = [
    ["بنش بريس منحدر","Decline barbell bench press","بار","b","صدر","راسك واطي ورجليك مثبتة. نزّل البار على وسط صدرك وادفع لفوق."],
    ["ضغط دمبل منحدر","Decline dumbbell press","دامبل","d","صدر","البنش منحدر. ادفع الدامبلز من وسط صدرك لفوق وارتجع بتحكم."],
    ["ضغط دمبل على الأرض","Dumbbell floor press","دامبل","d","صدر","نايم على الأرض والكوع بيلمس الأرض في الآخر. ادفع لفوق وارجع بهدوء."],
    ["ضغط دمبل بقبضة محايدة","Neutral-grip dumbbell press","دامبل","d","صدر","الكفوف في اتجاه بعض. ادفع الدامبلز لفوق من غير ما تلف رسغك."],
    ["فلاي دمبل منحدر","Decline dumbbell fly","دامبل","d","صدر","البنش منحدر. افتح الدامبلز جنبك بدراع مثني شوية وارجع ضمّهم."],
    ["فلاي دمبل على الأرض","Floor dumbbell fly","دامبل","d","صدر","نايم على الأرض. افتح الدامبلز لحد ما كوعك يقرب من الأرض وارجع."],
    ["بنش بريس بقبضة عكسية","Reverse-grip bench press","بار","b","صدر","قبضتك من تحت. نزّل البار لصدرك بهدوء وادفع، واستخدم وزن أخف من المعتاد."],
    ["بنش بريس بوقفة (Paused)","Paused bench press","بار","b","صدر","وقّف البار على صدرك ثانية وانت مشرخ، وبعدين ادفعه."],
    ["بنش بريس سميث","Smith machine bench press","جهاز","m","صدر","البار على مسار ثابت. نزّله لصدرك وادفع."],
    ["بنش بريس مائل سميث","Smith machine incline press","جهاز","m","صدر","البنش مايل. نزّل البار على أعلى صدرك وادفع."],
    ["شست برس ماشين","Machine chest press","جهاز","m","صدر","اضبط الكرسي بحيث المقبض على مستوى صدرك. ادفع لفوق وارجع بهدوء."],
    ["بيك ديك فلاي ماشين","Pec deck fly","جهاز","m","صدر","ضم المقبضين قدام صدرك وارجع بهدوء من غير ما تفتح كوعك."],
    ["كيبل فلاي من فوق لتحت","High-to-low cable fly","كابل","m","صدر","اسحب المقبضين من فوق لتحت وضمهم قدام صدرك."],
    ["كيبل فلاي من تحت لفوق","Low-to-high cable fly","كابل","m","صدر","اسحب من تحت لفوق وضمهم قدام صدرك من غير ما ترفع كتفك."],
    ["بنش بريس بقبضة ضيقة","Close-grip bench press","بار","b","تراي","قبضتك بعرض كتفك والكوع قريب من جسمك. نزّل البار لصدرك وادفع بتراي."],
    ["بنش بريس مائل بقبضة ضيقة","Close-grip incline press","بار","b","تراي","البنش مايل والقبضة ضيقة. نزّل على أعلى صدرك وادفع بتراي."],
    ["ضغط دمبل بقبضة ضيقة","Close-grip dumbbell press","دامبل","d","تراي","الدامبلز ملزوقة في بعض. نزّلهم لصدرك وادفع بتراي."],
    ["ديد ليفت سومو","Sumo deadlift","بار","b","ضهر","رجلك واسعة وصوابعك ماسكة البار من جوه. ادفع الأرض وارفع بظهر مستقيم."],
    ["تجديف بالبار بقبضة سفلية","Underhand barbell row","بار","b","ضهر","قبضتك من تحت بعرض كتفك. اسحب البار ناحية بطنك وضم لوح كتفك."],
    ["تجديف بيندلاي","Pendlay row","بار","b","ضهر","جسمك أفقي تقريبًا. اسحب البار من الأرض لبطنك كل تكرار وارجع للأرض."],
    ["تجديف T-Bar (لاندماين)","T-bar row (landmine)","بار","b","ضهر","البار في اللاندماين. اسحب ناحية صدرك من غير ما ترفع جسمك."],
    ["تجديف سيل (على بنش)","Seal row","بار","b","ضهر","جسمك نايم على البنش. اسحب البار لبطنك من غير ما تتحرك."],
    ["ديد ليفت بالدمبل","Dumbbell deadlift","دامبل","d","ضهر","الدامبلز جنب رجلك. ادفع الأرض وارفع بظهر مستقيم."],
    ["تجديف ميدوز بدمبل","Meadows row","دامبل","d","ضهر","البار في اللاندماين بإيد واحدة. اسحب ناحية وسطك والكوع قريب من جسمك."],
    ["بلوفر دمبل للضهر","Dumbbell pullover for back","دامبل","d","ضهر","نايم والدامبل فوق صدرك. نزّله ورا راسك وارجع، وحس الشد في الضهر."],
    ["لات بول داون قبضة ضيقة","Close-grip lat pulldown","كابل","m","ضهر","قبضة ضيقة. اسحب ناحية صدرك وضم لوح كتفك."],
    ["لات بول داون قبضة عكسية","Underhand lat pulldown","كابل","m","ضهر","قبضتك من تحت. اسحب ناحية صدرك وخلي ضهرك مستقيم."],
    ["سيتد كيبل رو قبضة واسعة","Wide-grip seated cable row","كابل","m","ضهر","اسحب ناحية أسفل صدرك والكوع لبرا شوية."],
    ["ستريت آرم بول داون","Straight-arm pulldown","كابل","m","ضهر","دراعك مفرود. اسحب البار لتحت لحد فخذك وحس الشد في الضهر."],
    ["لات بول داون ماشين قبضة محايدة","Neutral-grip machine pulldown","جهاز","m","ضهر","الكفوف في اتجاه بعض. اسحب ناحية صدرك وضم لوح كتفك."],
    ["عقلة بالمساعدة (ماشين)","Assisted pull-up","جهاز","m","ضهر","اسحب نفسك لفوق لحد ما دقنك تقرب من البار، والمساعدة على قد ما تحتاج."],
    ["شراغز بالبار","Barbell shrug","بار","b","أكتاف","البار قدامك ودراعك مفرود. ارفع كتفك لفوق واعصر وارجع بهدوء."],
    ["شراغز بالدمبل","Dumbbell shrug","دامبل","d","أكتاف","الدامبلز جنب رجلك. ارفع كتفك ناحية ودنك واعصر ثانية."],
    ["ضغط كتف بالبار جالس","Seated barbell press","بار","b","أكتاف","قاعد على البنش بظهر مسنود. ادفع البار لفوق ونزّله لحد دقنك."],
    ["سحب البار للذقن","Barbell upright row","بار","b","أكتاف","قبضة بعرض كتفك. اسحب البار لفوق لحد منتصف صدرك والكوع أعلى من رسغك."],
    ["ضغط خلف الرقبة","Behind-the-neck press","بار","b","أكتاف","نزّل البار ورا راسك بهدوء وارفع لفوق. لو حسيت ضغط في كتفك بلاش الحركة دي."],
    ["سحب الدمبل للذقن","Dumbbell upright row","دامبل","d","أكتاف","اسحب الدامبلز لفوق ناحية دقنك والكوع أعلى من رسغك."],
    ["بوش بريس","Push press","بار","b","أكتاف","انزل بسيط بالركبة وادفع البار لفوق بزخم من رجلك."],
    ["ضغط كتف بالبار من الأرض (Z-Press)","Barbell Z-press","بار","b","أكتاف","قاعد على الأرض ورجلك مفرودة. ادفع البار لفوق من غير ما تقوّس ضهرك."],
    ["ضغط كتف دمبل من الأرض (Z-Press)","Dumbbell Z-press","دامبل","d","أكتاف","قاعد على الأرض. ادفع الدامبلز لفوق من غير ما تقوّس ضهرك."],
    ["ضغط كتف دمبل بذراع واحدة","Single-arm dumbbell press","دامبل","d","أكتاف","ادفع دامبل واحد لفوق وانت شادد بطنك من غير ما تميل."],
    ["فارمر كاري","Farmer carry","دامبل","d","أكتاف","دامبل تقيل في كل إيد. امشي بظهر مستقيم من غير ما تميل."],
    ["فيس بول","Face pull","كابل","m","أكتاف","اسحب الحبل ناحية وشك والكوع عالي، واعصر لوح كتفك."],
    ["رفرفة جانبية ماشين","Machine lateral raise","جهاز","m","أكتاف","ارفع الوسائد لجنبك لحد مستوى كتفك وانزل بهدوء."],
    ["كيرل بار EZ","EZ-bar curl","بار","b","باي","ماسك البار المتعرج من مكانه. ارفع بالباي ونزّل بهدوء."],
    ["كيرل بار بقبضة واسعة","Wide-grip barbell curl","بار","b","باي","قبضة أوسع من كتفك. ارفع البار بهدوء من غير ما تتحرك من نصك."],
    ["كيرل بار بقبضة ضيقة","Close-grip barbell curl","بار","b","باي","قبضة أضيق من كتفك. ارفع البار وخلي كوعك جنبك."],
    ["كيرل بار عكسي","Reverse barbell curl","بار","b","باي","قبضتك من فوق. ارفع البار بالظهر والساعد من غير ما تلف رسغك."],
    ["كيرل دمبل بالتبادل","Alternating dumbbell curl","دامبل","d","باي","ارفع دراع واحد في المرة ونزّله قبل التاني."],
    ["كيرل دمبل مائل","Incline dumbbell curl","دامبل","d","باي","قاعد على بنش مايل ودراعك مرتخي لورا. ارفع الدامبلز بالباي."],
    ["هامر كيرل","Hammer curl","دامبل","d","باي","الكفوف في اتجاه بعض طول الحركة. ارفع ونزّل بهدوء."],
    ["كيرل تركيز","Concentration curl","دامبل","d","باي","كوعك مسنود على رجلك. ارفع الدامبل بالباي من غير ما تتحرك."],
    ["كيرل بريتشر بالبار","Barbell preacher curl","بار","b","باي","دراعك مسنود على البريتشر. ارفع البار من غير ما ترفع كوعك."],
    ["كيرل بريتشر بالدمبل","Dumbbell preacher curl","دامبل","d","باي","دراعك على البريتشر. ارفع الدامبل بالباي ونزّله ببطء."],
    ["هامر كيرل كابل بالحبل","Cable rope hammer curl","كابل","m","باي","الكفوف في اتجاه بعض. ارفع الحبل بهدوء من غير ما تلف جسمك."],
    ["ريست كيرل بالبار","Barbell wrist curl","بار","b","باي","دراعك مسنود على رجلك. ارفع البار من الرسغ بس."],
    ["ريست كيرل عكسي بالبار","Reverse wrist curl","بار","b","باي","قبضتك من فوق. ارفع البار من الرسغ بهدوء."],
    ["ريست كيرل بالدمبل","Dumbbell wrist curl","دامبل","d","باي","الرسغ بس هو اللي بيتحرك. ارفع الدامبل ونزّله بهدوء."],
    ["فرنش بريس بالبار EZ","EZ-bar skull crusher","بار","b","تراي","نايم والبار فوق صدرك. نزّله ناحية جبهتك بكوع ثابت وارفعه بالتراي."],
    ["فرنش بريس بالبار خلف الرأس","Overhead barbell extension","بار","b","تراي","البار ورا راسك والكوع مرفوع. افرد دراعك لفوق وارجع بهدوء."],
    ["تراي أوفر هيد بدمبل","Overhead dumbbell extension","دامبل","d","تراي","ماسك دامبل واحد فوق راسك. نزّله ورا راسك بكوع ثابت وارفعه."],
    ["تراي أوفر هيد بدمبل بذراع واحدة","Single-arm overhead extension","دامبل","d","تراي","دامبل واحد ورا راسك. افرد دراعك لفوق بكوع ثابت."],
    ["جيه إم بريس","JM press","بار","b","تراي","البار نازل ناحية رقبتك والكوع مثني. ادفع بتراي من غير ما تفتح كوعك."],
    ["تيت بريس","Tate press","دامبل","d","تراي","الدامبلز فوق صدرك والكوع لبرا. ادفعهم لفوق من غير ما تلف رسغك."],
    ["تراي بوش داون بالبار","Bar triceps pushdown","كابل","m","تراي","كوعك جنبك وثابت. افرد دراعك لتحت وارجع بهدوء."],
    ["تراي بوش داون قبضة عكسية","Reverse-grip pushdown","كابل","m","تراي","قبضتك من فوق. افرد دراعك لتحت بكوع ثابت."],
    ["ديبس بالمساعدة (ماشين)","Assisted dip","جهاز","m","تراي","انزل لحد ما كوعك يبقى 90 درجة وادفع لفوق بالمساعدة."],
    ["لانجز بالبار","Barbell lunge","بار","b","أرجل","البار على كتفك. اخطو قدام وانزل لحد ما الركبة الخلفية تقرب من الأرض."],
    ["لانجز عكسي بالبار","Reverse barbell lunge","بار","b","أرجل","اخطو لورا وانزل لحد ما ركبتك الأمامية تبقى 90 درجة."],
    ["لانجز عكسي بالدمبل","Reverse dumbbell lunge","دامبل","d","أرجل","اخطو لورا بهدوء وارجع، وخلي صدرك مرفوع."],
    ["لانجز جانبي بالدمبل","Lateral lunge","دامبل","d","أرجل","اخطو على الجنب وانزل، وادفع بالرجل اللي اتحركت."],
    ["سكوات سومو بدمبل","Dumbbell sumo squat","دامبل","d","أرجل","رجلك واسعة والدامبل قدامك. انزل سكوات وادفع الأرض."],
    ["سكوات على بوكس","Box squat","بار","b","أرجل","انزل لحد ما تقعد على البوكس بهدوء وارجع واقف."],
    ["سكوات بوقفة (Paused)","Paused squat","بار","b","أرجل","وقّف تحت ثانيتين وانت مشرخ، وبعدين اطلع."],
    ["زيرتشر سكوات","Zercher squat","بار","b","أرجل","البار في ثنية كوعك. انزل سكوات بظهر مستقيم وصدر مرفوع."],
    ["هاك سكوات بالبار","Barbell hack squat","بار","b","أرجل","البار ورا رجلك. انزل بظهر مستقيم وادفع الأرض."],
    ["سكوات سميث","Smith machine squat","جهاز","m","أرجل","رجلك شوية لقدام. انزل سكوات وادفع الأرض."],
    ["لانجز سميث","Smith machine lunge","جهاز","m","أرجل","اخطو قدام وانزل، والبار على مسار ثابت."],
    ["روماني ديد ليفت سميث","Smith machine RDL","جهاز","m","أرجل","ادفع وسطك لورا بظهر مستقيم لحد ما تحس شد ورا الفخذ."],
    ["جلوت بريدج بالدمبل","Dumbbell glute bridge","دامبل","d","أرجل","نايم على ضهرك والدامبل على حوضك. ارفع وسطك واعصر الجلوت فوق."],
    ["هيب ثراست بالدمبل","Dumbbell hip thrust","دامبل","d","أرجل","ظهرك على البنش والدامبل على حوضك. ارفع وسطك واعصر الجلوت."],
    ["ديد ليفت بساق واحدة","Single-leg deadlift","دامبل","d","أرجل","واقف على رجل واحدة. نزّل الدامبل ومد الرجل التانية لورا."],
    ["سمانة واقف بالبار","Standing barbell calf raise","بار","b","أرجل","البار على كتفك. اطلع على صوابع رجلك واعصر السمانة فوق."],
    ["سمانة واقف بالدمبل","Standing dumbbell calf raise","دامبل","d","أرجل","دامبل في إيد واحدة. اطلع على صوابع رجلك بهدوء وانزل ببطء."],
    ["ليج إكستنشن","Leg extension","جهاز","m","أرجل","افرد رجلك لفوق واعصر المقدمة، وانزل بهدوء."],
    ["ليج كيرل جالس","Seated leg curl","جهاز","m","أرجل","اسحب كعبك لتحت واعصر ورا الفخذ، وانزل بهدوء."],
    ["هيب أبداكشن ماشين","Hip abduction machine","جهاز","m","أرجل","افتح رجلك للبرا واعصر الجلوت الجانبي، وارجع بهدوء."],
    ["هيب أدداكشن ماشين","Hip adduction machine","جهاز","m","أرجل","ضم رجلك للداخل بهدوء وارجع."],
    ["هيب أبداكشن كابل واقف","Standing cable hip abduction","كابل","m","أرجل","اربط الكابل في كاحلك وارفع رجلك للبرا بجسم ثابت."],
    ["رولاوت بالبار","Barbell rollout","بار","b","بطن","على ركبك والبار قدامك. مد جسمك لقدام من غير ما تقوّس وسطك."],
    ["لاندماين تويست بالبار","Landmine twist","بار","b","بطن","البار في اللاندماين. لف جسمك يمين وشمال بهدوء من غير ما تلف وسطك بعنف."],
    ["ثني جانبي بالدمبل","Dumbbell side bend","دامبل","d","بطن","دامبل في إيد واحدة. ميل على الجنب وارجع، من غير ما تلف جسمك."],
    ["رفع الرجل بدمبل بين القدمين","Dumbbell leg raise","دامبل","d","بطن","الدامبل بين رجلك. ارفع رجلك لفوق بهدوء من غير ما تتأرجح."],
    ["وودتشوب كابل من فوق لتحت","High-to-low woodchop","كابل","m","بطن","لف جسمك من فوق لتحت بدراع مفرود من غير ما تلوي وسطك."],
    ["وودتشوب كابل من تحت لفوق","Low-to-high woodchop","كابل","m","بطن","اسحب من تحت لفوق بدراع مفرود ولف جسمك بهدوء."],
  ];

  /* نفس التمرين موجود بكارت تاني — مش بنكرّره */
  var SKIP = [
    "بنش بريس مسطح",
    "بنش بريس مائل",
    "ضغط دمبل مسطح",
    "ضغط دمبل مائل",
    "فلاي دمبل مائل",
    "ديد ليفت",
    "تجديف دمبل بالذراعين",
    "تجديف دمبل بإسناد الصدر على بنش مائل",
    "ضغط كتف بالبار واقف",
    "ضغط كتف دمبل جالس",
    "رفرفة خلفية مائلة",
    "كيرل بار مستقيم",
    "كيرل دمبل واقف",
    "فرنش بريس نايم بالدمبل",
    "سكوات خلفي",
    "سكوات أمامي",
    "ستيب أب بالدمبل",
    "روماني ديد ليفت بالدمبل",
    "سمانة جالس بالدمبل",
    "كرانش بالدمبل على الصدر",
    "لات بول داون قبضة واسعة",
    "سيتد كيبل رو قبضة ضيقة",
    "ضغط كابل للصدر واقف",
    "تراي بوش داون بالحبل",
    "تراي أوفر هيد بالحبل",
    "كيرل كابل بالبار",
    "شولدر برس ماشين",
    "لات بول داون ماشين قبضة واسعة",
    "سيتد رو ماشين",
    "سمانة واقف ماشين",
    "سمانة جالس ماشين",
    "أب كرانش ماشين",
    "كيبل فلاي متوسط",
    "رفرفة جانبية كابل بذراع واحدة",
    "لانجز ماشي بالدمبل",
    "ستيف ليج ديد ليفت",
    "سحب الكابل للذقن",
  ];

  var MEALADD = [
    ["more_oats_milk_banana","شوفان بالحليب والموز","Oats with milk and banana","🥣","b","C",[["oats", 50], ["milk", 200], ["banana", 100]]],
    ["more_pancake_oats","بان كيك شوفان بالموز","Oat and banana protein pancakes","🥞","b","P",[["oats", 40], ["eggwhite", 100], ["banana", 80], ["yogurt", 50]]],
    ["more_whey_banana_shake","سموذي بروتين بالموز","Banana protein shake","🥤","s","P",[["whey", 30], ["milk", 200], ["banana", 100]]],
    ["more_yogurt_honey_almond","زبادي يوناني بالعسل واللوز","Greek yogurt with honey and almonds","🍯","s","P",[["yogurt", 170], ["honey", 15], ["almond", 15]]],
    ["more_qareesh_honey_dates","جبنة قريش بالعسل والتمر","Cottage cheese with honey and dates","🧀","s","P",[["qareesh", 150], ["honey", 10], ["dates", 30]]],
    ["more_omelet_veg","أومليت بياض بيض بالخضار","Egg-white omelette with vegetables","🍳","b","P",[["eggwhite", 150], ["pepper", 40], ["onion", 30], ["oil", 5]]],
    ["more_shakshuka_feta","شكشوكة بالجبنة الفيتا","Shakshuka with feta","🍅","b","P",[["shakshuka", 200], ["egg", 100], ["feta", 30]]],
    ["more_tuna_yogurt_salad","سلطة تونة بالزبادي","Tuna salad with yogurt","🥗","l","P",[["tuna", 100], ["yogurt", 60], ["cucumber", 60], ["tomato", 60]]],
    ["more_chicken_yogurt_salad","سلطة دجاج بالزبادي","Chicken salad with yogurt","🥗","l","P",[["chicken", 120], ["yogurt", 50], ["lettuce", 60], ["tomato", 60], ["cucumber", 40]]],
    ["more_tuna_sandwich","ساندوتش تونة بالعيش البلدي","Tuna sandwich on baladi bread","🥪","b","P",[["tuna", 80], ["bread", 120], ["cucumber", 40], ["tomato", 40]]],
    ["more_pasta_chicken_broccoli","مكرونة بالدجاج والبروكلي","Pasta with chicken and broccoli","🍝","l","P",[["pasta", 200], ["chicken", 120], ["broccoli", 80], ["oil", 5]]],
    ["more_rice_shrimp_garlic","رز بالجمبري والثوم","Rice with garlic shrimp","🍤","l","P",[["rice", 200], ["shrimp", 120], ["garlic", 10], ["oil", 5]]],
    ["more_liver_lemon","كبدة فراخ بالليمون","Chicken liver with lemon","🍋","l","P",[["chickenliver", 150], ["lemon", 20], ["oil", 5]]],
    ["more_sweetpotato_yogurt","بطاطا مشوية بالزبادي اليوناني","Baked sweet potato with Greek yogurt","🍠","s","C",[["sweetpotato", 200], ["yogurt", 60]]],
    ["more_lentils_rice","عدس بالأرز","Lentils with rice","🍚","l","C",[["adas", 150], ["rice", 100]]],
    ["more_whey_milk","شيك بروتين باللبن","Whey protein shake with milk","🥛","s","P",[["whey", 30], ["milk", 250]]],
    ["more_toast_qareesh_tomato","توست أسمر بالقريش والطماطم","Brown toast with cottage cheese and tomato","🍞","b","P",[["toastbrown", 60], ["qareesh", 100], ["tomato", 50]]],
    ["more_egg_sweetpotato","بيض مسلوق بالبطاطا المشوية","Boiled eggs with baked sweet potato","🥚","b","P",[["egg", 100], ["sweetpotato", 150]]],
    ["more_yogurt_berries_almond","زبادي بالتوت واللوز","Yogurt with berries and almonds","🫐","s","P",[["yogurt", 170], ["berries", 60], ["almond", 10]]],
    ["more_chicken_rice_broccoli","دجاج بالأرز البسمتي والبروكلي","Chicken with basmati rice and broccoli","🍗","l","P",[["chicken", 150], ["basmati", 150], ["broccoli", 80]]],
    ["more_kofta_potato_oven","كفتة بالبطاطس في الفرن","Oven kofta with potatoes","🍖","d","P",[["kofta", 150], ["potato", 150], ["oil", 5]]],
    ["more_sardine_bread","سردين بالعيش البلدي والطماطم","Sardines with baladi bread and tomato","🐟","b","P",[["sardine", 100], ["bread", 120], ["tomato", 50]]],
    ["more_egg_basterma","بيض بالبسطرمة","Eggs with basterma","🍳","b","P",[["egg", 100], ["basterma", 30], ["oil", 5]]],
    ["more_mish_tomato","جبنة مش بالطماطم والخيار","Mish cheese with tomato and cucumber","🧀","s","P",[["mish", 60], ["tomato", 80], ["cucumber", 60]]],
  ];

  var ALIAS = {
    "بنش بريس مسطح": "بنش بريس بالبار",
    "بنش بريس مائل": "بنش بريس مائل بالبار",
    "ضغط دمبل مسطح": "بنش بريس بالدامبل",
    "ضغط دمبل مائل": "ضغط دامبل مائل",
    "فلاي دمبل مائل": "تفتيح دمبل مائل",
    "ديد ليفت": "ديد ليفت بالبار",
    "تجديف دمبل بالذراعين": "تجديف دمبل مزدوج",
    "تجديف دمبل بإسناد الصدر على بنش مائل": "تجديف دمبل مستند على البنش",
    "ضغط كتف بالبار واقف": "ضغط كتف بالبار",
    "ضغط كتف دمبل جالس": "ضغط كتف جالس بالدامبل",
    "رفرفة خلفية مائلة": "رفرفة خلفية بالدمبل",
    "كيرل بار مستقيم": "كيرل بار",
    "كيرل دمبل واقف": "دامبل كيرل",
    "فرنش بريس نايم بالدمبل": "فرنش بريس نايم بالدامبل",
    "سكوات خلفي": "سكوات بالبار",
    "سكوات أمامي": "سكوات أمامي بالبار",
    "ستيب أب بالدمبل": "ستيب أب بالدمبل",
    "روماني ديد ليفت بالدمبل": "روماني ديد بالدمبل",
    "سمانة جالس بالدمبل": "سمانة جالس",
    "كرانش بالدمبل على الصدر": "كرانش بدمبل",
    "لات بول داون قبضة واسعة": "سحب علوي واسع",
    "سيتد كيبل رو قبضة ضيقة": "تجديف كابل جالس",
    "ضغط كابل للصدر واقف": "ضغط صدر واقف على الكابل",
    "تراي بوش داون بالحبل": "تراي بالكابل حبل",
    "تراي أوفر هيد بالحبل": "تراي أوفر هيد بالحبل",
    "كيرل كابل بالبار": "كيرل كابل",
    "شولدر برس ماشين": "ضغط كتف على الجهاز",
    "لات بول داون ماشين قبضة واسعة": "سحب علوي واسع",
    "سيتد رو ماشين": "تجديف على الجهاز",
    "سمانة واقف ماشين": "سمانة واقف على الجهاز",
    "سمانة جالس ماشين": "سمانة جالس",
    "أب كرانش ماشين": "كرانش على الجهاز",
    "كيبل فلاي متوسط": "تفتيح كابل مستوي",
    "رفرفة جانبية كابل بذراع واحدة": "رفرفة جانبية بذراع واحدة",
    "لانجز ماشي بالدمبل": "لانجز مشي بالدمبل",
    "ستيف ليج ديد ليفت": "روماني ديد ليفت",
    "سحب الكابل للذقن": "رفع مستقيم بالكابل",
  };

  function enNames() {
    try { return window.PUMP_EN_NAMES || (window.PUMP_EN_NAMES = []); } catch (e) { return null; }
  }
  function pushEN(ar, en) {
    var a = enNames(); if (a && en) a.push(ar + '|' + en);
  }

  /* ---------- 1) التمارين ---------- */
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
      if (window.__EXG) window.__EXG.push(a[4]);
      have[name] = 1; n++;
      pushEN(name, a[1]);
    }
    return n;
  }

  /* ---------- 2) الأطباق ---------- */
  function num(v) { v = +v; return isFinite(v) ? v : 0; }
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
      var per = {
        n: ar, en: m[2],
        c: Math.round(tot.c / g * 1000) / 10,
        p: Math.round(tot.p / g * 1000) / 10,
        cb: Math.round(tot.cb / g * 1000) / 10,
        f: Math.round(tot.f / g * 1000) / 10
      };
      F[key] = per;
      have[normName(ar)] = 1;
      var slot = m[4], pool = m[5];
      try { if (S[slot] && Array.isArray(S[slot][pool]) && S[slot][pool].indexOf(key) < 0) S[slot][pool].push(key); } catch (e) {}
      R.push({
        id: 'm113_' + (i + 1), cat: slot, n: ar, en: m[2], i: m[3], parts: parts,
        c: Math.round(tot.c), p: Math.round(tot.p * 10) / 10,
        cb: Math.round(tot.cb * 10) / 10, f: Math.round(tot.f * 10) / 10, g: g
      });
      n++;
      pushEN(ar, m[2]);
    }
    return n;
  }
  function normName(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }

  function skippedNames() {
    var out = [], EX = window.EX || [];
    var have = {};
    for (var i = 0; i < EX.length; i++) if (EX[i] && EX[i][0]) have[String(EX[i][0]).trim()] = 1;
    for (var j = 0; j < EXADD.length; j++) if (!have[EXADD[j][0]]) out.push(EXADD[j][0]);
    return out;
  }

  /* ---------- 3) فلتر العضلات ---------- */
  /* فلتر v39 بيقرا من قايمة جوّاه اتظبطت على 195 تمرين، وأي تمرين اتضاف بعدهم
     (40 من v108 + اللي هنا) مكنش له مجموعة، فكان بيتخفي غلط لما تختار عضلة.
     هنا بنحسب المجموعة من عضلة كل تمرين نفسه (window.EXM) — نفس الترتيب اللي
     الكروت بترسم بيه — فكل كارت بيتحسب صح مهما زاد العدد. */
  var GMAP = { chest: 'صدر', back: 'ضهر', shoulder: 'أكتاف', traps: 'أكتاف', biceps: 'باي',
    triceps: 'تراي', abs: 'بطن', quads: 'أرجل', ham: 'أرجل', glutes: 'أرجل',
    calves: 'أرجل', adductors: 'أرجل', forearm: 'باي' };
  function groupOf(i) {
    var EX = window.EX || [], EXM = window.EXM || [];
    var name = String((EX[i] && EX[i][0]) || '');
    var mus = String(EXM[i] || '').toLowerCase();
    var first = mus.split('+')[0];
    /* الجود مورنينج عضلة أساسية فيه ورا الفخذ، مكانه الطبيعي مع الأرجل */
    if (first === 'back' && mus.indexOf('ham') >= 0 && name.indexOf('مورنينج') >= 0) return 'أرجل';
    return GMAP[first] || 'الكل';
  }
  function applyGroups(g) {
    var grid = document.getElementById('exg');
    if (!grid) return 0;
    var shown = 0;
    for (var i = 0; i < grid.children.length; i++) {
      var ok = (g === 'الكل' || groupOf(i) === g);
      grid.children[i].style.display = ok ? '' : 'none';
      if (ok) shown++;
    }
    return shown;
  }
  function hookChips() {
    var bar = document.querySelector('.v39chips');
    if (!bar) return;
    var btns = bar.querySelectorAll('button');
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      if (b.getAttribute('data-p113')) continue;
      b.setAttribute('data-p113', '1');
      b.onclick = function () {
        var g = this.getAttribute('data-g') || 'الكل';
        var all = bar.querySelectorAll('button');
        for (var j = 0; j < all.length; j++) all[j].className = (all[j].getAttribute('data-g') === g) ? 'on' : '';
        applyGroups(g);
      };
    }
  }
  function activeGroup() {
    var on = document.querySelector('.v39chips button.on');
    return (on && on.getAttribute('data-g')) || 'الكل';
  }

  /* التمارين اللي اتسابت برّه لأنها نفس تمرين موجود: بناخد شرح التمرين الأصلي
     ونحطه على الكارت بتاعها في الشبكة الكبيرة (ul.lib) عشان مفيش كارت من غير شرح. */
  function injectAliasCues() {
    var EX = window.EX || [], cue = {}, i;
    for (i = 0; i < EX.length; i++) if (EX[i] && EX[i][0] && EX[i][5] && !cue[EX[i][0]]) cue[EX[i][0]] = EX[i][5];
    var items = document.querySelectorAll('li.lzl');
    for (i = 0; i < items.length; i++) {
      var li = items[i];
      if (li.querySelector('.pmv')) continue;
      var svg = li.querySelector('svg.lz');
      if (!svg) continue;
      var nm = (svg.getAttribute('aria-label') || '').trim();
      var src = ALIAS[nm];
      var text = src ? cue[src] : '';
      if (!text) continue;
      var box = document.createElement('div');
      box.className = 'pmv';
      var p = document.createElement('p');
      p.className = 'pmv-cue';
      p.textContent = text;
      box.appendChild(p);
      li.appendChild(box);
    }
  }

  function watchLib() {
    var lib = document.querySelector('ul.lib');
    if (!lib || lib.getAttribute('data-p113w')) return;
    lib.setAttribute('data-p113w', '1');
    try {
      var t = null;
      var mo = new MutationObserver(function () {
        if (t) clearTimeout(t);
        t = setTimeout(function () { try { injectAliasCues(); } catch (e) {} }, 80);
      });
      mo.observe(lib, { childList: true, subtree: true });
    } catch (e) {}
  }

  function init() {
    var ex = 0, ml = 0, err = '';
    try { ex = addExercises(); } catch (e) { err += 'ex:' + e.message + ' '; }
    try { ml = addMeals(); } catch (e) { err += 'meal:' + e.message + ' '; }
    window.__pumpMore113Stats = { exercises: ex, meals: ml, err: err, skipped: skippedNames() };
    /* المكتبة بترسم من window.EX — نعيد الرسم عشان الكروت الجديدة تظهر.
       الرسم نفسه تقيل (157 كارت برسم SVG)، فبيتأجّل للوقت الفاضي أو لأول ما التاب يتفتح،
       عشان ميأخّرش DOMContentLoaded (كان بيوصله لـ5.9 ثانية). */
    function later(fn) {
      try { if (window.requestIdleCallback) { requestIdleCallback(fn, { timeout: 2500 }); return; } } catch (e) {}
      setTimeout(fn, 400);
    }
    function drawLib() {
      try { if (ex && typeof window.exDraw2 === 'function') window.exDraw2(); } catch (e) {}
      try { hookChips(); applyGroups(activeGroup()); } catch (e) {}
      try { injectAliasCues(); } catch (e) {}
    }
    /* v139: المكتبة بقت بتترسم أول ما تتفتح. هنا بنسجّل دالة الرسم بس،
       ولو كانت اتفتحت قبل ما الملف ده يوصل بنندهها فورًا. */
    window.__pumpV113DrawLib = drawLib;
    if (window.__pumpLibDrawn) later(drawLib);
    setTimeout(function () { try { hookChips(); applyGroups(activeGroup()); injectAliasCues(); } catch (e) {} }, 1500);
    setTimeout(function () { try { hookChips(); applyGroups(activeGroup()); injectAliasCues(); watchLib(); } catch (e) {} }, 3500);
    setTimeout(function () { try { hookChips(); applyGroups(activeGroup()); injectAliasCues(); } catch (e) {} }, 5500);
    setTimeout(function () { try { injectAliasCues(); } catch (e) {} }, 8500);
    try { watchLib(); } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
