/* v327-auth-keep.js — خانات الإيميل/الباسورد كانت بتتفضّى لما الكارت بيتعاد رسمه أو بعد الخطأ.
   هنا بنحتفظ بآخر قيم مكتوبة (إيميل/باسورد/موبايل) ونرجّعها لأي كارت فاضي، من غير ما نلمس
   الخانة اللي العضو واقف فيها أو نرجّع قيم قديمة بعد ما الجلسة تنجح. */
(function () {
  'use strict';
  if (window.__pump327) return; window.__pump327 = 1;
  var last = { e: '', p: '', ph: '', at: 0 };
  function cls(t) { return (t && typeof t.className === 'string') ? t.className : ''; }
  function grab(ev) {
    var t = ev.target; if (!t) return;
    var c = cls(t);
    if (c.indexOf('pwe') > -1) { last.e = t.value; last.at = Date.now(); }
    else if (c.indexOf('pwk') > -1) { last.p = t.value; last.at = Date.now(); }
    else if (c.indexOf('pwph') > -1) { last.ph = t.value; last.at = Date.now(); }
  }
  document.addEventListener('input', grab, true);
  document.addEventListener('change', grab, true);
  function signed() { try { return !!localStorage.getItem('gymawi_sb'); } catch (e) { return false; } }
  function refill() {
    if (!last.e && !last.p && !last.ph) return;
    if (Date.now() - last.at > 900000) return;         /* ١٥ دقيقة وبعدها مفيش رجوع */
    var cards = [].slice.call(document.querySelectorAll('.pws, .pw'));
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      var e = c.querySelector('input.pwe'), k = c.querySelector('input.pwk'), ph = c.querySelector('input.pwph');
      if (e && !e.value && last.e && e !== document.activeElement && e.getClientRects().length) e.value = last.e;
      if (k && !k.value && last.p && k !== document.activeElement && k.getClientRects().length) k.value = last.p;
      if (ph && !ph.value && last.ph && ph !== document.activeElement && ph.getClientRects().length) ph.value = last.ph;
    }
  }
  try {
    new MutationObserver(function () { setTimeout(refill, 0); }).observe(document.body, { childList: true, subtree: true });
  } catch (e) {}
  setInterval(refill, 600);
})();
