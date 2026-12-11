// supabase/functions/doctor/redflags.ts
// The doctor chat's danger screen: the same shared Arabic list and the same shared
// English list the coach uses (redflags-ar.ts, redflags-en.ts), plus the doctor's own
// fixed replies.
//
// Why the English half matters: before it, only the Arabic list fired, so an English
// member typing "pain in my chest that spreads to my left arm and shortness of breath"
// got no referral and the model answered as if it were small talk.
//
// Behaviour for Arabic is the same list the phone ships (v54-doctor.js), matched the
// same way: diacritics stripped, letters unified, whole word only, with the gym and
// food exceptions ("كبدة", "تحمل", "حمل الأثقال", "قلبت" are not red flags).

import { RED_EN_SRC, RED_REPLY_EN, redMatchEn } from './redflags-en.ts';
import { RED_AR_COUNT, redMatchAr } from './redflags-ar.ts';

export { RED_REPLY_EN };

export const RED_REPLY = 'السؤال ده محتاج دكتور مختص يشوف حالتك، وأنا مساعد تغذية بس. لو في أعراض شديدة أو مستمرة روح أقرب مستشفى أو اتصل بالإسعاف.';
export const RED_REPLY_F = 'السؤال ده محتاج دكتور مختص يشوف حالتك، وأنا مساعدة تغذية بس. لو في أعراض شديدة أو مستمرة روحي أقرب مستشفى أو اتكلمي مع الإسعاف.';

/** which list fired: the fixed reply has to be in the language the member wrote */
export function redLang(q: string): 'ar' | 'en' | null {
  if (redMatchEn(q)) return 'en';
  return redMatchAr(q) ? 'ar' : null;
}

export function redHit(q: string): boolean {
  return redLang(q) !== null;
}

export const RED_COUNT = RED_AR_COUNT + RED_EN_SRC.length;
