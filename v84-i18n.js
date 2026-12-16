/* v84-i18n.js — English mode, done with a real dictionary instead of word-by-word text replacement.
   The bundle's translator matched short keys like "تمر" and "من" inside longer Arabic words
   ("تمرين" became "Datesين"). This file replaces that translator with one that only matches whole
   Arabic words, adds the entries the dictionary was missing, and re-applies on every render. */
(function () {
  var AR = /[\u0600-\u06FF]/;

  /* extra entries: [arabic, english] — gaps the app's own dictionary did not cover */
  var EXTRA = [
    ['خطة أكل وتمرين', 'Food and training plan'],
    ['خطة تمرين وأكل مبنية على بياناتك، وبتتحدّث معاك كل أسبوع', 'A training and food plan built on your data, updated with you every week'],
    ['تمرين · أكل · خطة', 'Training · Food · Plan'],
    ['ادخل بمب', 'Enter Pump'],
    ['خطتي', 'My plan'],
    ['الأكل', 'Food'],
    ['سجلي', 'My log'],
    ['تمريني', 'My training'],
    ['المزيد', 'More'],
    ['النهارده', 'Today'],
    ['الهدف', 'Goal'],
    ['سعرات', 'Calories'],
    ['بروتين (جم)', 'Protein (g)'],
    ['مياه (كوب)', 'Water (cups)'],
    ['كوب مياه', 'Cup of water'],
    ['برامج التمرين', 'Training programs'],
    ['اختار عضلتك', 'Choose your muscle'],
    ['صدر', 'Chest'],
    ['ضهر', 'Back'],
    ['رجل', 'Legs'],
    ['كتف', 'Shoulders'],
    ['دراع', 'Arms'],
    ['بطن وكارديو', 'Abs and cardio'],
    ['تمارين وأشكال', 'Exercises and demos'],
    ['النوع', 'Sex'],
    ['ذكر', 'Male'],
    ['أنثى', 'Female'],
    ['السن', 'Age'],
    ['الوزن (كجم)', 'Weight (kg)'],
    ['الطول (سم)', 'Height (cm)'],
    ['جهّز خطتي وابدأ التحدي', 'Build my plan and start'],
    ['سجل تماريني', 'My training log'],
    ['سجّل أوزانك وعداتك كل يوم وشوف تقدمك.', 'Log your weights and reps every day and watch your progress.'],
    ['أيام متتالية', 'Day streak'],
    ['تمرينة الأسبوع ده', 'Workouts this week'],
    ['كجم مرفوعة الأسبوع ده', 'Kg lifted this week'],
    ['سجّل تمرين', 'Log a workout'],
    ['التمرين', 'Exercise'],
    ['ابدأ بتسجيل أول تمرين فوق — بياناتك بتتحفظ على جهازك بس.', 'Start by logging your first workout above — your data stays on your device only.'],
    ['عن التطبيق', 'About'],
    ['سياسة الخصوصية', 'Privacy policy'],
    ['تقريري الأسبوعي', 'My weekly report'],
    ['متوسط الوزن (كجم)', 'Average weight (kg)'],
    ['متوسط السعرات', 'Average calories'],
    ['تمرينات', 'Workouts'],
    ['مفيش وزن مسجل الأسبوع ده.', 'No weight logged this week.'],
    ['خطة أكل لأسبوع كامل', 'A full week meal plan'],
    ['بتتعمل حسب سعراتك وبروتينك، وفيها قايمة مشتريات.', 'Built around your calories and protein, with a shopping list.'],
    ['اعمل خطة أسبوع جديدة', 'Make a new weekly plan'],
    ['وصفات وطرق تحضير', 'Recipes and how to cook'],
    ['الأرقام تقريبية للحصة، والأوزان للأكل المطبوخ.', 'Numbers are per serving; weights are for cooked food.'],
    ['جرب برو 3 أيام مجانًا. سجّل حسابك وابدأ.', 'Try Pro free for 3 days. Create your account and start.'],
    ['جرّب برو 3 أيام مجانًا. سجّل حسابك وابدأ.', 'Try Pro free for 3 days. Create your account and start.'],
    ['ابدأ التجربة', 'Start the trial'],
    ['افتح كل أدوات التمرين والأكل', 'Unlock every training and food tool'],
    ['خطة أكل لأسبوع كامل مع قايمة مشتريات', 'A full week meal plan with a shopping list'],
    ['برنامج تمرين مفصّل ومتابعة الأوزان', 'A detailed training program and weight tracking'],
    ['مساعد التمرين ومتابعة وزنك وتطورك', 'Your training assistant, your weight and your progress'],
    ['تقارير أسبوعية ووصفات وماسح الباركود', 'Weekly reports, recipes and a barcode scanner'],
    ['شهر', 'Month'],
    ['سنة', 'Year'],
    ['جنيه / شهر', 'EGP / month'],
    ['جنيه / سنة', 'EGP / year'],
    ['مختارة', 'Selected'],
    ['اشترك', 'Subscribe'],
    ['خصم', 'Off'],
    ['سجّل برقم موبايلك أو إيميلك', 'Sign up with your mobile or email'],
    ['كلمة السر 8 حروف على الأقل.', 'Password, 8 characters or more.'],
    ['دخول', 'Sign in'],
    ['حساب جديد', 'New account'],
    ['نسيت كلمة السر؟', 'Forgot password?'],
    ['حوّل المبلغ بفودافون كاش أو إنستاباي', 'Send the amount by Vodafone Cash or InstaPay'],
    ['المبلغ', 'Amount'],
    ['الرقم', 'Number'],
    ['نسخ', 'Copy'],
    ['اكتب كود المرجع في ملاحظة التحويل', 'Put the reference code in the transfer note'],
    ['الكود', 'Code'],
    ['ارفع صورة التحويل', 'Upload the transfer screenshot'],
    ['اختار الصورة', 'Choose the image'],
    ['ابعت للمراجعة', 'Send for review'],
    ['نراجع التحويل ونفعّل الاشتراك خلال 24 ساعة', 'We review the transfer and activate your subscription within 24 hours'],
    ['كود الدولة', 'Country code'],
    ['رقم الموبايل أو الإيميل', 'Mobile number or email'],
    ['كلمة السر (8 حروف على الأقل)', 'Password (8 characters or more)'],
    ['اختر عضلتك', 'Choose your muscle'],
    ['الاشتراك وتفعيل الكود', 'Subscription and code activation'],
    ['مساعد التمرين', 'My training assistant'],
    ['دكتور', 'Doctor'],
    ['تقدمي', 'My progress'],
    ['جيمي', 'Gym'],
    ['رمضان', 'Ramadan'],
    ['مشترياتي', 'My shopping'],
    ['التحدي', 'Challenge'],
    ['تقرير الأسبوع لاء', 'Weekly report'],
    ['صمم برنامجك', 'Build your program'],
    ['ثبّت التطبيق على موبايلك', 'Install the app on your phone'],
    ['مساعد التمرين ومتابعة وزنك وتطورك', 'Your training assistant, your weight and your progress'],
    ['تمرين', 'Training'],
    ['أكل', 'Food'],
    ['خطة', 'Plan'],
    ['الاثنين', 'Monday'], ['الثلاثاء', 'Tuesday'], ['الأربعاء', 'Wednesday'],
    ['الخميس', 'Thursday'], ['الجمعة', 'Friday'], ['السبت', 'Saturday'], ['الأحد', 'Sunday'],
    ['يناير', 'January'], ['فبراير', 'February'], ['مارس', 'March'], ['أبريل', 'April'],
    ['مايو', 'May'], ['يونيو', 'June'], ['يوليو', 'July'], ['أغسطس', 'August'],
    ['سبتمبر', 'September'], ['أكتوبر', 'October'], ['نوفمبر', 'November'], ['ديسمبر', 'December'],
    ['كجم', 'kg'], ['سعر', 'kcal'], ['جم', 'g'], ['كوب', 'cup'], ['جنيه', 'EGP'],
    ['مجموعات', 'sets'], ['مجموعة', 'set'], ['تكرار', 'reps'], ['تكرارات', 'reps'],
    ['راحة', 'rest'], ['مستوى', 'level'], ['أخطاء شائعة', 'Common mistakes'], ['بديل', 'Alternative'],
    ['مبتدئ', 'Beginner'], ['متوسط', 'Intermediate'], ['متقدم', 'Advanced'], ['ث', 's'],
    ['بيشغّل', 'Works'], ['الشرح المكتوب', 'Written cue'], ['خطوات', 'steps'], ['خطوة', 'step'],
    ['أسبوع', 'week'], ['أيام', 'days'], ['يوم', 'day'], ['الشهر', 'month'], ['سنة', 'year'],
  ];

  function install() {
    if (typeof window.trText !== 'function' || !window.TRD) return false;
    var TRD = window.TRD;
    for (var i = 0; i < EXTRA.length; i++) {
      var k = EXTRA[i][0], v = EXTRA[i][1], found = false;
      for (var j = 0; j < TRD.length; j++) if (TRD[j] && TRD[j][0] === k) { found = true; break; }
      if (!found) TRD.push([k, v]);
    }
    var re = null, map = {}, stamp = -1;
    function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
    function build() {
      if (re && stamp === TRD.length) return;
      map = {};
      var keys = [];
      for (var i = 0; i < TRD.length; i++) {
        var p = TRD[i];
        if (!p || !p[0] || !p[1]) continue;
        if (!AR.test(p[0])) continue;
        map[p[0]] = p[1];
        keys.push(p[0]);
      }
      keys.sort(function (a, b) { return b.length - a.length; });
      /* whole Arabic words only: no match may start or end in the middle of an Arabic word */
      re = new RegExp('(^|[^\\u0600-\\u06FF])(' + keys.map(esc).join('|') + ')(?![\\u0600-\\u06FF])', 'g');
      stamp = TRD.length;
    }
    window.trText = function (s) {
      if (!s || !AR.test(s)) return s;
      build();
      return s.replace(re, function (m, pre, hit) { return pre + (map[hit] || hit); });
    };
    return true;
  }

  var tries = 0;
  (function waitForBundle() {
    if (install()) return;
    if (++tries > 200) return;
    setTimeout(waitForBundle, 20);
  })();

  function en() { try { return localStorage.getItem('gymawi_lang') === 'en'; } catch (e) { return false; } }

  function fixAttrs(el) {
    ['placeholder', 'aria-label', 'title', 'alt'].forEach(function (a) {
      var v = el.getAttribute && el.getAttribute(a);
      if (v && AR.test(v) && window.trText) {
        var t = window.trText(v);
        if (t !== v) el.setAttribute(a, t);
      }
    });
  }

  function pass(root) {
    if (!en() || typeof window.trText !== 'function') return;
    var walker = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = walker.nextNode())) {
      var v = n.nodeValue;
      if (v && AR.test(v)) {
        var t = window.trText(v);
        if (t !== v) n.nodeValue = t;
      }
    }
    var els = (root || document.body).querySelectorAll('*');
    for (var i = 0; i < els.length; i++) fixAttrs(els[i]);
    langButton();
  }

  /* the language button always offers the other language, header and intro alike */
  function langButton() {
    var want = en() ? 'ع' : 'EN';
    var lg = document.getElementById('in_lg');
    if (lg && en() && (lg.textContent || '').trim() !== 'ع') lg.textContent = 'ع';
    var btns = document.querySelectorAll('.tg, [data-lang], .langbtn');
    for (var i = 0; i < btns.length; i++) {
      var t = (btns[i].textContent || '').trim();
      if (t === 'EN' || t === 'ع' || t === 'AR' || t === 'عربي' || t === 'English') {
        if (btns[i].textContent !== want) btns[i].textContent = want;
      }
    }
  }

  var pending = null;
  function queue() {
    if (!en()) return;
    if (pending) return;
    pending = setTimeout(function () { pending = null; pass(document.body); }, 60);
  }

  function start() {
    pass(document.body);
    setTimeout(function () { pass(document.body); }, 400);
    setTimeout(function () { pass(document.body); }, 1500);
    try { new MutationObserver(queue).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();
