/* v296-neterr.js — رسالة واضحة لو الشبكة وقعت وقت الدخول أو إنشاء الحساب.
   pwMsg الأصلية بتدوّر على .pwm جوه كارت .pws، ولو مش موجود بترمي استثناء
   والزر بيسكت. هنا بنضمن إن الرسالة تظهر في أي حالة. */
(function () {
  if (window.__pump296) return; window.__pump296 = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function cardOf(el) { try { return (el && el.closest && el.closest('.pws')) || null; } catch (e) { return null; } }
  function visible(el) { try { return !!(el && el.getClientRects && el.getClientRects().length); } catch (e) { return false; } }
  function visibleCard(el) {
    var c = cardOf(el);
    if (visible(c)) return c;
    var all = [].slice.call(document.querySelectorAll('.pws'));
    for (var i = all.length - 1; i >= 0; i--) { if (visible(all[i]) && all[i].querySelector('input.pwk')) return all[i]; }
    return c || document.body;
  }
  function show(el, text) {
    var card = visibleCard(el);
    var box = null;
    try { box = card.querySelector('.pwm'); } catch (e) {}
    if (!box) {
      box = document.createElement('div');
      box.className = 'pwm note';
      box.setAttribute('role', 'alert');
      box.style.cssText = 'margin:9px 0 0;padding:10px 12px;border-radius:11px;background:#2a1512;border:1px solid rgba(224,98,74,.55);color:#f4f2e8;font-size:13px;line-height:1.7;font-weight:700;text-align:start';
      var host = card.querySelector('.row') || card.lastElementChild || card;
      if (host && host.parentElement) host.parentElement.insertBefore(box, host.nextSibling);
      else card.appendChild(box);
    }
    box.textContent = text;
    box.style.display = 'block';
  }
  window.pwNetErr = function (el) {
    var t = EN()
      ? "Can't reach the server — check your connection and try again."
      : 'مش قادر أوصل للسيرفر — اتأكد من النت وجرّب تاني.';
    show(el, t);
    try { if (typeof pwMsg === 'function' && pwMsg !== window.pwNetErr) pwMsg(el, t); } catch (e) {}
    return t;
  };
  var o = window.pwMsg;
  if (typeof o === 'function' && !o.__v296) {
    var w = function (el, t, ok) { try { return o.apply(this, arguments); } catch (e) { show(el, t); } };
    w.__v296 = 1; window.pwMsg = w;
  }
})();
