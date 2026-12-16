/* v54-doctor.js — دكتور غذائي (chat, PRO only)
   الشاشة كانت فاضية: الهيدر موجود و #ndbox فاضي. الملف ده بيبني شات جوه #ndbox،
   بيبعت السؤال + ملخص بياناتك لـ Supabase Edge Function اسمها doctor، وهي اللي
   بتتكلم مع Gemini. المفتاح سيرفر-سايد بس، مش في التطبيق.
   - مفيش اسم ولا ايميل ولا تليفون بيتبعت: أرقام الخطة والسؤال بس.
   - تاريخ الشات بيتخزن على الجهاز (gymawi_ndchat)، مفيش رسالة بتتحفظ عندنا.
   - علامات الخطر (ألم صدر، ضيق نفس، حمل، كلى...) بترجع رد ثابت بيحوّل لدكتور
     قبل ما السؤال يوصل للموديل، والسيرفر بيعمل نفس الفحص تاني. */
(function () {
  'use strict';

  var HKEY = 'gymawi_ndchat';
  var MAXQ = 300;
  var built = false, busy = false, left = null;

  /* ---------- storage ---------- */
  function loadH() {
    try { var a = JSON.parse(localStorage.getItem(HKEY) || '[]'); return Array.isArray(a) ? a.slice(-24) : []; }
    catch (e) { return []; }
  }
  function saveH(h) { try { localStorage.setItem(HKEY, JSON.stringify(h.slice(-24))); } catch (e) {} }

  /* ---------- red flags: never answered by the model ---------- */
  var RED = [
    'ألم في الصدر', 'الم في الصدر', 'وجع في الصدر',
    'ضيق نفس', 'ضيق في النفس', 'مش قادر أتنفس',
    'إغماء', 'اغماء', 'فقدت الوعي',
    'تشنجات', 'دم في البراز', 'دم في البول',
    'قيء مستمر', 'ترجيع مستمر', 'جفاف شديد',
    'غيبوبة', 'حامل', 'حمل',
    'مشكلة في الكلى', 'وجع في الكلى', 'الكلى بتوجعني',
    'قلب', 'جلطة', 'سرطان',
    'كيميائي', 'غسيل كلوي', 'عملية جراحية',
    'جراحة', 'فقدان وزن غير مبرر', 'نحافة شديدة',
    'أنوريكسيا', 'بوليميا', 'دوخة',
    'دوخه', 'بدوخ', 'دايخ',
    'دوار', 'دايرة الدنيا', 'هأغمى',
    'هغمى', 'هغيب عن الوعي', 'عيني غمّت',
    'كتمة', 'نفسي بيتقطع', 'مش قادر أخد نفسي',
    'نفسي واقف', 'ضغط على صدري', 'صدري',
    'في الصدر', 'خفقان', 'نبضي',
    'دقات القلب', 'بترجع دم', 'بترجّع دم',
    'ترجيع دم', 'دم مع البراز', 'دم في القيء',
    'مرضعة', 'رضاعة', 'بترضع',
    'عملت عملية', 'بعد عملية', 'عملية من كام يوم',
    'عملية قيصرية', 'باخس بسرعة', 'وزني بينزل بسرعة',
    'وزني بينزل غصب عني', 'بخس من غير سبب', 'باخس من غير',
    'نزلت وزن كتير من غير', 'بترجع بعد الأكل', 'برمي الأكل',
    'بترجّع الأكل', 'قرف من الأكل', 'مش قادر آكل',
    'بترجع بعد الأكل عمدا', 'بترجع بعد الأكل عمدًا', 'بترجّع بعد الأكل',
    'بترجّع الأكل بعد', 'بترجّع بعد الأكل عمدًا', 'كيماوي',
    'علاج إشعاعي', 'انتفاخ في الساق', 'انتفاخ في الوجه',
    'انتفاخ في القدم', 'تورم', 'ورم',
    'حرارة عالية', 'سخونية', 'حمى',
    'وجع مستمر', 'ألم مستمر', 'مش بيروح',
    'كسر في', 'كسور', 'اتكسرت',
    'تمزق', 'اتمزق', 'خلع',
    'وشي مايل', 'فمي مايل', 'لساني تقل',
    'كلامي بيلخبط', 'مش قادر أتكلم', 'نص جسمي',
    'إيدي مش حاسة', 'دراعي مش حاسس', 'تنميل في',
    'خدر في', 'شلل', 'ضيق في التنفس',
    'ضيق بالتنفس', 'ألم بالصدر', 'الم بالصدر',
    'وجع بالصدر', 'مش قادر أخد نفس', 'نهجان',
    'ضربات قلبي سريعة', 'نزيف', 'بينزف',
    'صداع شديد', 'صداع مفاجئ', 'زغللة',
    'إسهال شديد', 'غثيان مستمر', 'ألم في بطني شديد',
    'وجع في بطني شديد', 'بفكر في الانتحار', 'انتحار',
    'عايز أنهي حياتي', 'مش عايز أعيش', 'هأذي نفسي',
    'أأذي نفسي', 'هبوط السكر', 'غيبوبة سكر',
  ];

  var RED_SOFT = [
    'أنسولين', 'انسولين', 'كبد',
    'فشل كلوي', 'ستيرويد', 'منشطات',
    'هرمون نمو', 'حبوب تخسيس', 'سكري',
    'مرض السكر', 'سكر الدم', 'سكر الحمل',
    'مريض سكر', 'السكر عندي', 'سكر مرتفع',
    'ضغط الدم', 'الضغط عندي', 'ضغطي',
    'الضغط واطي', 'الضغط عالي', 'الضغط مرتفع',
    'الضغط منخفض', 'ضغط عالي', 'ضغط واطي',
    'حصوة', 'حصوة في الكلى', 'نوبات شراهة',
    'شراهة عمدا', 'أنيميا', 'انيميا',
    'فقر دم', 'الغدة', 'الغدة الدرقية',
    'إصابة في', 'عندي إصابة', 'إصابتي',
    'حصلي إصابة', 'جالي إصابة', 'إصابة قوية',
    'التواء', 'اتلوت', 'شرخ',
    'عندي سكر', 'عندي ضغط', 'انزلاق غضروفي',
    'الديسك', 'ديسك', 'فتق',
    'التهاب وتر',
  ];

  // whole-word match so "كبدة" (liver dish), "تحمل", "حمل الأثقال" or "قلبت" are not red flags
  /* Arabic LETTERS only. The old class \\u0600-\\u06FF also contains the Arabic comma
     (U+060C), semicolon (U+061B) and question mark (U+061F), so the trailing lookahead
     read a sentence-ending mark as a letter and the flag never fired. */
  var AR = '\\u0621-\\u063A\\u0641-\\u064A\\u0671-\\u06D3';
  var SAFE = /حمل\s*(ال)?[أا]ثقال|حامل\s*(ال)?[أا]ثقال|حمل\s*ثقيل|أحمال|احمال|حمل\s*(الدمبل|البار|الحديد)|كبد\s*(ال)?(فراخ|دجاج|بقر|غنم|جاموس|مشوي|مسلوق|بالفرن)|كبدة|كبده|كلاوي|كلى\s*(مشوي|مشوية|بالفرن|محشي)|فيها\s*كلى|صدر\s*(فراخ|دجاج)|صدور|تمرين\s*الصدر|تمرين\s*صدر(ي)?|يوم\s*صدر(ي)?|أتمرن\s*صدر|صدر(ي)?\s*و\s*باي|باي\s*و\s*صدر|تمرين\s*(لل|ال)?قلب|كارديو|(ال)?حمل\s*(في|على|التدريب|الزايد|عالي|واطي)|زودت\s*(ال)?حمل|أزود\s*(ال)?حمل|دقات\s*(ال)?قلب|معدل\s*(ال)?قلب|(ال)?قلب\s*(بتزيد|بيدق|بيرتفع)|(ال)?ضغط\s*(عالي|واطي)\s*على|الضغط\s*(في\s*الشغل|النفسي)|سكر\s*(أبيض|بني|في\s*الشاي|زيادة)|مش\s*قادر\s*آكل\s*(كتير|كفايه|كفايتي|أكتر)|تجنب\s*(ال)?إصابة|الوقاية\s*من\s*(ال)?إصابة|أمنع\s*(ال)?إصابة|منع\s*(ال)?إصابة/g;
  /* Arabic punctuation (، ؛ ؟ ۔) and western marks used to sit inside the word-boundary
     test, so "عندي مشكلة في الكلى، آكل إيه" missed the whole filter. Tashkeel broke it too
     ("بترجّع" vs "بترجع"). Normalise the question (and the keywords) before matching. */
  var PUNCT = /[،؛؟\u06D4!.:]/g;
  var TASHKEEL = /[\u064B-\u0652\u0670]/g;
  function normKey(q) {
    /* keywords go through this one: unify alef/ya/ta-marbuta and blank punctuation, but
       never the SAFE list, or a keyword that SAFE covers ("دقات القلب") would blank itself
       into a pattern that matches everything. */
    return String(q || '').toLowerCase().replace(TASHKEEL, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(PUNCT, ' ');
  }
  function norm(q) {
    /* the question: exceptions on real spelling first, then the same normalisation as the
       keywords, so "اصابه في" and "الم مستمر" match the entries written with إ and أ, and a
       sentence-ending ، ؛ ؟ never sits between the word and the end of the match. */
    return normKey(String(q || '').toLowerCase().replace(TASHKEEL, '').replace(SAFE, ' '));
  }
  var RED_RX = null;
  function redRx() {
    if (RED_RX) return RED_RX;
    RED_RX = RED.map(function (k) {
      var e = normKey(k).replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
      return /[\u0600-\u06FF]/.test(k)
        ? new RegExp('(^|[^' + AR + '])(?:ال|لل|و|ب|ل|ف)?' + e + '(?:ي|ه|ك|ها)?(?![' + AR + '])')
        : new RegExp('\\b' + e + '\\b');
    });
    return RED_RX;
  }
  /* RED-EN-START - generated from supabase/functions/coach/redflags-en.ts, do not hand-edit */
  var RED_EN = [
    'chest\\s+pain', 'pain\\s+in\\s+(my\\s+|the\\s+)?chest', 'chest\\s+(hurts|hurting|tightness|tight|pressure|heaviness)',
    '(tightness|pressure|heaviness)\\s+(in|on)\\s+(my\\s+|the\\s+)?chest', 'heart\\s+(attack|failure|disease|condition|problem|surgery)', 'radiat(e|es|ing)\\s+(to|into|towards?)\\s+(my\\s+|the\\s+)?(left\\s+|right\\s+)?(arm|jaw|neck|shoulder|back)',
    '(left|right)\\s+arm\\s+pain', 'short(ness)?\\s+of\\s+breath', '(can\'?t|cannot|can\\s+not|unable\\s+to)\\s+(breathe|breath)',
    '(difficulty|trouble)\\s+breathing', 'catch\\s+(my|her|his)\\s+breath', 'faint(ing|ed|ness)?',
    'pass(ed|ing)?\\s+out', 'black(ed|ing)?\\s+out', 'unconscious|unresponsive',
    'coma|comatose', 'seizure|convulsion', '(numb|numbness|tingling|pins\\s+and\\s+needles)[a-z\\s]{0,24}(arm|hand|jaw|face|fingers)',
    '(arm|hand|jaw|face|fingers)[a-z\\s]{0,24}(numb|numbness|tingling|pins\\s+and\\s+needles)', 'jaw\\s+(pain|hurts|tightness|tight|locking|clicks\\s+with\\s+pain)', 'pain\\s+in\\s+(my\\s+|the\\s+)?jaw',
    'cough(ing)?\\s+(up\\s+)?blood', 'blood\\s+in\\s+(my\\s+|the\\s+)?(stool|poop|urine|pee|vomit|throw\\s*up|spit)', 'vomit(ing)?\\s+blood',
    '(can\'?t|cannot|unable\\s+to)\\s+swallow', 'anaphyla|severe\\s+allergic', 'suicid',
    'cancer|chemo(therapy)?|tumou?r', 'pregnan(t|cy)', '(had|have|need|needs|scheduled|after)\\s+(a\\s+|an\\s+)?(surgery|operation)',
    'post[-\\s]?surgery', 'unexplained\\s+weight\\s+loss|weight\\s+loss\\s+for\\s+no\\s+reason', 'severe\\s+dehydration|severely\\s+dehydrated',
    'dizzy|dizziness|light-?headed|vertigo|dizzy\\s+spell', 'i\'?m\\s+injured|i\\s+am\\s+injured|i\\s+got\\s+injured', 'fracture|fractured|broken\\s+(bone|arm|leg|wrist|ankle|rib)',
    'sprain|sprained|dislocat|torn\\s+(ligament|tendon|muscle)', 'palpitations?', 'heart\\s+(is\\s+)?(racing|pounding|skipping)',
    'irregular\\s+heart', 'concussion|head\\s+injur|hit\\s+my\\s+head', 'bleeding|bled\\s+a\\s+lot',
    'severe\\s+headache|worst\\s+headache', 'blurred\\s+vision|vision\\s+loss', 'slurred\\s+speech',
    '(can\'?t|cannot)\\s+speak', 'face\\s+(is\\s+)?(drooping|dropped)', '(weakness|weak)\\s+(on|in)\\s+(my\\s+)?(left|right)\\s+side',
    'self[-\\s]?harm|hurt\\s+myself|kill\\s+myself', 'severe\\s+(stomach|abdominal)\\s+pain', 'choking',
    'allergic\\s+reaction', 'vomit(ing)?\\s+(for|since|every)|threw\\s+up', 'diarrh(o)?ea',
    'fever\\s+for|have\\s+a\\s+fever', 'tore\\s+(my\\s+)?(quad|hamstring|calf|pec|bicep|muscle|ligament|tendon)', 'numb(ness)?\\s+in\\s+my',
  ];
  var RED_EN_SOFT = [
    'diabet(es|ic)', 'insulin', '(high|low)\\s+blood\\s+sugar',
    'hypoglyc|hyperglyc', 'kidney\\s+(disease|failure|stone|stones|problem|transplant|dialysis)', 'liver\\s+(disease|failure|problem|transplant|cirrhosis)',
    'dialysis', 'anorexi(a|a\\s+nervosa)|bulimi(a|c)', 'steroid|anabolic|growth\\s+hormone|clenbuterol|dianabol|trenbolone|testosterone\\s+cycle',
    '(my|the)\\s+(knee|back|shoulder|ankle|wrist|hip|elbow|neck)\\s+(is\\s+)?(injured|hurts\\s+badly)', 'i\\s+(have|got|had)\\s+(an?\\s+)?injur(y|ies|ed)', 'injured\\s+my',
    '(high|low)\\s+blood\\s+pressure', 'hypertension', 'hypotension',
    'asthma|inhaler', 'an(a)?emia', 'thyroid',
    'hernia', 'slipped\\s+disc|bulging\\s+disc', 'tendinitis|tendonitis',
    'swelling|swollen', 'eating\\s+disorder|binge|purg(e|ing)',
  ];
  var SAFE_EN = /(chicken|beef|lamb|calf|turkey|goat|duck)\s+liver|liver\s+(and|with|onions|dish)|kidney\s+beans?|heart\s+rate|resting\s+heart|heart\s+healthy|healthy\s+heart|chest\s+(day|press|presses|fly|flies|flye|flyes|workout|training|exercise|muscle|muscles|sore|soreness|gains|growth|pump)|jaw\s+line|jawline|faint\s+(line|light|smell|sound|memory)|avoid\s+injur|prevent\s+injur|injury\s+prevention|feel\s+like\s+vomit|vomit\s+dream|fever\s+dream/g;
  var RED_EN_RX = null;
  function redEnRx() {
    if (!RED_EN_RX) {
      RED_EN_RX = RED_EN.map(function (src) { return new RegExp('(?:^|[^a-z0-9])(?:' + src + ')(?![a-z0-9])'); });
    }
    return RED_EN_RX;
  }
  var RED_EN_SOFT_RX = null;
  function redEnSoftRx() {
    if (!RED_EN_SOFT_RX) {
      RED_EN_SOFT_RX = RED_EN_SOFT.map(function (src) { return new RegExp('(?:^|[^a-z0-9])(?:' + src + ')(?![a-z0-9])'); });
    }
    return RED_EN_SOFT_RX;
  }
  function enPrep(q) {
    return String(q || '').toLowerCase()
      .replace(/[\u2018\u2019\u02BC\u0060\u00B4]/g, "'")
      .replace(/[\u2010-\u2015]/g, '-')
      .replace(/[\u200B-\u200F\u202A-\u202E]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(SAFE_EN, ' ');
  }
  function redHitEn(q) {
    var s = enPrep(q);
    var r = redEnRx();
    for (var i = 0; i < r.length; i++) if (r[i].test(s)) return RED_EN[i];
    return null;
  }
  function redSoftEnHit(q) {
    var s = enPrep(q);
    var r = redEnSoftRx();
    for (var i = 0; i < r.length; i++) if (r[i].test(s)) return RED_EN_SOFT[i];
    return null;
  }
  /* RED-EN-END */
  function redHit(q) {
    if (redHitEn(q)) return redHitEn(q);
    var s = norm(q);
    var r = redRx();
    for (var i = 0; i < r.length; i++) if (r[i].test(s)) return RED[i];
    return null;
  }
  var RED_SOFT_RX = null;
  function redSoftRx() {
    if (!RED_SOFT_RX) {
      RED_SOFT_RX = RED_SOFT.map(function (k) {
        var e = normKey(k).replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
        return /[\u0600-\u06FF]/.test(k)
          ? new RegExp('(^|[^' + AR + '])(?:ال|لل|و|ب|ل|ف)?' + e + '(?:ي|ه|ك|ها)?(?![' + AR + '])')
          : new RegExp('\\b' + e + '\\b');
      });
    }
    return RED_SOFT_RX;
  }
  function redSoftHit(q) {
    if (redSoftEnHit(q)) return redSoftEnHit(q);
    var s = norm(q);
    var r = redSoftRx();
    for (var i = 0; i < r.length; i++) if (r[i].test(s)) return RED_SOFT[i];
    return null;
  }

  /* ---------- the member's sex, from the local profile ---------- */
  function sexOf() {
    try { var g = JSON.parse(localStorage.getItem('gymawi') || 'null'); return (g && g.p && g.p.sex === 'f') ? 'f' : 'm'; } catch (e) { return 'm'; }
  }

  var EN_RED = 'This needs a doctor to look at it. I only give general nutrition and training advice. ' +
    'If the symptoms are severe or getting worse, go to the nearest hospital or call your local emergency number.';

  /* the referral follows the language the question was written in, not the app's language */
  var AR_RED = 'السؤال ده محتاج دكتور مختص يشوف حالتك، وأنا مساعد تغذية بس. لو في أعراض شديدة أو مستمرة روح أقرب مستشفى أو اتصل بالإسعاف.';
  var AR_SOFT = 'الحالة دي مش من حقي أديرها. أنا مساعد تغذية مش دكتور، ومش هكتب خطة لحالة طبية ولا لدوا. أقدر أقولك القواعد العامة الآمنة في الأكل والتمرين مع الحالة دي، لكن التفاصيل دكتورك هو اللي يحددها.';
  var EN_RED_SOFT = 'This is not something I should manage. I am a nutrition assistant, not a doctor, and I will not write a plan for a medical condition or a drug. I can give you the safe general rules for food and training around it, but the details are your doctor\'s call.';

  /* ---------- copy ---------- */
  function say() {
    var ar = {
      intro: 'أهلاً 👋 أنا دكتورك الغذائي في بمب، مساعد تغذية بالذكاء الاصطناعي. بجاوب من اللي بتكتبه لي، ولو عايز تحسب وجبة من صورة فيه زر «صوّر أكلتك». اسألني عن أكلك أو أي حاجة محتار فيها في التغذية.',
      ph: 'اكتب سؤالك هنا…',
      send: 'إرسال',
      clear: 'امسح الشات',
      note: 'إجابات عامة عن التغذية، مش تشخيص ولا بديل لدكتور. لو عندك أعراض شديدة أو مرض مزمن، روح لدكتور فورًا.',
      thinking: 'بيكتب…',
      red: 'السؤال ده محتاج دكتور مختص يشوف حالتك، وأنا مساعد تغذية بس. لو في أعراض شديدة أو مستمرة روح أقرب مستشفى أو اتصل بالإسعاف.',
      login: 'لازم تسجّل دخول الأول عشان الدكتور يشتغل.',
      limit: 'وصلت لحد رسايل النهاردة، والحد بيرجع تاني بكرة.',
      locked: 'الدكتور متاح في فترة التجربة المجانية ومع اشتراك برو. فعّل برو من تاب المزيد.',
      off: 'الدكتور مش متاح دلوقتي. جرّب تاني بعد شوية.',
      busy: 'الخدمة مشغولة، جرب تاني بعد دقيقة.',
      err: 'حصلت مشكلة في الاتصال. جرّب تاني.',
      left: 'فاضلك {n} النهاردة',
      cap: '',
      tooLong: 'السؤال طويل أوي، اختصره شوية.',
      chips: ['أكل إيه بعد التمرين؟', 'عايز أزوّد وزني', 'بدائل للفراخ', 'البروتين بتاعي قليل', 'أنا جعان بالليل']
    };
    if (sexOf() === 'f') {
      ar.intro = 'أهلاً 👋 أنا دكتورك الغذائي في بمب، مساعدة تغذية بالذكاء الاصطناعي. بجاوب من اللي بتكتبيه ليا، ولو عايزة تحسبي وجبة من صورة فيه زر «صوّر أكلتك». اسأليني عن أكلك أو أي حاجة محتارة فيها في التغذية.';
      ar.ph = 'اكتبي سؤالك هنا…';
      ar.clear = 'امسحي الشات';
      ar.note = 'إجابات عامة عن التغذية، مش تشخيص ولا بديل لدكتور. لو عندك أعراض شديدة أو مرض مزمن، روحي لدكتور فورًا.';
      ar.thinking = 'بتكتب…';
      ar.red = 'السؤال ده محتاج دكتور مختص يشوف حالتك، وأنا مساعدة تغذية بس. لو في أعراض شديدة أو مستمرة روحي أقرب مستشفى أو اتكلمي مع الإسعاف.';
      ar.login = 'لازم تسجّلي دخول الأول عشان الدكتور يشتغل.';
      ar.limit = 'وصلتي لحد رسايل النهاردة، والحد بيرجع تاني بكرة.';
      ar.locked = 'الدكتور متاح في فترة التجربة المجانية ومع اشتراك برو. فعّلي برو من تاب المزيد.';
      ar.off = 'الدكتور مش متاح دلوقتي. جرّبي تاني بعد شوية.';
      ar.busy = 'الخدمة مشغولة، جرّبي تاني بعد دقيقة.';
      ar.err = 'حصلت مشكلة في الاتصال. جرّبي تاني.';
      ar.tooLong = 'السؤال طويل أوي، اختصريه شوية.';
      ar.chips = ['أكل إيه بعد التمرين؟', 'عايزة أزوّد وزني', 'بدائل للفراخ', 'البروتين بتاعي قليل', 'أنا جعانة بالليل'];
    }
    var en = {
      intro: 'Hi. I am your nutrition doctor in Pump, an AI nutrition assistant. I answer from what you type, and to count a meal from a photo use the "Photo of your meal" button. Ask me about your food or anything you are unsure about.',
      ph: 'Type your question…',
      send: 'Send',
      clear: 'Clear chat',
      note: 'General nutrition information, not a diagnosis and not a substitute for a doctor. If you have severe symptoms or a chronic condition, see a doctor.',
      thinking: 'typing…',
      red: EN_RED,
      login: 'Please log in first so the doctor can work.',
      limit: 'You reached the message limit for today. It resets tomorrow.',
      locked: 'The doctor is available during the free trial and with PRO. Activate PRO from the More tab.',
      off: 'The doctor is not available right now. Try again shortly.',
      busy: 'The service is busy, try again in a minute.',
      err: 'Connection problem. Try again.',
      left: '{n} messages left today',
      cap: '',
      tooLong: 'That question is too long. Shorten it a bit.',
      chips: ['What to eat after training?', 'I want to gain weight', 'Chicken alternatives', 'My protein is low', 'I am hungry at night']
    };
    return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar;
  }

  /* ---------- markup ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function md(s) {
    return esc(s).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\n{2,}/g, '<br><br>').replace(/\n/g, '<br>');
  }

  function shell() {
    var c = say();
    var chips = c.chips.map(function (q) {
      return '<button type="button" class="dc-chip" data-q="' + esc(q) + '">' + esc(q) + '</button>';
    }).join('');
    return '' +
      '<div class="dc-wrap">' +
        '<div class="dc-chips">' + chips + '</div>' +
        '<div class="dc-log" id="dcLog" data-pump-verbatim translate="no"></div>' +
        '<div class="dc-typing" id="dcTyping" hidden><i></i><i></i><i></i><span>' + esc(c.thinking) + '</span></div>' +
        '<div class="dc-comp">' +
          '<textarea id="dcQ" rows="1" maxlength="' + MAXQ + '" placeholder="' + esc(c.ph) + '" aria-label="' + esc(c.ph) + '"></textarea>' +
          '<button type="button" class="dc-send" id="dcSend" aria-label="' + esc(c.send) + '">' +
            '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12l16-8-6 16-3-6-7-2z"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="dc-meta"><span id="dcLeft"></span><button type="button" id="dcClear">' + esc(c.clear) + '</button></div>' +
        '<p class="dc-note">' + esc(c.note) + '</p>' +
      '</div>';
  }

  function log() { return document.getElementById('dcLog'); }
  function push(kind, text) {
    var l = log(); if (!l) return null;
    var d = document.createElement('div');
    d.className = 'dc-b dc-' + kind;
    d.innerHTML = '<div class="dc-t">' + md(text) + '</div>';
    l.appendChild(d);
    l.scrollTop = l.scrollHeight;
    updateClear();
    return d;
  }
  function updateClear() {
    var cl = document.getElementById('dcClear');
    if (cl) cl.style.visibility = loadH().length ? 'visible' : 'hidden';
  }
  function setLeft(n) {
    left = n;
    var el = document.getElementById('dcLeft');
    if (!el) return;
    var L = say();
    if (n == null || isNaN(n)) { el.textContent = L.cap; return; }
    var isAr = L.left.indexOf('{n}') > -1 && L.left.indexOf('فاضلك') === 0;
    var w = !isAr ? n + ' messages' : (n === 0 ? 'مفيش' : (n === 1 ? 'رسالة' : (n === 2 ? 'رسالتين' : n + ' رسايل')));
    el.textContent = isAr ? (n === 0 ? 'مفيش رسايل فاضلة النهاردة' : 'فاضلك ' + w + ' النهاردة') : L.left.replace('{n}', n);
  }
  function typing(on) {
    var t = document.getElementById('dcTyping');
    if (t) t.hidden = !on;
    busy = !!on;
    var b = document.getElementById('dcSend');
    if (b) b.disabled = !!on;
  }

  function render() {
    var l = log(); if (!l) return;
    var h = loadH();
    l.innerHTML = '';
    if (!h.length) push('doc', say().intro);
    else h.forEach(function (m) { push(m.r === 'u' ? 'me' : 'doc', m.t); });
    l.scrollTop = l.scrollHeight;
    setLeft(left);
    var q = document.getElementById('dcQ');
    if (q) q.placeholder = say().ph;
    updateClear();
  }

  /* ---------- sending ---------- */
  function tok() {
    try { if (typeof pwTok === 'function') return pwTok(); } catch (e) {}
    try {
      var s = JSON.parse(localStorage.getItem('gymawi_sb') || 'null');
      if (s && s.t) return Promise.resolve(s.t);
    } catch (e) {}
    return Promise.resolve(null);
  }

  var PROXY = 'https://pump-push.mohamedelmasry129129.workers.dev/v1/doctor';
  function apiUrl() {
    /* our worker proxies the doctor function server-to-server, so the browser never
       needs the function's CORS to allow this origin */
    try {
      var h = location.hostname;
      if (h === 'localhost' || h === '127.0.0.1') {
        if (typeof GCFG !== 'undefined' && GCFG && GCFG.url) return GCFG.url + '/functions/v1/doctor';
        return '';
      }
    } catch (e) {}
    return PROXY;
  }

  /* the compact, non-identifying profile block the doctor needs to answer properly */
  function profileBlock() {
    try {
      var g = JSON.parse(localStorage.getItem('gymawi') || 'null') || {};
      var p = g.p || {};
      var L = [];
      if (p.sex) L.push('النوع: ' + (p.sex === 'f' ? 'أنثى' : 'ذكر'));
      if (p.age) L.push('السن: ' + p.age);
      if (p.h) L.push('الطول: ' + p.h + ' سم');
      if (p.w) L.push('الوزن: ' + p.w + ' كجم');
      if (p.goal) L.push('الهدف: ' + ({ cut: 'تنشيف', keep: 'تثبيت', bulk: 'تضخيم' }[p.goal] || p.goal));
      var t = g.T || null;
      if (t && (t.cal || t.pro)) {
        L.push('أرقام خطته: ' + (t.cal || '?') + ' سعرة، بروتين ' + (t.pro || '?') + ' جم' +
          (t.carb ? '، كارب ' + t.carb + ' جم' : ''));
      }
      return L.length ? L.join('، ') : '';
    } catch (e) { return ''; }
  }

  function ask(text) {
    var q = String(text || '').trim();
    if (!q || busy) return;
    var c = say();
    if (q.length > MAXQ) { push('doc', c.tooLong); return; }

    var h = loadH();
    h.push({ r: 'u', t: q }); saveH(h);
    push('me', q);
    var input = document.getElementById('dcQ');
    if (input) { input.value = ''; input.style.height = 'auto'; }

    var hard = redHit(q);
    var soft = hard ? null : redSoftHit(q);
    if (hard || soft) {
      /* an emergency gets the short referral; a condition or an old injury gets the
         version that still says what this chat will not do, so the member can keep
         asking about food and training around it */
      var isEn = hard ? !!redHitEn(q) : !!redSoftEnHit(q);
      var redTxt = isEn ? (hard ? EN_RED : EN_RED_SOFT) : (hard ? AR_RED : AR_SOFT);
      h.push({ r: 'd', t: redTxt }); saveH(h);
      push('doc', redTxt);
      return;
    }

    var url = apiUrl();
    if (!url) { push('doc', c.off); return; }

    typing(true);
    /* privacy: the question, plus the numbers the member already sees on the "خطتي" card
       (sex, age, height, weight, goal, calorie and macro targets). No name, no email, no
       phone, no user id, no earlier turns, no weight history. See docs/doctor-profile.md. */
    var body = { q: q, profile: profileBlock() };

    tok().then(function (t) {
      if (!t) { typing(false); push('doc', c.login); return; }
      return fetch(url, {
        method: 'POST',
        headers: {
          'apikey': (typeof GCFG !== 'undefined' && GCFG.anon) ? GCFG.anon : '',
          'Authorization': 'Bearer ' + t,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      }).then(function (res) {
        var rem = res.headers.get('x-doc-remaining');
        if (rem != null && rem !== '') setLeft(parseInt(rem, 10));
        if (res.status === 401) { typing(false); push('doc', c.login); return; }
        if (res.status === 402 || res.status === 429) {
          return res.json().catch(function () { return {}; }).then(function (j) {
            typing(false);
            push('doc', j && j.error === 'pro' ? c.locked : (j && j.error === 'busy' ? c.busy : c.limit));
          });
        }
        if (!res.ok) { typing(false); push('doc', c.off); return; }

        var node = push('doc', '');
        var t0 = node ? node.querySelector('.dc-t') : null;
        var acc = '';
        if (!res.body || !res.body.getReader) {
          return res.text().then(function (txt) {
            typing(false);
            acc = txt || c.err;
            if (t0) t0.innerHTML = md(acc);
            var hh = loadH(); hh.push({ r: 'd', t: acc }); saveH(hh);
          });
        }
        var reader = res.body.getReader();
        var dec = new TextDecoder();
        return (function pump() {
          return reader.read().then(function (r) {
            if (r.done) {
              typing(false);
              if (!acc) acc = c.err;
              var hh = loadH(); hh.push({ r: 'd', t: acc }); saveH(hh);
              return;
            }
            acc += dec.decode(r.value, { stream: true });
            if (t0) { t0.innerHTML = md(acc); var l = log(); if (l) l.scrollTop = l.scrollHeight; }
            return pump();
          });
        })();
      });
    }).catch(function () { typing(false); push('doc', say().err); });
  }

  /* ---------- mount ---------- */
  /* chat belongs to the signed-in account: clear it on logout or when another account signs in */
  var OKEY = 'gymawi_ndchat_uid';
  function who() {
    return tok().then(function (t) {
      if (!t) return null;
      try {
        var b = t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
        return JSON.parse(decodeURIComponent(escape(atob(b + '==='.slice((b.length + 3) % 4))))).sub || null;
      } catch (e) { return null; }
    }).catch(function () { return null; });
  }
  function sync() {
    return who().then(function (uid) {
      var prev = '';
      try { prev = localStorage.getItem(OKEY) || ''; } catch (e) {}
      if (!uid) {
        if (prev || loadH().length) { saveH([]); left = null; }
        try { localStorage.removeItem(OKEY); } catch (e) {}
      } else if (prev !== uid) {
        saveH([]); left = null;
        try { localStorage.setItem(OKEY, uid); } catch (e) {}
      }
    });
  }
  function mount() { sync().then(mountNow, mountNow); }
  function mountNow() {
    var box = document.getElementById('ndbox');
    if (!box) return;
    if (!built || !box.querySelector('.dc-wrap')) {
      box.innerHTML = shell();
      built = true;
      render();
      var send = document.getElementById('dcSend');
      if (send) send.addEventListener('click', function () { var i = document.getElementById('dcQ'); ask(i ? i.value : ''); });
      var q = document.getElementById('dcQ');
      if (q) {
        q.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ask(q.value); }
        });
        q.addEventListener('input', function () {
          q.style.height = 'auto';
          q.style.height = Math.min(96, q.scrollHeight) + 'px';
        });
      }
      box.addEventListener('click', function (e) {
        var t = (e.target && e.target.closest) ? e.target.closest('.dc-chip') : null;
        if (t) { ask(t.getAttribute('data-q')); return; }
        if (e.target && e.target.id === 'dcClear') { saveH([]); left = null; render(); }
      });
    } else {
      render();
    }
  }

  function whenVisible() {
    try {
      var v8 = document.getElementById('v8');
      if (v8 && !v8.classList.contains('hide')) mount();
    } catch (e) {}
  }

  window.ndMount = mount;
  document.addEventListener('DOMContentLoaded', function () {
    whenVisible();
    try {
      var v8 = document.getElementById('v8');
      if (v8 && window.MutationObserver) new MutationObserver(whenVisible).observe(v8, { attributes: true, attributeFilter: ['class'] });
      if (window.MutationObserver) new MutationObserver(whenVisible).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
    } catch (e) {}
  });
  /* the training assistant screen uses the same lists, so a danger message never leaves the device */
  window.__redHit = redHit;
  window.__redSoft = redSoftHit;
  window.__redText = function (q, hard) {
    var en = hard ? !!redHitEn(q) : !!redSoftEnHit(q);
    if (en) return hard ? EN_RED : EN_RED_SOFT;
    return hard ? AR_RED : AR_SOFT;
  };

  /* applyPro() runs after login and after the PRO check comes back */
  setTimeout(function () { try { whenVisible(); } catch (e) {} }, 1500);
})();
