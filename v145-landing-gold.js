/* v145-landing-gold.js — معالجة ذهبية أقوى وأقرب للطبيعي لصورة اللاندينج (اللاندينج بس)
   السبب الأصلي: v71-theme-b (جوّه bundle-2، بيتحمّل بعد window.load من شغل البيرف في بيلد 88)
   بيغلب فلاتر v77 بـ !important، فالصورة بقت saturate(.55) brightness(.66) والـ in-veil
   فقد الـ radial الذهبي. الملف ده بيتحمّل آخر حاجة وبيعيد تطبيق المعالجة.
   التعديل (بيلد 146): محمد شاف نسخة 145 وقال «بقت أوفر» — فالاتنين اتخفّضوا لمكان في النص بين
   144 و 145: دفء أقل في الفلتر، وطبقة الذهب soft-light أهدى، وإضاءة الـ veil أقل. */
(function () {
  'use strict';
  var CSS = [
    '#intro .in-bg{position:relative}',
    '#intro .in-bg img{filter:sepia(.32) saturate(1.5) hue-rotate(-6deg) brightness(1.03) contrast(1.05)!important}',
    '#intro .in-bg:after{content:"";position:absolute;inset:0;pointer-events:none;'
      + 'background:linear-gradient(195deg,rgba(255,216,130,.24),rgba(233,197,101,.10) 46%,rgba(150,100,20,.14));'
      + 'mix-blend-mode:soft-light}',
    '#intro .in-veil{background:'
      + 'radial-gradient(120% 90% at 50% 45%,rgba(0,0,0,0) 46%,rgba(0,0,0,.38) 100%),'
      + 'radial-gradient(90% 36% at 50% 104%,rgba(233,197,101,.34),rgba(233,197,101,0) 72%),'
      + 'radial-gradient(78% 48% at 50% 22%,rgba(240,200,110,.16),rgba(233,197,101,0) 74%),'
      + 'linear-gradient(to top,#040705 0%,rgba(4,7,5,.94) 22%,rgba(4,7,5,.55) 44%,rgba(4,7,5,.06) 64%,rgba(4,7,5,.68) 100%)!important}'
  ].join('\n');

  function apply() {
    var s = document.getElementById('v145gold');
    if (!s) {
      s = document.createElement('style');
      s.id = 'v145gold';
      s.textContent = CSS;
    } else if (s.parentNode) {
      s.parentNode.removeChild(s);
    }
    document.head.appendChild(s); // آخر ستايل، فبيكسب
  }

  function boot() {
    apply();
    [300, 900, 1800, 3200].forEach(function (t) { setTimeout(apply, t); });
  }
  if (document.readyState === 'complete') boot();
  else window.addEventListener('load', boot);
})();
