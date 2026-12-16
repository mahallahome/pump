/* v53-figfix.js — حماية رسومات التمارين: لو بيانات الحركة ناقصة، الرسم بيطلع بإحداثيات
   NaN وبيبقى مكان فارغ. هنا بنستبدله بشكل ثابت سليم (وضع الوقوف) بدل ما يفضل مكسور. */
(function () {
  'use strict';

  /* وضع وقوف بسيط بنفس مقاس الرسومات (viewBox 0 0 140 156) وبنفس ألوان التطبيق */
  var FB =
    '<ellipse cx="70" cy="143" rx="46" ry="4" fill="var(--ink)" opacity=".1"></ellipse>' +
    '<rect x="6" y="140" width="128" height="3.4" rx="1.7" fill="var(--line)"></rect>' +
    '<circle cx="70" cy="30" r="12" fill="#e9e9e6" stroke="var(--ink)" stroke-width="1.6"></circle>' +
    '<line x1="70" y1="44" x2="70" y2="88" stroke="var(--ink)" stroke-width="9" stroke-linecap="round"></line>' +
    '<line x1="70" y1="52" x2="52" y2="76" stroke="#42505c" stroke-width="7" stroke-linecap="round"></line>' +
    '<line x1="70" y1="52" x2="88" y2="76" stroke="#42505c" stroke-width="7" stroke-linecap="round"></line>' +
    '<line x1="70" y1="88" x2="60" y2="118" stroke="#7b8793" stroke-width="7" stroke-linecap="round"></line>' +
    '<line x1="70" y1="88" x2="80" y2="118" stroke="#7b8793" stroke-width="7" stroke-linecap="round"></line>' +
    '<line x1="60" y1="118" x2="58" y2="140" stroke="#7b8793" stroke-width="5" stroke-linecap="round"></line>' +
    '<line x1="80" y1="118" x2="82" y2="140" stroke="#7b8793" stroke-width="5" stroke-linecap="round"></line>';

  var SCOPE = '#exg, #wex, #lwv, #lib, #exlib';

  function bad(svg) { return /NaN/.test(svg.innerHTML); }

  function fix(root) {
    var host = root && root.querySelectorAll ? root : document;
    var list;
    try { list = host.querySelectorAll(SCOPE + ' svg'); } catch (e) { list = document.querySelectorAll('svg'); }
    var n = 0;
    [].slice.call(list).forEach(function (s) {
      if (s.__fb) return;
      if (!bad(s)) return;
      s.classList.remove('lz');      /* امنع حلقة الحركة إن كانت بتعيد الرسم الغلط */
      s.innerHTML = FB;
      s.__fb = 1;
      s.setAttribute('data-fallback', '1');
      n++;
    });
    return n;
  }

  /* غلّف دوال الرسم المعروفة */
  ['exDraw2', 'exDraw', 'wkDraw', 'libDraw', 'zEx'].forEach(function (fn) {
    var o = window[fn];
    if (typeof o !== 'function' || o.__wrapped) return;
    var w = function () {
      var r = o.apply(this, arguments);
      try { fix(); } catch (e) { }
      return r;
    };
    w.__wrapped = 1;
    try { window[fn] = w; } catch (e) { }
  });

  /* شبكة أمان: أي رسم جديد يظهر بعد كده */
  function scan() { try { fix(); } catch (e) { } }
  if (document.readyState !== 'loading') scan();
  document.addEventListener('DOMContentLoaded', scan);
  setTimeout(scan, 300); setTimeout(scan, 1200); setTimeout(scan, 3000);
  try {
    var mo = new MutationObserver(function () { clearTimeout(scan._t); scan._t = setTimeout(scan, 120); });
    mo.observe(document.body, { childList: true, subtree: true });
  } catch (e) { }
  window.figFix = fix;
})();
