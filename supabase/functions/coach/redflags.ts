// supabase/functions/coach/redflags.ts
// The coach's danger screen: the shared Arabic list plus the shared English list.
// The two lists live in redflags-ar.ts and redflags-en.ts, and the doctor uses the
// same two files, so the coach and the doctor can never disagree about what is danger.

import { RED_EN_SRC, RED_REPLY_EN, redMatchEn } from './redflags-en.ts';
import { RED_AR_COUNT, redMatchAr } from './redflags-ar.ts';

export { RED_REPLY_EN };

export const RED_REPLY =
  'السؤال ده محتاج دكتور مختص يشوف حالتك، وأنا مدرب تمرين وتغذية بس. ' +
  'لو في أعراض شديدة أو مستمرة، اتوجه لأقرب مستشفى أو كلم الإسعاف.';

/** which list fired: the reply has to be in the language the member wrote */
export function redLang(text: string): 'ar' | 'en' | null {
  if (redMatchEn(text)) return 'en';
  return redMatchAr(text) ? 'ar' : null;
}

/** true when the message contains a danger flag that must be answered without a model call */
export function redHit(text: string): boolean {
  return redLang(text) !== null;
}

/** which flag fired (server logs only; never sent to the phone) */
export function redMatch(text: string): string | null {
  return redMatchEn(text) ?? redMatchAr(text);
}

export const RED_COUNT = RED_AR_COUNT + RED_EN_SRC.length;
