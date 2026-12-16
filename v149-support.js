/* v149-support.js — زرار واتساب للدعم + الإيميل (بند 7 في قايمة محمد)
   الرقم والإيميل هما اللي منشورين في التطبيق نفسه في سياسة الخصوصية، مش رقم مخترع.
   الكارت في «المزيد» (#v4): واتساب برسالة جاهزة، اتصال، وإيميل. روابط سوشيال: مفيش
   لحد ما محمد يقول عنده إيه. إضافة بس. */
(function () {
  'use strict';
  if (window.__pumpSupport) return; window.__pumpSupport = 1;

  var WA = '201005891879';          /* الرقم اللي في سياسة الخصوصية جوه التطبيق */
  var PHONE = '01005891879';
  var MAIL = 'mohamedelmasry129129@gmail.com';

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }

  var CSS = ''
    + '#pmpSup{margin:0 0 12px!important;padding:14px 14px 12px!important}'
    + '#pmpSup .pmpSupH{font-size:15px;font-weight:900;color:#f0ead9;margin:0 0 2px}'
    + '#pmpSup .rdSupRow{display:flex;gap:8px;margin:10px 0 0;flex-wrap:wrap}'
    + '#pmpSup .rdSupRow a{flex:1 1 30%;min-width:104px;display:flex;align-items:center;justify-content:center;gap:7px;'
    + 'padding:13px 10px;border-radius:13px;text-decoration:none;font-size:13.5px;font-weight:800;text-align:center}'
    + '#pmpSup a.wa{background:rgba(37,211,102,.14);border:1px solid rgba(37,211,102,.45);color:#5fd98a}'
    + '#pmpSup a.tel{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.12);color:#dcd7ca}'
    + '#pmpSup a.mail{background:rgba(226,178,78,.10);border:1px solid rgba(226,178,78,.34);color:#e2b24e}'
    + '#pmpSup .rdSupNote{font-size:11.5px;line-height:1.7;color:#8d8d8d;margin:10px 0 0}';

  function css() {
    if (document.getElementById('pmpSupCss')) return;
    var s = document.createElement('style');
    s.id = 'pmpSupCss'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function waHref() {
    var msg = T('أهلاً، محتاج مساعدة في تطبيق بمب.', 'Hi, I need help with the Pump app.');
    return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
  }

  function card() {
    /* مش details.acc: التطبيق في وضع الإنجليزي بيستبدل أول اتنين details.acc في #v4 بنصوصه
       (v100-en-clean)، فالكارت بتاعنا لازم يكون div بكارد كلاس مختلف عشان ما يتمسحش. */
    var d = document.createElement('div');
    d.id = 'pmpSup';
    d.className = 'card pmpSupCard';
    d.setAttribute('data-pmp', '1');
    d.innerHTML = '<div class="pmpSupH">' + T('تواصل معانا', 'Contact us') + '</div>'
      + '<p class="rdSupNote">' + T('أسرع طريقة واتساب — بنرد في نفس اليوم.', 'WhatsApp is fastest. We answer the same day.') + '</p>'
      + '<div class="rdSupRow">'
      + '<a class="wa" href="' + waHref() + '" target="_blank" rel="noopener">' + T('واتساب', 'WhatsApp') + '</a>'
      + '<a class="tel" href="tel:' + PHONE + '">' + T('اتصال', 'Call') + '</a>'
      + '<a class="mail" href="mailto:' + MAIL + '?subject=' + encodeURIComponent(T('مساعدة في بمب', 'Pump support')) + '">' + T('إيميل', 'Email') + '</a>'
      + '</div>'
      + '<p class="rdSupNote">' + T('واتساب: ', 'WhatsApp: ') + '<span dir="ltr">' + PHONE + '</span> · ' + MAIL + '</p>';
    return d;
  }

  function mount() {
    css();
    var v4 = document.getElementById('v4');
    if (!v4) return;
    var d = document.getElementById('pmpSup');
    if (!d) { d = card(); v4.insertBefore(d, v4.firstElementChild || null); return; }
    if (v4.firstElementChild !== d) v4.insertBefore(d, v4.firstElementChild || null);
  }

  function boot() {
    mount();
    var n = 0;
    var iv = setInterval(function () { n++; mount(); if (n > 120) clearInterval(iv); }, 500);
    document.addEventListener('click', function () { setTimeout(mount, 400); }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
