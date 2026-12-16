/* v337-assist-chat.js — زرار «شوف الاقتراحات» بيفتح شاشة «مساعد التمرين الذكي» (#v19) اللي
   مكنش فيها خانة كتابة، فالعضو اللي بيدخل من هناك مكنش يقدر يكتب. هنا بننقل نفس كارت الشات
   (#ckWrap بنفس #ckIn و#ckSend) لشاشة v19 لما تكون مفتوحة، ونرجّعه لمكانه لما تقفل —
   فالمحادثة نفسها بتفضل شغالة ومكمّلة في الاتنين. */
(function () {
  'use strict';
  if (window.__pump337) return; window.__pump337 = 1;
  var home = null;
  function place() {
    var wrap = document.getElementById('ckWrap');
    var v19 = document.getElementById('v19');
    if (!wrap || !v19) return;
    if (!home || !home.isConnected) home = wrap.parentElement;
    var on = !v19.classList.contains('hide') && v19.getClientRects().length > 0;
    if (on) {
      if (wrap.parentElement !== v19) {
        var anchor = v19.querySelector('.ascard') || v19.firstElementChild;
        if (anchor && anchor.parentElement === v19) v19.insertBefore(wrap, anchor.nextSibling);
        else v19.appendChild(wrap);
      }
    } else if (home && wrap.parentElement !== home) {
      home.appendChild(wrap);
    }
  }
  setInterval(place, 600);
  document.addEventListener('click', function () { setTimeout(place, 250); setTimeout(place, 900); }, true);
})();
