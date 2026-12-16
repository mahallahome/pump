/* v166-health-safe.js — «صحتك» النسخة الآمنة (بند البرامج الصحية في قايمة المقارنة)
   نصائح عامة معروفة عن الحركة مع السكر والضغط وآلام الضهر + تنبيه واضح إنها مش خطة علاج
   وإحالة للطبيب + علامات خطر لازم معاها دكتور فورًا. مفيش أي أرقام دواء ولا جرعات ولا
   بروتوكولات تمرين لحالة مرضية. إضافة بس. */
(function () {
  'use strict';
  if (window.__pumpHealthSafe) return; window.__pumpHealthSafe = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }

  var CARDS = [
    {
      h: ['السكر', 'Diabetes'],
      pts: [
        ['المشي الخفيف بعد الأكل بيساعد جسمك ينظّم السكر.', 'A light walk after a meal helps your body handle blood sugar.'],
        ['لو بتاخد إنسولين أو أدوية بتقلل السكر، اسأل طبيبك عن قياس السكر قبل وبعد التمرين.', 'If you take insulin or medicine that lowers blood sugar, ask your doctor about checking it before and after training.'],
        ['خد حاجة سكرية معاك في الجيم (عصير أو تمر) لو السكر عندك بينزل.', 'Carry something sweet (juice or dates) if your sugar tends to drop.']
      ]
    },
    {
      h: ['الضغط', 'Blood pressure'],
      pts: [
        ['التمرين الهوائي المعتدل والمشي بينظّم الضغط مع الوقت.', 'Moderate cardio and walking help bring blood pressure down over time.'],
        ['متحبسش نفسك تحت وزن تقيل، وده بيطلع الضغط لحظيًا.', 'Do not hold your breath under a heavy weight — it spikes pressure.'],
        ['لو الضغط عندك ١٨٠/١٢٠ أو أعلى، ده ارتفاع خطر: متتمرنش النهارده واتصل بالإسعاف فورًا.', 'If your reading is 180/120 or higher that is a crisis: do not train today and call an ambulance now.']
      ]
    },
    {
      h: ['آلام الضهر', 'Back pain'],
      pts: [
        ['الحركة الخفيفة وتمارين الكور أحسن من الراحة الكاملة في معظم آلام الضهر.', 'Light movement and core work beat full rest for most back pain.'],
        ['ابدأ بأوزان خفيفة ومسافة حركة مريحة، وزوّد بالتدريج.', 'Start light with a comfortable range, and add slowly.'],
        ['لو في تنميل أو ضعف في الرجل أو مشكلة في التحكم في البول، كلم دكتور فورًا.', 'If you have numbness, leg weakness, or trouble controlling your bladder, see a doctor right away.']
      ]
    }
  ];

  var CSS = ''
    + '#pxHealth{margin:12px 0 0!important;padding:14px!important}'
    + '#pxHealth .hh{font-size:15px;font-weight:900;color:#f0ead9;margin:0 0 8px}'
    + '#pxHealth .hbox{border:1px solid rgba(255,255,255,.1);border-radius:13px;padding:12px;margin:0 0 10px}'
    + '#pxHealth .hbox b{display:block;font-size:13.5px;color:#e2b24e;margin:0 0 6px}'
    + '#pxHealth .hbox span{display:block;font-size:12.5px;color:#cfc8ba;line-height:1.8;margin:0 0 6px;padding-inline-start:14px;position:relative}'
    + '#pxHealth .hbox span:before{content:"•";position:absolute;inset-inline-start:0;color:#8d8d8d}'
    + '#pxHealth .hdisc{font-size:11.5px;color:#e2b24e;background:rgba(226,178,78,.1);border:1px solid rgba(226,178,78,.35);'
    + 'border-radius:12px;padding:11px;line-height:1.8;margin:0}';

  function css() {
    if (document.getElementById('pxHealthCss')) return;
    var s = document.createElement('style'); s.id = 'pxHealthCss'; s.textContent = CSS; document.head.appendChild(s);
  }

  function card() {
    var d = document.createElement('div');
    d.id = 'pxHealth'; d.className = 'card'; d.setAttribute('data-pmp', '1');
    var body = CARDS.map(function (c) {
      return '<div class="hbox"><b>' + T(c.h[0], c.h[1]) + '</b>' + c.pts.map(function (p) {
        return '<span>' + T(p[0], p[1]) + '</span>';
      }).join('') + '</div>';
    }).join('');
    d.innerHTML = '<div class="hh">' + T('صحتك — نصايح عامة', 'Your health — general guidance') + '</div>'
      + body
      + '<p class="hdisc">' + T('دي معلومات عامة عن الحركة، مش خطة علاج ولا بديل عن طبيبك. لو عندك حالة مزمنة أو بتاخد دوا، اسأل طبيبك قبل ما تبدأ أو تغيّر تمرينك. ولو حسّيت بألم في الصدر أو ضيق نفس أو دوخة، وقّف فورًا وكلم طبيب.', 'This is general information about movement, not a treatment plan and not a substitute for your doctor. If you have a chronic condition or take medicine, ask your doctor before starting or changing your training. If you feel chest pain, shortness of breath or dizziness, stop and call a doctor.') + '</p>';
    return d;
  }

  function mount() {
    css();
    var v3 = document.getElementById('v3');
    if (!v3) return;
    if (document.getElementById('pxHealth')) return;
    var box = card();
    v3.insertBefore(box, v3.firstElementChild || null);
  }

  function boot() {
    mount();
    var n = 0;
    var iv = setInterval(function () { n++; mount(); if (n > 240) clearInterval(iv); }, 700);
    document.addEventListener('click', function () { setTimeout(mount, 400); }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
