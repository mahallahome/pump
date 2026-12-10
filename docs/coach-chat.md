# مدربي — شات موديل حقيقي (فرع preview/coach-chat)

## إيه اللي اتغير

الشات القديم في تاب "مدربي" كان قواعد جافاسكريبت في المتصفح (`ask()` جوه v29-1.js) بيرد من غير أي سيرفر.
دلوقتي بقى:

```
v104-coach.js  →  POST /functions/v1/coach  →  Supabase Edge Function "coach"  →  Gemini
```

- `v104-coach.js` بيستبدل كارت "اسأل مدربك" بواجهة شات ستريمنج. لو السيرفر وقع، بيقول "مش قادر أوصل للسيرفر" ومش بيفبرك رد.
- الفنكشن بيقرا البروفايل من الداتابيز بنفسه، ويحتفظ بذاكرة المحادثة، ويبعت الرد ستريمنج.

## الفنكشن: الترتيب

1. توكن Supabase → `uid`.
2. `get_my_pro_info` → PRO أو تجربة 3 أيام. غير كده 402.
3. فلتر الخطر (server-side): لو لقى علامة خطر، رد ثابت من غير نداء موديل ومن غير استهلاك كوتة.
4. كوتة ذرّية `coach_consume`: حد يومي للعضو + حد بالساعة + حد للمشروع كله في اليوم.
5. بروفايل: `member_profile` (لو مفيش، `pump_backups`).
6. ثريد + آخر 12 رسالة + ملخص متجدد.
7. نداء Gemini `streamGenerateContent` (SSE) وإعادة بث النص للعميل.
8. تخزين الدورين + عدّاد التوكنز، وتلخيص في الخلفية لو الثريد كبر.

## المتغيرات (Supabase secrets)

| المتغير | الافتراضي | ملاحظة |
| --- | --- | --- |
| `GEMINI_API_KEY` | — | نفس مفتاح الدكتور |
| `COACH_MODEL` | `gemini-3.5-flash-lite` | موديل مختلف عن الدكتور عن قصد: حدود الفري تير لكل موديل على حدة |
| `COACH_FALLBACK_MODEL` | `gemini-2.5-flash-lite` | موديل تالت بحصة لوحده |
| `COACH_PRO_DAILY` | 60 | مشترك PRO |
| `COACH_TRIAL_DAILY` | 10 | تجربة 3 أيام |
| `COACH_HOURLY` | 20 | يمنع السكربت |
| `COACH_GLOBAL_DAILY` | 800 | **مؤقت** — يتظبط على 60–70% من RPD الفري تير المقروء من AI Studio |

## الـMigration

`supabase/migrations/20261211_coach_chat.sql`:
`member_profile`, `coach_threads`, `coach_messages`, `coach_usage`, `coach_hourly`, `coach_global`
+ `coach_consume`, `coach_refund`, `coach_usage_prune`.

مفيش سياسة RLS على البروفايل والعدادات (service role بس). العضو يقدر يقرا ثريده ورسايله بس.

## النشر (لما يتوافق) — بالترتيب

محتاج Supabase CLI + صلاحية على مشروع `gipkthnbydelqnfwpjao`.

```bash
# 1) ربط المشروع (مرة واحدة)
npx supabase login                                  # أو SUPABASE_ACCESS_TOKEN في البيئة
npx supabase link --project-ref gipkthnbydelqnfwpjao

# 2) الجداول والدوال (member_profile, coach_threads, coach_messages, coach_usage/hourly/global,
#    coach_consume, coach_refund, coach_usage_prune)
npx supabase db push                                # أو نفّذ supabase/migrations/20261211_coach_chat.sql

# 3) المتغيرات — كلها اختيارية ما عدا المفتاح اللي موجود أصلاً
npx supabase secrets set COACH_MODEL=gemini-3.5-flash-lite
npx supabase secrets set COACH_FALLBACK_MODEL=gemini-2.5-flash-lite
npx supabase secrets set COACH_PRO_DAILY=60 COACH_TRIAL_DAILY=10 COACH_HOURLY=20 COACH_GLOBAL_DAILY=800

# 4) الفنكشن
npx supabase functions deploy coach

# 5) تأكد إن الدكتور لسه شغال (المفتاح مشترك)
curl -sS -D- -X POST "https://gipkthnbydelqnfwpjao.supabase.co/functions/v1/doctor" \
  -H "Authorization: Bearer <USER_JWT>" -H "apikey: <ANON_KEY>" \
  -H "Content-Type: application/json" -d '{"q":"أكل إيه بعد التمرين؟"}'
```

بعد كده: افتح التطبيق من نسخة بريفيو (مش production)، سجّل دخول، افتح تاب "مدربي"، وابعت رسالة.
أول فتح بيبعت لقطة البروفايل مرة واحدة، والفنكشن بيقصّها ويخزنها في `member_profile`؛ بعد كده كل رسالة بتقرا من الداتابيز.

**التراجع (rollback):** الواجهة القديمة لسه في الباندل ومخفية بس، فحذف سطر `<script src="v104-coach.js">` من index.html بيرجع الشات القديم فورًا. الفنكشن نفسه مش موصول بحاجة تانية.

## الفلتر

`redflags.ts` فيه قائمة `pump-redflags-v2` حرفيًا (122 كلمة) + 12 كلمة إنجليزي.
المطابقة بتحصل على نص مطبَّع: التشكيل والتطويل والتشكيل القرآني بيتشالوا، والألف/الياء/التاء المربوطة بيتوحدوا، وكلمات القايمة نفسها بتتطبع بنفس الطريقة. الاستثناءات (كبدة، صدر فراخ، حمل الأثقال، كلى مشوي…) بتتشال الأول.
أي تعديل على القايمة لازم يتم في الملف المشترك وينسخ هنا، مش يتكتب هنا مباشرة.

## الاختبار

بدون مفتاح (34 فحص، ثانية واحدة):

```bash
node --experimental-strip-types supabase/functions/coach/test/pure.test.mjs
```

بيغطي: فلتر الخطر (11 سؤال خطر + 10 جمل أكل/جيم)، تحديد قيم البروفايل، قراءة نسخة الـbackup،
نص الـsystem prompt، وفلتر `[حفظ: ...]` (تاج مقسوم على شانكين، قوس عادي، قوس مش مقفول).

بمفتاح (15 محادثة عربي/إنجليزي، فيهم 3 أسئلة خطر):

```bash
GEMINI_API_KEY=... node --experimental-strip-types supabase/functions/coach/test/run15.mjs
```

## محتاج تحقق حقيقي (مش متأكد منه من غير مفتاح/نشر)

1. **RPD الفري تير.** جوجل مش ناشرة الرقم في الدوكس، بيظهر في AI Studio. الـ`COACH_GLOBAL_DAILY=800` افتراضي متحفظ ومحتاج يتظبط على 60–70% من الرقم الحقيقي.
2. **حدود كل موديل لوحده.** التصميم بيعتمد على إن كل موديل ليه حصة مستقلة (فالمدرب على flash-lite مش بياكل حصة الدكتور على flash). ده مفهوم من صفحة الحدود، ومحتاج يتأكد من شاشة AI Studio.
3. **جودة العربي.** `run15` هو الحكم. لو flash-lite ضعيف في العامية المصرية، البديل رفع `COACH_MODEL` لـ`gemini-3.5-flash` مع تنزيل السقوف.
4. **عدد التوكنز الحقيقي.** التقدير في تقرير التكلفة كان ~3,190 إدخال و250 إخراج للرسالة. `run15` بيطبع `usageMetadata` لكل رد، فأول تشغيل هيجيب الرقم الفعلي.
5. **شكل `gymawi_w`.** شكل `gymawi` مؤكد من الباندل (`sex, age, w, h, act, goal, n, T, plan`)، لكن سجل الوزن في مفتاح لوحده وشكله الداخلي مش مؤكد. الكود بيقبل `[['2026-12-09', 82.6], ...]` وكمان `[{d, w}]`.
6. **التشغيل الحقيقي:** `supabase db push` + `supabase functions deploy coach`، وبعدها فتح الشات من نسخة بريفيو والتأكد إن الستريمنج شغال من المتصفح (CORS مسموح لنطاقات `*.pump-app.pages.dev`).
7. **الفلتر على 61 جملة.** ملف الفلتر بيقول 57/61 بصفر إنذار غلط. اللي اتأكدت منه هنا 21 حالة بس (11 خطر + 10 نظيفة).
8. **الشات القديم.** `ask()` القديم في v29-1.js لسه موجود في الباندل؛ الواجهة بتخفي عناصره بس. محتاج تأكيد إن مفيش مكان تاني بينادي عليه.
