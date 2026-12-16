/* v121-ar-clean-names.js — أسماء التمارين بالعربي كانت مخلوطة إنجليزي (زي «كيرل bar»)،
   الملف ده بيستبدلها بأسماء عربية نضيفة في وضع العربي بس. مابيلمسش الداتا ولا الأسماء الإنجليزية. */
(function () {
  if (window.__pumpArNames121) return; window.__pumpArNames121 = 1;
  var MAP = {
    'بنش مائل Barbell': 'بنش مائل بالبار',
    'ضغط Chest واقف على الكابل': 'ضغط صدر واقف على الكابل',
    'تجديف bar منحني': 'تجديف بالبار منحني',
    'ضغط Shoulders Barbell': 'ضغط أكتاف بالبار',
    'ضغط Shoulders جالس بالدامبل': 'ضغط أكتاف جالس بالدامبل',
    'Lateral raise بذراع واحدة': 'رفعة جانبية بذراع واحدة',
    'ضغط Shoulders على الجهاز': 'ضغط أكتاف على الجهاز',
    'كيرل bar': 'كيرل بالبار',
    'ضغط فرنسي Barbell': 'ضغط فرنسي بالبار',
    'روماني ديد Dumbbell': 'روماني ديد بالدامبل',
    'بريدج جلوت Barbell': 'بريدج جلوت بالبار',
    'Standing calf raise على الجهاز': 'رفع سمانة واقف على الجهاز',
    'لانجز مشي Dumbbell': 'لانجز مشي بالدامبل',
    'بنش بريس بوقفة (Paused)': 'بنش بريس بوقفة',
    'Incline bench press سميث': 'بنش مائل على سميث',
    'كيبل فلاي of فوق لتحت': 'كيبل فلاي من فوق لتحت',
    'كيبل فلاي of تحت لفوق': 'كيبل فلاي من تحت لفوق',
    'Incline bench press بقبضة ضيقة': 'بنش مائل بقبضة ضيقة',
    'Deadlift سومو': 'ديدليفت سومو',
    'تجديف T-Bar (لاندماين)': 'تجديف تي-بار (لاندماين)',
    'ضغط Shoulders Barbell of الأرض (Z-Press)': 'ضغط أكتاف بالبار من الأرض',
    'Dumbbell shoulder press of الأرض (Z-Press)': 'ضغط أكتاف بالدامبل من الأرض',
    'Dumbbell shoulder press بذراع واحدة': 'ضغط أكتاف بالدامبل بذراع واحدة',
    'Lateral raise ماشين': 'رفعة جانبية على الماشين',
    'كيرل bar EZ': 'كيرل بالبار المتعرج',
    'كيرل bar بقبضة واسعة': 'كيرل بالبار بقبضة واسعة',
    'كيرل bar بقبضة ضيقة': 'كيرل بالبار بقبضة ضيقة',
    'كيرل bar عكسي': 'كيرل بالبار عكسي',
    'كيرل بريتشر Barbell': 'كيرل بريتشر بالبار',
    'كيرل بريتشر Dumbbell': 'كيرل بريتشر بالدامبل',
    'Hammer curl كابل بالحبل': 'هامر كيرل كابل بالحبل',
    'Dumbbell overhead triceps extension بذراع واحدة': 'ترايسبس خلف الراس بالدامبل بذراع واحدة',
    'تراي بوش داون Barbell': 'تراي بوش داون بالبار',
    'لانجز عكسي Barbell': 'لانجز عكسي بالبار',
    'لانجز عكسي Dumbbell': 'لانجز عكسي بالدامبل',
    'لانجز جانبي Dumbbell': 'لانجز جانبي بالدامبل',
    'سكوات بوقفة (Paused)': 'سكوات بوقفة',
    'هاك Barbell squat': 'هاك سكوات بالبار',
    'Romanian deadlift سميث': 'روماني ديدليفت على سميث',
    'هيب ثراست Dumbbell': 'هيب ثراست بالدامبل',
    'وودتشوب كابل of فوق لتحت': 'وودتشوب كابل من فوق لتحت',
    'وودتشوب كابل of تحت لفوق': 'وودتشوب كابل من تحت لفوق',
    /* الأسماء اللي كانت إنجليزي بالكامل — عربي، والكلمة الإنجليزية بين قوسين لو هي الاسم المتعارف عليه في الجيم */
    'Barbell bench press': 'بنش بريس بالبار (Bench press)',
    'Incline dumbbell press': 'ضغط مائل بالدامبل (Incline press)',
    'Barbell squat': 'سكوات بالبار (Squat)',
    'Barbell deadlift': 'ديدليفت بالبار (Deadlift)',
    'Romanian deadlift': 'روماني ديدليفت (Romanian deadlift)',
    'Barbell row': 'تجديف بالبار',
    'Dumbbell shoulder press': 'ضغط أكتاف بالدامبل (Shoulder press)',
    'Dumbbell curl': 'كيرل بالدامبل (Curl)',
    'Lying dumbbell French press': 'ضغط فرنسي مستلقي بالدامبل (French press)',
    'Leg press': 'ليج بريس (Leg press)',
    'Flat dumbbell fly': 'تفتيح مستوي بالدامبل (Fly)',
    'Dumbbell pullover': 'بول أوفر بالدامبل (Pullover)',
    'One-arm dumbbell row': 'تجديف بذراع واحدة بالدامبل',
    'Dumbbell lunges': 'لانجز بالدامبل (Lunge)',
    'Barbell hip thrust': 'هيب ثراست بالبار (Hip thrust)',
    'Good morning': 'جود مورنينج (Good morning)',
    'Goblet squat': 'جوبلت سكوات (Goblet squat)',
    'Bulgarian split squat': 'بلغاري سبليت سكوات (Bulgarian split squat)',
    'Lateral raise': 'رفعة جانبية (Lateral raise)',
    'Dumbbell rear delt fly': 'تفتيح خلفي بالدامبل (Rear delt fly)',
    'Kickback': 'كيك باك بالدامبل (Kickback)',
    'Dumbbell crunch': 'كرانش بالدامبل (Crunch)',
    'Dumbbell Russian twist': 'راشن توست بالدامبل (Russian twist)',
    'Arnold press': 'أرنولد بريس (Arnold press)',
    'Front raise': 'رفعة أمامية (Front raise)',
    'Front squat Barbell': 'سكوات أمامي بالبار (Front squat)',
    'Decline bench press': 'بنش بريس مائل لتحت (Decline bench press)',
    'Decline dumbbell press': 'ضغط مائل لتحت بالدامبل (Decline press)',
    'Dumbbell floor press': 'ضغط أرضي بالدامبل (Floor press)',
    'Neutral-grip dumbbell press': 'ضغط بالدامبل بقبضة محايدة',
    'Close-grip bench press': 'بنش بريس بقبضة ضيقة (Close-grip)',
    'Close-grip dumbbell press': 'ضغط بالدامبل بقبضة ضيقة',
    'Underhand barbell row': 'تجديف بالبار بقبضة عكسية',
    'Pendlay row': 'بيندلاي رو (Pendlay row)',
    'Deadlift Dumbbell': 'ديدليفت بالدامبل (Deadlift)',
    'Barbell shrugs': 'شراجز بالبار (Shrugs)',
    'Dumbbell shrugs': 'شراجز بالدامبل (Shrugs)',
    'Seated barbell overhead press': 'ضغط أكتاف جالس بالبار (Overhead press)',
    'Barbell upright row': 'تجديف مستقيم بالبار (Upright row)',
    'Behind-the-neck press': 'ضغط من خلف الرقبة',
    "Farmer's carry": 'فارمرز كاري (Farmer carry)',
    'Alternating dumbbell curl': 'كيرل بالدامبل بالتبادل (Curl)',
    'Incline dumbbell curl': 'كيرل مائل بالدامبل (Curl)',
    'Hammer curl': 'هامر كيرل (Hammer curl)',
    'Concentration curl': 'كونسنتريشن كيرل (Concentration curl)',
    'Barbell wrist curl': 'كيرل رسغ بالبار (Wrist curl)',
    'Reverse barbell wrist curl': 'كيرل رسغ عكسي بالبار (Wrist curl)',
    'Dumbbell wrist curl': 'كيرل رسغ بالدامبل (Wrist curl)',
    'EZ-bar French press (skull crusher)': 'ضغط فرنسي بالبار المتعرج (Skull crusher)',
    'Behind-the-head barbell French press': 'ضغط فرنسي من خلف الراس بالبار',
    'Dumbbell overhead triceps extension': 'ترايسبس خلف الراس بالدامبل (Overhead extension)',
    'Barbell lunges': 'لانجز بالبار (Lunge)',
    'Dumbbell glute bridge': 'بريدج جلوت بالدامبل (Glute bridge)',
    'Single-leg deadlift': 'ديدليفت برجل واحدة (Single-leg deadlift)',
    'Standing barbell calf raise': 'رفع سمانة واقف بالبار (Calf raise)',
    'Standing dumbbell calf raise': 'رفع سمانة واقف بالدامبل (Calf raise)',
    'Barbell rollout': 'رول أوت بالبار (Rollout)',
    'Landmine twist (barbell)': 'لاندماين توست بالبار (Landmine twist)',
    'Dumbbell side bend': 'ميل جانبي بالدامبل (Side bend)',
    'Dumbbell leg raise between the feet': 'رفع رجلين بالدامبل بين القدمين (Leg raise)'
  };
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  var KEYS = null;
  function keys() {
    if (KEYS) return KEYS;
    KEYS = [];
    for (var k in MAP) if (MAP.hasOwnProperty(k)) KEYS.push(k);
    KEYS.sort(function (a, b) { return b.length - a.length; });
    return KEYS;
  }
  function fixNode(node) {
    var s = node.nodeValue;
    if (!s || s.length < 3) return;
    var out = s, K = keys();
    for (var i = 0; i < K.length; i++) {
      var k = K[i];
      if (out.indexOf(k) > -1) out = out.split(k).join(MAP[k]);
    }
    if (out !== s) node.nodeValue = out;
  }
  function walk(root) {
    if (!root) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var n, buf = [];
    while ((n = w.nextNode())) buf.push(n);
    for (var i = 0; i < buf.length; i++) {
      var p = buf[i].parentNode;
      if (p && p.tagName && (p.tagName === 'SCRIPT' || p.tagName === 'STYLE')) continue;
      fixNode(buf[i]);
    }
  }
  function run() { if (EN()) return; walk(document.body); }
  function boot() {
    run();
    var n = 0, iv = setInterval(function () { run(); if (++n > 24) clearInterval(iv); }, 500);
    document.addEventListener('click', function () { setTimeout(run, 300); }, true);
    try { document.addEventListener('pump:lang', function () { setTimeout(run, 80); }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
