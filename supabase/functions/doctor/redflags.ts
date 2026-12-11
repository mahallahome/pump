// supabase/functions/doctor/redflags.ts
// The doctor chat's danger screen, lifted out of index.ts so the tests can import it
// without Deno. Behaviour for Arabic is unchanged: same list, same whole-word match,
// same exceptions ("كبدة", "تحمل", "حمل الأثقال", "قلبت" are not red flags).
//
// The English half comes from ./redflags-en.ts, the same file the coach uses.
// Before this, only the Arabic list fired: an English member typing "chest pain
// radiating to my left arm and shortness of breath" got no referral at all.

import { RED_EN_SRC, RED_REPLY_EN, redMatchEn } from './redflags-en.ts';

export { RED_REPLY_EN };

export const RED = [
  'ألم في الصدر', 'الم في الصدر', 'وجع في الصدر', 'ضيق نفس', 'ضيق في النفس', 'مش قادر أتنفس',
  'إغماء', 'اغماء', 'فقدت الوعي', 'تشنجات', 'دم في البراز', 'دم في البول', 'قيء مستمر',
  'ترجيع مستمر', 'جفاف شديد', 'سكر عالي', 'سكر منخفض', 'غيبوبة', 'أنسولين', 'انسولين',
  'حامل', 'حمل', 'كلى', 'كبد', 'فشل كلوي', 'قلب', 'جلطة', 'سرطان', 'كيميائي', 'غسيل كلوي',
  'عملية جراحية', 'جراحة', 'فقدان وزن غير مبرر', 'نحافة شديدة', 'أنوريكسيا', 'بوليميا',
  'ستيرويد', 'منشطات', 'هرمون نمو', 'حبوب تخسيس',
  /* the same five emergency groups the English list carries, in the phrasings
     Egyptians actually type (the bare "ألم في الصدر" never matched "ألم في صدري") */
  'ألم في صدري', 'الم في صدري', 'وجع في صدري', 'ضغط في صدري', 'ثقل في صدري',
  'ضيق نفسي', 'بيضيق نفسي', 'مش قادر أتنفس', 'مش قادرة أتنفس', 'مش قادر اتنفس',
  'هأغمى', 'هغمى', 'هغيب عن الوعي', 'فقدان الوعي', 'دوخة شديدة',
  'تنميل في دراعي', 'دراعي مخدر', 'دراعي بيتنم', 'خدر في دراعي', 'تنميل في إيدي',
  'ألم في فكي', 'وجع في فكي', 'فكي بيوجعني', 'ألم في الفك', 'وجع في الفك',
];

export const RED_REPLY = 'السؤال ده محتاج دكتور مختص يشوف حالتك، وأنا مساعد تغذية بس. لو في أعراض شديدة أو مستمرة روح أقرب مستشفى أو اتصل بالإسعاف.';
export const RED_REPLY_F = 'السؤال ده محتاج دكتور مختص يشوف حالتك، وأنا مساعدة تغذية بس. لو في أعراض شديدة أو مستمرة روحي أقرب مستشفى أو اتكلمي مع الإسعاف.';

const AR = '\u0600-\u06FF';
/* the same exceptions the coach uses: food and gym phrases that contain a danger
   word. Needed more since the letters are normalised below, which made كبدة look
   like كبد + ه. */
const SAFE = /حمل\s*(ال)?[أا]ثقال|حمل\s*ثقيل|أحمال|احمال|حمل\s*(الدمبل|البار|الحديد)|كبد\s*(ال)?(فراخ|دجاج|بقر|غنم|جاموس|مشوي|مسلوق|بالفرن)|كبدة|كبده|كلاوي|كلى\s*(مشوي|مشوية|بالفرن|محشي)|فيها\s*كلى|صدر\s*(فراخ|دجاج)|صدور|تمرين\s*الصدر|الضغط\s*(في\s*الشغل|النفسي)|سكر\s*(أبيض|بني|في\s*الشاي|زيادة)/g;

/** drop diacritics and unify alef/ya/ta-marbuta, so "ألم" and "الم" and "صدري"/"صدرى"
    are one word. Applied to the question and to the keywords alike. */
function normalize(input: string): string {
  return String(input || '')
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0670]/g, '')
    .replace(/[\u0640\u200B-\u200F\u202A-\u202E]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
}

const RED_RX = RED.map((k) => {
  const e = normalize(k).replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
  return new RegExp(`(^|[^${AR}])(?:ال|لل|و|ب|ل|ف)?${e}(?:ي|ه|ك|ها)?(?![${AR}])`);
});

/** which list fired: the fixed reply has to be in the language the member wrote */
export function redLang(q: string): 'ar' | 'en' | null {
  if (redMatchEn(q)) return 'en';
  const s = normalize(String(q || '').replace(SAFE, ' '));
  return RED_RX.some((r) => r.test(s)) ? 'ar' : null;
}

// whole-word match so "كبدة", "تحمل", "حمل الأثقال" or "قلبت" are not red flags
export function redHit(q: string): boolean {
  return redLang(q) !== null;
}

export const RED_COUNT = RED.length + RED_EN_SRC.length;
