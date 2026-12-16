/* v341-check-ui.js — صناديق الاختيار في شاشة «التنبيهات» كانت بتطلع مربع أبيض فاضي (شكل
   المتصفح الافتراضي) مش متظبط مع الشاشة. هنا بنرسمها بشكل التطبيق: خلفية داكنة وحدود ذهبية،
   ولما تتحدد تبقى ذهبية بعلامة صح داكنة. */
(function () {
  'use strict';
  if (window.__pump341) return; window.__pump341 = 1;
  var s = document.createElement('style');
  s.id = 'pump341check';
  s.textContent = [
    '#v18 input[type=checkbox],#v18 input#remW,#v18 input#remB{',
    '-webkit-appearance:none;appearance:none;width:22px!important;height:22px!important;',
    'min-width:22px!important;max-width:22px!important;min-height:22px!important;max-height:22px!important;',
    'border-radius:7px!important;border:1.5px solid rgba(226,195,125,.55)!important;background:#101a16!important;',
    'position:relative;margin:0;flex:0 0 22px!important;cursor:pointer;box-sizing:border-box;',
    'transition:background .15s,border-color .15s}',
    '#v18 input[type=checkbox]:checked,#v18 input#remW:checked,#v18 input#remB:checked{',
    'background:linear-gradient(180deg,#e2c37d,#c9a455)!important;border-color:#c9a455!important}',
    '#v18 input[type=checkbox]:checked::after,#v18 input#remW:checked::after,#v18 input#remB:checked::after{',
    "content:'';position:absolute;left:6px;top:2px;width:6px;height:11px;",
    'border:solid #0b1020!important;border-width:0 2.5px 2.5px 0!important;transform:rotate(45deg)}',
    '#v18 input[type=checkbox]:focus-visible,#remW:focus-visible,#remB:focus-visible{outline:2px solid rgba(226,195,125,.6);outline-offset:2px}'
  ].join('');
  (document.head || document.documentElement).appendChild(s);
})();
