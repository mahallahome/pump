/* v293-navfix.js — لو الويزارد مفتوح والزائر دوس على تاب تحت (زي «المزيد»)،
   بنقفل الويزارد وبنفتح القسم اللي طلبه على طول. قبل كده الدوسة كانت بتضيع
   والقسم يفضل مخفي، فالمستخدم الجديد يحس إن «المزيد» مش شغال. */
(function () {
  'use strict';
  if (window.__pumpNavFix) return;
  window.__pumpNavFix = 1;

  function closeWizard() {
    var o = document.getElementById('onb');
    if (!o) return false;
    var on = (o.className || '').split(/\s+/).indexOf('on') > -1;
    if (!on) return false;
    o.className = (o.className || '').replace(/(^|\s)on(?=\s|$)/g, ' ').replace(/\s+/g, ' ').trim();
    try { document.documentElement.style.overflow = ''; } catch (e) {}
    return true;
  }

  document.addEventListener('click', function (e) {
    window.__navFixHits = (window.__navFixHits || 0) + 1;
    var t = e.target && e.target.closest ? e.target.closest('.tabs button[onclick]') : null;
    if (!t) return;
    window.__navFixTab = (t.getAttribute('onclick') || '');
    if (!closeWizard()) return;
    var m = String(t.getAttribute('onclick') || '').match(/tab\(\s*(\d+)\s*\)/);
    if (!m) return;
    e.preventDefault();
    e.stopPropagation();
    var n = parseInt(m[1], 10);
    /* بعد ما الويزارد يقفل، بنستنى تِك عشان أي إعادة رسم منه متلغيش التنقل */
    [60, 250, 700, 1200].forEach(function (ms) {
      setTimeout(function () { try { window.tab(n); } catch (err) {} }, ms);
    });
  }, true);
})();
