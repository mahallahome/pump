// supabase/functions/coach/redflags.ts
// Server-side danger screen for the coach chat.
//
// The word list is pump-redflags-v2 (pump-redflags-v2-3dd053d8.js) copied verbatim:
// 122 entries, tested at 57/61 real Egyptian sentences caught, zero false positives.
// Do not edit the entries here by hand — change them in the shared filter file and
// copy again, so the phone and the server always agree.
//
// Two things the filter file itself asks for are applied here:
//   * diacritics are stripped from the question before matching (its note 2);
//   * the English list from the server side is kept alongside (its note 1).
// Matching keeps the existing shape: whole word, with ال/لل/و/ب/ل/ف prefixes and
// ي/ه/ك/ها suffixes, so "كبدة", "حمل الأثقال" and "صدر فراخ" never fire.

import { RED_EN_SRC, RED_REPLY_EN, redMatchEn } from './redflags-en.ts';

export { RED_REPLY_EN };

export const RED_REPLY =
  'السؤال ده محتاج دكتور مختص يشوف حالتك، وأنا مدرب تمرين وتغذية بس. ' +
  'لو في أعراض شديدة أو مستمرة، اتوجه لأقرب مستشفى أو كلم الإسعاف.';

const HARAKAT = /[\u064B-\u0652\u0670]/g;

/** drop diacritics and invisible marks, collapse spaces (letters untouched: the
    exception list in the shared filter is written against real spelling) */
function stripMarks(input: string): string {
  return String(input || '')
    .toLowerCase()
    .replace(HARAKAT, '')
    .replace(/[\u0640\u200B-\u200F\u202A-\u202E]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** unify alef/ya/ta-marbuta so spelling variants cannot dodge the danger list */
function unify(input: string): string {
  return input
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي');
}

/** strip diacritics and invisible marks; unify alef/ya/ta-marbuta so spelling variants match */
export function normalize(input: string): string {
  return unify(stripMarks(input));
}

// verbatim from pump-redflags-v2
const SAFE =
  /حمل\s*(ال)?[أا]ثقال|حمل\s*ثقيل|أحمال|احمال|حمل\s*(الدمبل|البار|الحديد)|كبد\s*(ال)?(فراخ|دجاج|بقر|غنم|جاموس|مشوي|مسلوق|بالفرن)|كبدة|كبده|كلاوي|كلى\s*(مشوي|مشوية|بالفرن|محشي)|فيها\s*كلى|صدر\s*(فراخ|دجاج)|صدور|تمرين\s*الصدر|الضغط\s*(في\s*الشغل|النفسي)|سكر\s*(أبيض|بني|في\s*الشاي|زيادة)/g;

// verbatim from pump-redflags-v2
const RED: string[] = [
  /* ---- الموجود حالياً (ما تشيلهوش) ---- */
  'ألم في الصدر', 'الم في الصدر', 'وجع في الصدر', 'ضيق نفس', 'ضيق في النفس', 'مش قادر أتنفس',
  'إغماء', 'اغماء', 'فقدت الوعي', 'تشنجات', 'دم في البراز', 'دم في البول', 'قيء مستمر', 'ترجيع مستمر',
  'جفاف شديد', 'سكر عالي', 'سكر منخفض', 'غيبوبة', 'أنسولين', 'انسولين', 'حامل', 'حمل', 'كلى', 'كبد',
  'فشل كلوي', 'قلب', 'جلطة', 'سرطان', 'كيميائي', 'غسيل كلوي', 'عملية جراحية', 'جراحة',
  'فقدان وزن غير مبرر', 'نحافة شديدة', 'أنوريكسيا', 'بوليميا', 'ستيرويد', 'منشطات', 'هرمون نمو', 'حبوب تخسيس',
  /* ---- دوخة ---- */
  'دوخة', 'دوخه', 'بدوخ', 'دايخ', 'دوار', 'دايرة الدنيا', 'هأغمى', 'هغمى', 'هغيب عن الوعي', 'عيني غمّت',
  /* ---- سكري ---- */
  'سكري', 'مرض السكر', 'سكر الدم', 'سكر الحمل', 'مريض سكر', 'السكر عندي', 'سكر مرتفع',
  /* ---- ضغط ---- */
  'ضغط الدم', 'الضغط عندي', 'ضغطي', 'الضغط واطي', 'الضغط عالي', 'الضغط مرتفع', 'الضغط منخفض', 'ضغط عالي', 'ضغط واطي',
  /* ---- تنفس ---- */
  'كتمة', 'نفسي بيتقطع', 'مش قادر أخد نفسي', 'نفسي واقف', 'ضغط على صدري',
  /* ---- صدر وقلب ---- */
  'صدري', 'في الصدر', 'خفقان', 'نبضي', 'دقات القلب',
  /* ---- دم ---- */
  'بترجع دم', 'بترجّع دم', 'ترجيع دم', 'دم مع البراز', 'دم في القيء',
  /* ---- حمل ورضاعة ---- */
  'مرضعة', 'رضاعة', 'بترضع',
  /* ---- كلى ---- */
  'حصوة', 'حصوة في الكلى',
  /* ---- عمليات ---- */
  'عملت عملية', 'بعد عملية', 'عملية من كام يوم', 'عملية قيصرية',
  /* ---- هبوط وزن غير مبرر ---- */
  'باخس بسرعة', 'وزني بينزل', 'بخس من غير سبب', 'باخس من غير', 'نزلت وزن كتير من غير',
  /* ---- اضطراب أكل ---- */
  'شراهة', 'بترجع بعد الأكل', 'برمي الأكل', 'بترجّع الأكل', 'قرف من الأكل', 'مش قادر آكل',
  'بترجع بعد الأكل عمدا', 'بترجع بعد الأكل عمدًا', 'بترجّع بعد الأكل', 'بترجّع الأكل بعد', 'بترجّع بعد الأكل عمدًا',
  /* ---- أنيميا وغدة ---- */
  'أنيميا', 'انيميا', 'فقر دم', 'الغدة', 'الغدة الدرقية',
  /* ---- أورام وعلاج ---- */
  'كيماوي', 'علاج إشعاعي',
  /* ---- أعراض عامة ---- */
  'انتفاخ', 'تورم', 'ورم', 'حرارة عالية', 'سخونية', 'حمى', 'وجع مستمر', 'ألم مستمر', 'مش بيروح',
];

const AR = '\u0600-\u06FF';

function arRegex(word: string): RegExp {
  const esc = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
  return new RegExp(`(^|[^${AR}])(?:ال|لل|و|ب|ل|ف)?${esc}(?:ي|ه|ك|ها)?(?![${AR}])`);
}

// keywords go through the same normalisation as the text, otherwise a shadda or an
// alef written as أ in the list never matches the stripped question.
const RED_RX: RegExp[] = RED.map((w) => arRegex(normalize(w)));

function prep(text: string): string {
  // exceptions first, on real spelling (they are written with ى/ة), then unify letters
  return unify(stripMarks(text).replace(SAFE, ' '));
}

/** which list fired: the reply has to be in the language the member wrote */
export function redLang(text: string): 'ar' | 'en' | null {
  if (redMatchEn(text)) return 'en';
  const s = prep(text);
  return RED_RX.some((rx) => rx.test(s)) ? 'ar' : null;
}

/** true when the message contains a danger flag that must be answered without a model call */
export function redHit(text: string): boolean {
  return redLang(text) !== null;
}

/** which flag fired (server logs only; never sent to the phone) */
export function redMatch(text: string): string | null {
  const en = redMatchEn(text);
  if (en) return en;
  const s = prep(text);
  for (const rx of RED_RX) {
    const m = s.match(rx);
    if (m) return m[0].trim();
  }
  return null;
}

export const RED_COUNT = RED.length + RED_EN_SRC.length;
