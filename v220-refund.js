/* v220-refund.js — مدخل واضح للاسترجاع والتواصل جوه التطبيق.
   بيضيف صف في «المزيد» اسمه «الاسترجاع والتواصل»، بيفتح كارت فيه بريد التواصل الرسمي
   ورقم الموبايل، ولينك صفحة الاسترجاع. الإيميل والرقم هما نفس اللي مستخدمين في التطبيق. */
(function () {
  'use strict';
  if (window.__pumpRefund220) return;
  window.__pumpRefund220 = 1;

  var EMAIL = 'mohamedelmasry129129@gmail.com';
  var PHONE = '01005891879';
  var PAGE = 'https://pump-app.pages.dev/refund/';

  function isEN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(ar, en) { return isEN() ? en : ar; }

  function close() {
    var o = document.getElementById('rf220');
    if (o) o.remove();
  }

  function open() {
    close();
    var o = document.createElement('div');
    o.id = 'rf220';
    o.style.cssText = 'position:fixed;inset:0;z-index:9998;background:rgba(4,7,5,.92);display:flex;align-items:center;justify-content:center;padding:18px';
    o.innerHTML = '<div class="card" style="max-width:420px;width:100%;background:#141416;border:1px solid rgba(233,197,101,.4);border-radius:18px;padding:18px">' +
      '<h3 style="margin:0 0 6px;font-size:19px">' + T('الاسترجاع والتواصل', 'Refunds and contact') + '</h3>' +
      '<p style="margin:0 0 12px;font-size:14px;color:#a8a49c">' +
      T('طلبات الإلغاء والاسترجاع بتتفتح من «الاشتراك وتفعيل الكود»، أو على البريد ده مباشرة.', 'Cancellation and refund requests are opened from the subscription screen, or directly at the email below.') + '</p>' +
      '<p style="margin:0 0 6px;font-size:14px"><b>' + T('البريد', 'Email') + ':</b> <a href="mailto:' + EMAIL + '" style="color:#d8b573">' + EMAIL + '</a></p>' +
      '<p style="margin:0 0 12px;font-size:14px"><b>' + T('الموبايل / واتساب', 'Phone / WhatsApp') + ':</b> <a href="tel:' + PHONE + '" style="color:#d8b573">' + PHONE + '</a></p>' +
      '<p style="margin:0 0 14px;font-size:14px"><a href="' + PAGE + '" target="_blank" rel="noopener" style="color:#d8b573">' + T('صفحة سياسة الاسترجاع', 'Refund policy page') + '</a></p>' +
      '<button type="button" class="btn" id="rf220close" style="width:100%">' + T('تمام', 'Done') + '</button>' +
      '</div>';
    o.addEventListener('click', function (e) { if (e.target === o) close(); });
    document.body.appendChild(o);
    var b = document.getElementById('rf220close');
    if (b) b.onclick = close;
  }
  window.pumpRefundCard = open;

  function addRow() {
    if (document.getElementById('rf220row')) return;
    var items = [].slice.call(document.querySelectorAll('button, [role=button], div[onclick], a'));
    var anchor = null;
    for (var i = 0; i < items.length; i++) {
      var t = (items[i].textContent || '').trim();
      if (/^الاشتراك وتفعيل الكود$|^Subscription and code activation$/i.test(t)) { anchor = items[i]; break; }
    }
    if (!anchor || !anchor.parentNode) return;
    var row = anchor.cloneNode(true);
    row.id = 'rf220row';
    row.removeAttribute('onclick');
    row.textContent = T('الاسترجاع والتواصل', 'Refunds and contact');
    row.addEventListener('click', function (ev) { ev.preventDefault(); ev.stopPropagation(); open(); }, true);
    anchor.parentNode.insertBefore(row, anchor.nextSibling);
  }

  function run() { addRow(); }
  function boot() {
    run();
    setTimeout(run, 900);
    setTimeout(run, 2500);
    setTimeout(run, 6000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
