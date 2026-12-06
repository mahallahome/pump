# دكتور غذائي — النشر (Supabase Edge Function + Gemini)

الملفات:
- `supabase/functions/doctor/index.ts` — الفانكشن اللي بتتكلم مع Gemini. المفتاح هنا بس.
- `supabase/migrations/20261204_doctor_usage.sql` — عدّاد الرسايل (برو 10/يوم، تجربة 2، وسقف يومي للتطبيق كله 2000).
- `v54-doctor.js` + ستايل `#ndbox` في `index.html` — واجهة الشات في تاب «دكتور غذائي».

## خطوات النشر (مرة واحدة)

1. مفتاح Gemini: من Google AI Studio (بحساب جوجل بتاع التطبيق) → Create API key.
   المفتاح مبيتبعتش في الشات ولا يتكتب في الريبو. يتسجل كـ secret:
   ```
   supabase login
   supabase link --project-ref gipkthnbydelqnfwpjao
   supabase secrets set GEMINI_API_KEY=...
   ```
   (لو المفتاح جاي من صاحب التطبيق، بيتم استلامه عن طريق فورم الـ vault مش الشات.)

2. جداول العدّاد:
   ```
   supabase db push        # أو نفّذ ملف الميجريشن من SQL editor
   ```

3. نشر الفانكشن:
   ```
   supabase functions deploy doctor
   ```

4. اختبار سريع (بتوكن مستخدم برو حقيقي):
   ```
   curl -sS -D- -X POST "https://gipkthnbydelqnfwpjao.supabase.co/functions/v1/doctor" \
     -H "Authorization: Bearer <USER_JWT>" \
     -H "apikey: <PUBLISHABLE_KEY>" \
     -H "Content-Type: application/json" \
     -d '{"q":"أكل إيه بعد التمرين؟","ctx":{"sex":"m","age":25,"w":75,"h":175,"goal":"bulk","t":{"cal":3020,"pro":150}}}'
   ```
   المتوقع: 200 + نص عربي بيرجع بالتدريج + هيدر `X-Doc-Remaining`.
   غير برو → 402 `{"error":"pro"}`. خلص الحد → 402 `{"error":"limit"}`.

## متغيرات اختيارية
- `GEMINI_MODEL` (افتراضي `gemini-3.5-flash`، والاحتياطي `GEMINI_FALLBACK_MODEL` = `gemini-3.5-flash-lite`)
- `DOCTOR_PRO_DAILY` (افتراضي 10) / `DOCTOR_TRIAL_DAILY` (2) / `DOCTOR_GLOBAL_DAILY` (2000)

## التكلفة
رسالة واحدة ≈ 1450 توكن دخل + 250 خروج. على Gemini 3.8 Flash المدفوع ($0.75/$3.75 لكل مليون)
يعني ≈ $0.002 للرسالة. 10 رسايل/يوم لمشترك برو ≈ $0.31 في الشهر مقابل 199 جنيه.

## ملاحظات أمان
- مفيش نص رسالة بيتخزن في الداتابيز. الجدول فيه (user_id, day, n) بس.
- `doctor_consume` ممنوع على anon و authenticated، مسموح لـ service_role بس.
- علامات الخطر بتترد من غير ما تروح للموديل (توفير + أمان)، والسيرفر بيفحصها تاني حتى لو الكلاينت عدّاها.
- لو المفتاح اتسرب: اعمل مفتاح جديد من AI Studio وحدّث الـ secret. مفيش نسخة في التطبيق تتغير.
