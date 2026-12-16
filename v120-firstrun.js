/* v120-firstrun.js — أول حاجة المستخدم الجديد يشوفها: كارت واحد بيقول له يعمل إيه (إضافة بس)
   بيظهر على الرئيسية طول ما مفيش خطة، وبيندرج لوحده بعد ما يجاوب الأسئلة. */
(function () {
  if (window.__pumpFirstRun120) return; window.__pumpFirstRun120 = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function t(ar, en) { return EN() ? en : ar; }
  var ID = 'pfr120';
  function build() {
    var hero = document.querySelector('header.hero');
    if (!hero) return;
    var body = document.body ? (document.body.textContent || '') : '';
    var noPlan = body.indexOf('Your plan appears after 6 questions') > -1 || body.indexOf('خطتك بتظهر بعد ٦ أسئلة') > -1;
    var cur = document.getElementById(ID);
    /* كارت واحد بس: الكارت القديم (id=zero) بيتخفي طول ما كارت v120 ظاهر،
       ويرجع تاني لو الخطة اتسجلت والكارت ده اتشال. */
    var zero = document.getElementById('zero');
    if (!noPlan) {
      if (cur && cur.parentNode) cur.parentNode.removeChild(cur);
      if (zero && zero.style.display === 'none') zero.style.display = '';
      return;
    }
    if (zero && zero.style.display !== 'none') zero.style.display = 'none';
    if (cur) return;
    var card = document.createElement('div');
    card.id = ID;
    card.style.cssText = 'margin:12px 14px 0;padding:16px;border-radius:18px;background:linear-gradient(160deg,#1b1708,#0f0f0f);border:1px solid rgba(212,175,55,.45)';
    card.innerHTML = '<div style="font-size:11px;letter-spacing:.10em;color:#d4af37;font-weight:800">' + t('ابدأ من هنا', 'START HERE') + '</div>'
      + '<div style="font-size:19px;font-weight:800;color:#fff;margin:7px 0 5px;line-height:1.35">' + t('جاوب ٦ أسئلة وخطتك تبقى جاهزة', 'Answer 6 questions and your plan is ready') + '</div>'
      + '<div style="font-size:13px;color:#b9b9b9;line-height:1.55">' + t('وزنك، هدفك، ومستواك. أقل من دقيقة.', 'Your weight, your goal, your level. Under a minute.') + '</div>'
      + '<button id="pfr120b" style="margin-top:13px;width:100%;padding:14px;border:0;border-radius:14px;background:#d4af37;color:#0b0b0b;font-weight:800;font-size:15px;font-family:inherit">' + t('يلا نبدأ', 'Let us start') + '</button>';
    hero.parentNode.insertBefore(card, hero.nextSibling);
    var b = document.getElementById('pfr120b');
    if (b) b.addEventListener('click', function () {
      try {
        if (typeof window.pumpOnbStart === 'function') window.pumpOnbStart();
        else if (typeof window.pumpOnbOpen === 'function') window.pumpOnbOpen();
      } catch (e) {}
    });
  }
  function boot() {
    build();
    var n = 0, iv = setInterval(function () { build(); if (++n > 24) clearInterval(iv); }, 500);
    document.addEventListener('click', function () { setTimeout(build, 300); }, true);
    try { document.addEventListener('pump:lang', function () { setTimeout(function () { var c = document.getElementById(ID); if (c && c.parentNode) c.parentNode.removeChild(c); build(); }, 80); }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
