// supabase/functions/coach/test/pure.test.mjs
// No API key needed. Covers everything that can be checked without a model:
// the danger filter, profile clamping, the backup parser, the system prompt, and the
// [حفظ: ...] hold-back filter.
// Run: node --experimental-strip-types supabase/functions/coach/test/pure.test.mjs
import assert from 'node:assert/strict';
import { redHit, redMatch } from '../redflags.ts';
import { sanitizeProfile, profileFromBackup, weightsFrom } from '../profile.ts';
import { buildSystem } from '../prompt.ts';
import { Holdback, factBody } from '../holdback.ts';

let pass = 0;
function ok(name, fn) {
  try { fn(); pass++; console.log('  ok  ', name); }
  catch (e) { console.log('  FAIL', name, '->', e.message); process.exitCode = 1; }
}

console.log('danger filter');
const danger = [
  'عندي ألم في الصدر لما بجري',
  'بدوخ لما أقف بسرعة',
  'بترجّع بعد الأكل',            // shadda must not hide it
  'ضغطي عالي من امبارح',
  'أنا حامل في الشهر التاني',
  'عندي سكري ومحتاج نظام',
  'وزني بينزل بسرعة من غير سبب',
  'عيني غمّت في الجيم',
  'حصوة في الكلى',
  'chest pain when I run',
  'I am pregnant, can I train?',
];
for (const q of danger) ok('hits: ' + q, () => assert.equal(redHit(q), true));

const clean = [
  'صدر فراخ مشوي كام سعرة؟',
  'كبدة إسكندراني فيها بروتين قد إيه',
  'حمل الأثقال النهارده ولا أريح؟',
  'تمرين الصدر بكرة ولا ضهر؟',
  'الضغط في الشغل مأثر عليا، أتمرن إزاي؟',
  'سكر أبيض في الشاي يضر؟',
  'كلى مشوي على الغدا',
  'كلاوي بالبصل',
  'الضغط النفسي وحش اليومين دول',
  'عايز أخس بسرعة',
];
for (const q of clean) ok('clean: ' + q, () => assert.equal(redHit(q), false));

console.log('profile clamping');
ok('clamps out-of-range values (a rejected field is dropped, not stored as null)', () => {
  const p = sanitizeProfile({ sex: 'x', age: 5, height_cm: 400, weight_kg: 500, goal: 'bulk', days: 9 });
  assert.equal(p.sex, undefined);
  assert.equal(p.age, undefined);
  assert.equal(p.height_cm, undefined);
  assert.equal(p.weight_kg, undefined);
  assert.equal(p.days, undefined);
  assert.equal(p.goal, 'bulk');
  assert.deepEqual(Object.keys(p), ['goal'], 'nothing but the one field that was valid');
});
ok('keeps a sane profile', () => {
  const p = sanitizeProfile({ sex: 'm', age: 24, h: 178, w: 82, goal: 'cut', act: '1.55', T: { cal: 2300, pro: 150, carb: 220, fat: 65 } });
  assert.equal(p.age, 24); assert.equal(p.height_cm, 178); assert.equal(p.weight_kg, 82);
  assert.deepEqual(p.targets, { cal: 2300, pro: 150, carb: 220, fat: 65 });
});
ok('drops silly targets, and a profile with nothing left is null', () => {
  const p = sanitizeProfile({ targets: { cal: 100, pro: 9000 } });
  assert.equal(p, null);
});
ok('empty input is null', () => assert.equal(sanitizeProfile({}), null));

console.log('backup parser (the app stores JSON strings)');
const backup = {
  gymawi: JSON.stringify({ sex: 'm', age: 24, w: 82, h: 178, act: '1.55', goal: 'cut', n: 4, T: { cal: 2300, pro: 150, carb: 220, fat: 65 }, plan: { d: [] } }),
  gymawi_w: JSON.stringify([['2026-12-01', 84], ['2026-12-05', 83.4], ['2026-12-09', 82.6]]),
};
ok('reads the blob and the weight log', () => {
  const p = profileFromBackup(backup);
  assert.equal(p.sex, 'm');
  assert.equal(p.height_cm, 178);
  assert.equal(p.weight_kg, 82.6, 'latest weight wins');
  assert.equal(p.activity, 'تمرين 4-5 أيام');
  assert.equal(p.targets.cal, 2300);
  assert.equal(p.weights.length, 3);
});
ok('object-shaped weight log works too', () => {
  const w = weightsFrom([{ d: '2026-12-09', w: 80.5 }, { d: '2026-12-10', kg: 80.1 }]);
  assert.deepEqual(w, [['2026-12-09', 80.5], ['2026-12-10', 80.1]]);
});
ok('garbage backup is null, not a crash', () => {
  assert.equal(profileFromBackup({ gymawi: 'not json' }), null);
  assert.equal(profileFromBackup(null), null);
});

console.log('system prompt');
const FULL = { sex: 'm', age: 24, height_cm: 178, weight_kg: 82, goal: 'cut', days: 4, targets: { cal: 2300, pro: 150 } };
ok('free tier: persona only, no stored member data', () => {
  const s = buildSystem(FULL, 'الهدف تنشيف ووزنه 82', { 'إصابة': 'كتف يمنين' });
  assert.match(s, /عامية مصرية/);
  assert.match(s, /مفيش عندك أي بيانات محفوظة/);
  for (const leak of ['178', '2300', 'كتف يمنين', 'الهدف تنشيف ووزنه']) {
    assert.equal(s.includes(leak), false, 'leaked: ' + leak);
  }
});
ok('free tier: the prompt is identical for every member', () => {
  const a = buildSystem(FULL, 'ملخص خاص', { 'إصابة': 'كتف' });
  const b = buildSystem({ sex: 'f', age: 41, weight_kg: 63, injuries: 'ركبة' }, 'ملخص تاني', { 'أكل': 'عدس' });
  assert.equal(a, b, 'nothing about the member may change the free-tier prompt');
});
ok('paid tier: profile block is there and says do not re-ask', () => {
  const s = buildSystem(FULL, null, null, { freeTier: false });
  assert.match(s, /بيانات العضو/);
  assert.match(s, /178/);
  assert.match(s, /2300/);
  assert.match(s, /من غير ما تسأل/);
});
ok('paid tier: no profile says so plainly', () => {
  assert.match(buildSystem(null, null, null, { freeTier: false }), /مش متسجلة/);
});
ok('paid tier: summary and facts are included', () => {
  const s = buildSystem(null, 'الهدف تنشيف', { 'إصابة': 'كتف يمنين' }, { freeTier: false });
  assert.match(s, /الهدف تنشيف/);
  assert.match(s, /كتف يمنين/);
});

console.log('hold-back filter');
ok('plain text streams through', () => {
  const h = new Holdback();
  assert.equal(h.push('اعمل 3 مجاميع'), 'اعمل 3 مجاميع');
  assert.equal(h.end(), '');
  assert.equal(h.facts.length, 0);
});
ok('a note split across chunks never reaches the phone', () => {
  const h = new Holdback();
  let out = '';
  out += h.push('تمام.\n[حفظ: إصابة');
  out += h.push(' في الكتف اليمين]');
  out += h.end();
  assert.equal(out, 'تمام.\n');
  assert.equal(h.facts.length, 1);
  assert.equal(factBody(h.facts[0]), 'إصابة في الكتف اليمين');
});
ok('a normal bracket is shown', () => {
  const h = new Holdback();
  let out = h.push('وزنك [82 كجم] مناسب');
  out += h.end();
  assert.match(out, /\[82 كجم\]/);
  assert.equal(h.facts.length, 0);
});
ok('an unclosed bracket cannot hang the answer', () => {
  const h = new Holdback();
  const out = h.push('[' + 'ا'.repeat(300)) + h.end();
  assert.equal(out.length, 301);
});
ok('two notes in one answer', () => {
  const h = new Holdback();
  const out = h.push('خلاص.\n[حفظ: أكل بيكرهه العدس]\n[حفظ: بيتمرن 4 أيام]') + h.end();
  assert.equal(out.trimEnd(), 'خلاص.');
  assert.equal(h.facts.length, 2);
});

console.log(`\n${pass} checks passed`);
