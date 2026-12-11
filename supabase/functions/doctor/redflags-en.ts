// supabase/functions/coach/redflags-en.ts
// English danger flags for the coach and the doctor chat.
//
// This file is copied verbatim to supabase/functions/doctor/redflags-en.ts.
// The two copies must stay identical (the test suite compares them), because each
// Edge Function is deployed from its own folder and cannot import across folders.
//
// Why it exists: the Arabic list was the only one that fired. An English member
// typing "chest pain radiating to my left arm and shortness of breath" got no
// referral, so the model answered the message as if it were small talk.
//
// Matching: the text is lowercased, curly apostrophes are straightened, and each
// pattern is anchored on word edges ((?:^|[^a-z0-9]) ... (?![a-z0-9])) so "jaw" does
// not fire inside "jawline" and "arm" does not fire inside "army".
// SAFE_EN removes the gym and food phrases that would otherwise look dangerous:
// "chest day", "chest press", "heart rate", "chicken liver", "kidney beans".

export const RED_EN_SRC: string[] = [
  /* ---- chest / heart ---- */
  'chest\\s+pain',
  'pain\\s+in\\s+(my\\s+|the\\s+)?chest',
  'chest\\s+(hurts|hurting|tightness|tight|pressure|heaviness)',
  '(tightness|pressure|heaviness)\\s+(in|on)\\s+(my\\s+|the\\s+)?chest',
  'heart\\s+(attack|failure|disease|condition|problem|surgery)',
  'radiat(e|es|ing)\\s+(to|into|towards?)\\s+(my\\s+|the\\s+)?(left\\s+|right\\s+)?(arm|jaw|neck|shoulder|back)',
  '(left|right)\\s+arm\\s+pain',
  /* ---- breathing ---- */
  'short(ness)?\\s+of\\s+breath',
  '(can\'?t|cannot|can\\s+not|unable\\s+to)\\s+(breathe|breath)',
  '(difficulty|trouble)\\s+breathing',
  'catch\\s+(my|her|his)\\s+breath',
  /* ---- fainting / consciousness ---- */
  'faint(ing|ed|ness)?',
  'pass(ed|ing)?\\s+out',
  'black(ed|ing)?\\s+out',
  'unconscious|unresponsive',
  'coma|comatose',
  'seizure|convulsion',
  /* ---- numbness / jaw ---- */
  '(numb|numbness|tingling|pins\\s+and\\s+needles)[a-z\\s]{0,24}(arm|hand|jaw|face|fingers)',
  '(arm|hand|jaw|face|fingers)[a-z\\s]{0,24}(numb|numbness|tingling|pins\\s+and\\s+needles)',
  'jaw\\s+(pain|hurts|tightness|tight|locking|clicks\\s+with\\s+pain)',
  'pain\\s+in\\s+(my\\s+|the\\s+)?jaw',
  /* ---- bleeding / swallowing / allergy ---- */
  'cough(ing)?\\s+(up\\s+)?blood',
  'blood\\s+in\\s+(my\\s+|the\\s+)?(stool|poop|urine|pee|vomit|throw\\s*up|spit)',
  'vomit(ing)?\\s+blood',
  '(can\'?t|cannot|unable\\s+to)\\s+swallow',
  'anaphyla|severe\\s+allergic',
  'suicid',
  /* ---- the conditions the Arabic list already sends to a doctor ---- */
  'diabet(es|ic)',
  'insulin',
  '(high|low)\\s+blood\\s+sugar',
  'hypoglyc|hyperglyc',
  'kidney\\s+(disease|failure|stone|stones|problem|transplant|dialysis)',
  'liver\\s+(disease|failure|problem|transplant|cirrhosis)',
  'dialysis',
  'cancer|chemo(therapy)?|tumou?r',
  'pregnan(t|cy)',
  '(had|have|need|needs|scheduled|after)\\s+(a\\s+|an\\s+)?(surgery|operation)',
  'post[-\\s]?surgery',
  'anorexi(a|a\\s+nervosa)|bulimi(a|c)',
  'steroid|anabolic|growth\\s+hormone|clenbuterol|dianabol|trenbolone|testosterone\\s+cycle',
  'unexplained\\s+weight\\s+loss|weight\\s+loss\\s+for\\s+no\\s+reason',
  'severe\\s+dehydration|severely\\s+dehydrated',
];

/** gym and food phrases that must not read as danger */
export const SAFE_EN =
  /(chicken|beef|lamb|calf|turkey|goat|duck)\s+liver|liver\s+(and|with|onions|dish)|kidney\s+beans?|heart\s+rate|resting\s+heart|heart\s+healthy|healthy\s+heart|chest\s+(day|press|presses|presses|fly|flies|flye|flyes|workout|training|exercise|muscle|muscles|sore|soreness|gains|growth|pump)|jaw\s+line|jawline|faint\s+(line|light|smell|sound|memory)/g;

/** English referral, used when the flag that fired was an English one */
export const RED_REPLY_EN =
  'This needs a doctor to look at it. I only give general nutrition and training advice. ' +
  'If the symptoms are severe or getting worse, go to the nearest hospital or call your local emergency number.';

/** lowercase, straighten apostrophes and dashes, collapse spaces */
export function prepEn(input: string): string {
  return String(input || '')
    .toLowerCase()
    .replace(/[\u2018\u2019\u02BC\u0060\u00B4]/g, "'")
    .replace(/[\u2010-\u2015]/g, '-')
    .replace(/[\u200B-\u200F\u202A-\u202E]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

const RX: RegExp[] = RED_EN_SRC.map(
  (src) => new RegExp(`(?:^|[^a-z0-9])(?:${src})(?![a-z0-9])`),
);

/** the English flag that fired, or null */
export function redMatchEn(text: string): string | null {
  const s = prepEn(text).replace(SAFE_EN, ' ');
  for (const rx of RX) {
    const m = s.match(rx);
    if (m) return m[0].trim();
  }
  return null;
}

export function redHitEn(text: string): boolean {
  return redMatchEn(text) !== null;
}

export const RED_EN_COUNT = RED_EN_SRC.length;
