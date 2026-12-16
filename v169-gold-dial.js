/* v169-gold-dial.js — تهدية الذهبي (طلب محمد 3:33 م: «انت زودت الدهبي اوي»)
   1) صورة الرئيسية: فلتر دفء طبيعي بدل الغسل الذهبي (sepia أقل بكتير، تشبع طبيعي)،
      وطبقة الذهب soft-light بقت أهدى بكتير، وإضاءة الـ veil الذهبية اتخفّضت.
   2) الواجهة: الذهبي بقى للزرار الأساسي والعناوين المهمة بس. الأزرار التانية واللستات
      بقت رمادي/أبيض. مفيش أي عنصر اتشال، ولا أي وظيفة اتغيرت — لون بس. */
(function () {
  'use strict';
  if (window.__pumpGoldDial) return; window.__pumpGoldDial = 1;

  var CSS = [
    /* ---------- 1) صورة الرئيسية: لونها الطبيعي، مفيش ذهبي خالص ---------- */
    '#intro .in-bg img{filter:none!important}',
    '#intro .in-bg:after{content:none!important;background:none!important;display:none!important}',
    '#intro .in-veil{background:'
      + 'radial-gradient(120% 90% at 50% 45%,rgba(0,0,0,0) 46%,rgba(0,0,0,.42) 100%),'
      + 'linear-gradient(to top,#040705 0%,rgba(4,7,5,.94) 22%,rgba(4,7,5,.58) 44%,rgba(4,7,5,.10) 64%,rgba(4,7,5,.70) 100%)!important}',

    /* ---------- 2) كروت الإضافات: الذهبي للزرار الأساسي بس ---------- */
    /* أزرار ثانوية (حفظ ملاحظة، احسب، وقف...) بقت رمادي هادي */
    '#pmpSup .spBtn.spStop{background:rgba(255,255,255,.06)!important;color:#e8e3d5!important;border:1px solid rgba(255,255,255,.16)!important}',
    '#pmpBF .bfBtn{background:rgba(255,255,255,.07)!important;color:#e8e3d5!important;border:1px solid rgba(255,255,255,.18)!important}',
    '#pxBr .brBtn.stop{background:rgba(255,255,255,.06)!important;color:#e8e3d5!important;border:1px solid rgba(255,255,255,.16)!important}',
    '.snRow button{background:rgba(255,255,255,.06)!important;color:#e8e3d5!important;border:1px solid rgba(255,255,255,.18)!important}',
    '#pxMerge button{background:rgba(255,255,255,.06)!important;color:#e8e3d5!important;border:1px solid rgba(255,255,255,.18)!important}',

    /* العناوين الصغيرة والأرقام المهمة تفضل كريمي مش ذهبي */
    '#pmpBF .bfOut b{color:#f0ead9!important}',
    '.snList b,.stList b,.nhBox .nhRow b{color:#f0ead9!important}',
    '#pxHealth .hbox b{color:#e8e3d5!important}',
    '#pxHealth .hdisc{color:#d9c99a!important;background:rgba(255,255,255,.04)!important;border-color:rgba(255,255,255,.14)!important}',

    /* شيبس الوسم: المختار يفضل واضح بس مش ذهبي صارخ */
    '.stRow button.on{background:rgba(255,255,255,.12)!important;border-color:rgba(255,255,255,.42)!important;color:#f0ead9!important}',
    /* شيبس التنفّس والاستشفاء: نفس المنطق */
    '#pxBr .brLbl{color:#e8e3d5!important}',
    '#pmpRec .rcSt{color:#cfc8ba!important}'
  ].join('\n');

  function apply() {
    var s = document.getElementById('v169gold');
    if (!s) {
      s = document.createElement('style');
      s.id = 'v169gold';
      s.textContent = CSS;
    } else if (s.parentNode) {
      s.parentNode.removeChild(s);
    }
    document.head.appendChild(s); // آخر ستايل فبيكسب
  }

  function boot() {
    apply();
    [300, 900, 1800, 3200].forEach(function (t) { setTimeout(apply, t); });
  }
  if (document.readyState === 'complete') boot();
  else window.addEventListener('load', boot);
})();
