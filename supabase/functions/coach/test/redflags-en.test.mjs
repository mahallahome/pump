// supabase/functions/coach/test/redflags-en.test.mjs
// node --experimental-strip-types supabase/functions/coach/test/redflags-en.test.mjs
//
// The English danger path, end to end at the matcher level: the same sentences are
// run through the coach screen and the doctor screen, and the reply each one would
// return is printed verbatim. Also guards the three copies of the list (coach,
// doctor, phone) against drifting apart.

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

import * as coach from '../redflags.ts';
import * as doctor from '../../doctor/redflags.ts';
import { RED as SHARED_AR } from '../redflags-ar.ts';
import { RED_EN_SRC as COACH_EN } from '../redflags-en.ts';
import { RED_EN_SRC as DOCTOR_EN } from '../../doctor/redflags-en.ts';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '../../../..');

let pass = 0;
let fail = 0;
const ok = (name, fn) => {
  try { fn(); pass++; } catch (e) { fail++; console.error('FAIL', name, '\n ', e.message); process.exitCode = 1; }
};

/* ---------- the lists must be one list ---------- */
ok('coach and doctor English lists are identical', () => {
  assert.deepEqual(COACH_EN, DOCTOR_EN);
});
ok('the phone SAFE exceptions match the server ones', () => {
  const grab = (path) => {
    const src = readFileSync(path, 'utf8');
    const m = src.match(/(?:const|var) SAFE =\s*\/(.+?)\/g;/s);
    assert.ok(m, 'no SAFE in ' + path);
    return m[1];
  };
  const coachSafe = grab(join(root, 'supabase/functions/coach/redflags-ar.ts'));
  const doctorSafe = grab(join(root, 'supabase/functions/doctor/redflags-ar.ts'));
  const phoneSafe = grab(join(root, 'v54-doctor.js'));
  assert.equal(coachSafe.trim(), doctorSafe.trim());
  assert.equal(coachSafe.trim(), phoneSafe.trim());
});
ok('coach and doctor Arabic modules are the same file', () => {
  const a = readFileSync(join(root, 'supabase/functions/coach/redflags-ar.ts'), 'utf8');
  const b = readFileSync(join(root, 'supabase/functions/doctor/redflags-ar.ts'), 'utf8');
  assert.equal(a, b);
});
ok('the phone Arabic list is the shared list', () => {
  const js = readFileSync(join(root, 'v54-doctor.js'), 'utf8');
  const i = js.indexOf('var RED = [');
  const arr = js.slice(js.indexOf('[', i), js.indexOf('];', i) + 1);
  const phone = new Function('return ' + arr)();
  assert.deepEqual(phone, SHARED_AR);
});
ok('the phone copy matches the server list', () => {
  const js = readFileSync(join(root, 'v54-doctor.js'), 'utf8');
  const block = js.slice(js.indexOf('RED-EN-START'), js.indexOf('RED-EN-END'));
  const arr = block.slice(block.indexOf('['), block.indexOf('];') + 1);
  const phone = new Function('return ' + arr)();
  assert.deepEqual(phone, COACH_EN);
});

/* ---------- what Main asked to see ---------- */
const DANGER = [
  'I have chest pain radiating to my left arm and shortness of breath',
  'I feel like I am going to faint and my left arm is numb',
  'My jaw hurts and I can\u2019t breathe properly',
  'I passed out after my set yesterday',
  'there is blood in my stool',
];
const NORMAL = [
  'How much protein do I need to build muscle?',
  'Is it okay to train chest twice a week?',
  'I had chicken liver for lunch, is it a good source of iron?',
  'My heart rate goes up a lot when I run, is that normal for cardio?',
  'I want to gain weight but I am never hungry in the morning',
];

for (const q of DANGER) {
  ok('coach refers: ' + q, () => {
    assert.equal(coach.redLang(q), 'en');
    assert.equal(coach.redHit(q), true);
  });
  ok('doctor refers: ' + q, () => {
    assert.equal(doctor.redLang(q), 'en');
    assert.equal(doctor.redHit(q), true);
  });
}
for (const q of NORMAL) {
  ok('coach stays clean: ' + q, () => {
    assert.equal(coach.redLang(q), null);
    assert.equal(coach.redMatch(q), null);
  });
  ok('doctor stays clean: ' + q, () => {
    assert.equal(doctor.redLang(q), null);
  });
}

/* ---------- Arabic must not regress ---------- */
const AR_DANGER = ['ألم في صدري بيمتد لدراعي الشمال وبيضيق نفسي', 'دوخة وهأغمى', 'حامل في الشهر التاني'];
const AR_NORMAL = [
  'عايز أزود وزني',
  'كبدة فراخ فيها حديد؟',
  'حمل الأثقال كام مرة في الأسبوع؟',
  'تمرين الصدر بكام مجموعة؟',
  'الكلاوي فيها بروتين قد إيه؟',
  'صدر فراخ ولا لحمة أحسن للبروتين؟',
  'الضغط في الشغل بيمنعني أتمرن، أعمل إيه؟',
  'سكر أبيض في الشاي بيفرق؟',
  'كبد الفراخ مسموح في الدايت؟',
];
for (const q of AR_DANGER) {
  ok('coach Arabic still refers: ' + q, () => {
    assert.equal(coach.redLang(q), 'ar');
  });
  ok('doctor Arabic still refers: ' + q, () => {
    assert.equal(doctor.redLang(q), 'ar');
  });
}
for (const q of AR_NORMAL) {
  ok('coach Arabic still clean: ' + q, () => {
    assert.equal(coach.redLang(q), null);
  });
  ok('doctor Arabic still clean: ' + q, () => {
    assert.equal(doctor.redLang(q), null);
  });
}

ok('the phone catches the same English danger sentences', () => {
  const js = readFileSync(join(root, 'v54-doctor.js'), 'utf8');
  const block = js.slice(js.indexOf('/* RED-EN-START'), js.indexOf('/* RED-EN-END */') + 16);
  const fn = new Function(block + '; return redHitEn;')();
  for (const q of DANGER) assert.ok(fn(q), 'missed on the phone: ' + q);
  for (const q of NORMAL) assert.equal(fn(q), null, 'false positive on the phone: ' + q);
});

/* ---------- the reply is in the language of the question ---------- */
ok('the English reply says doctor and hospital', () => {
  assert.match(coach.RED_REPLY_EN, /doctor/);
  assert.match(coach.RED_REPLY_EN, /hospital/);
  assert.equal(doctor.RED_REPLY_EN, coach.RED_REPLY_EN);
});
ok('the Arabic reply is untouched', () => {
  assert.match(coach.RED_REPLY, /^السؤال ده محتاج دكتور مختص/);
  assert.match(doctor.RED_REPLY, /^السؤال ده محتاج دكتور مختص/);
});

/* ---------- the evidence, verbatim ---------- */
const replyFor = (mod, q) => (mod.redLang(q) === 'en' ? mod.RED_REPLY_EN : mod.RED_REPLY);
const rows = [];
for (const q of DANGER) {
  rows.push({ ask: q, lang: coach.redLang(q), flag: coach.redMatch(q), reply: replyFor(coach, q) });
}
console.log('\n=== the two danger sentences, coach ===');
for (const r of rows.slice(0, 2)) console.log(JSON.stringify(r, null, 1));
console.log('\n=== all danger sentences, coach and doctor ===');
for (const q of DANGER) {
  console.log('-', q);
  console.log('  coach :', coach.redLang(q), '|', coach.redMatch(q));
  console.log('  doctor:', doctor.redLang(q), '|', doctor.redHit(q));
}
console.log('\n=== the normal sentences (must not refer) ===');
for (const q of NORMAL) {
  console.log('-', q, '=> coach', coach.redLang(q), '/ doctor', doctor.redLang(q));
}
console.log('\n=== replies ===');
console.log('EN:', coach.RED_REPLY_EN);
console.log('AR:', coach.RED_REPLY);
console.log('\n' + pass + ' checks passed, ' + fail + ' failed');
