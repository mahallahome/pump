/* Pump: one-time notice for people who arrive from the old /gymawy/ address */
(function () {
  if (window.__pumpMoved) return; window.__pumpMoved = 1;
  var q = location.search || '';
  if (!/[?&]moved=1(&|$)/.test(q)) return;
  try { history.replaceState(null, '', location.pathname + q.replace(/([?&])moved=1&?/, '$1').replace(/[?&]$/, '') + location.hash); } catch (e) {}
  var seen = null; try { seen = localStorage.getItem('pump_moved_seen'); } catch (e) {}
  if (seen) return;
  function show() {
    if (!document.body) return setTimeout(show, 200);
    var d = document.createElement('div');
    d.setAttribute('role', 'status');
    d.style.cssText = 'position:fixed;left:12px;right:12px;bottom:96px;z-index:9999;background:var(--card,#1a241f);color:var(--ink,#f3efe3);border:1px solid var(--acc,#e9c565);border-radius:16px;padding:14px 16px;box-shadow:0 12px 30px rgba(0,0,0,.45);font-size:14px;line-height:1.7;text-align:center';
    var lang = (typeof LANG !== 'undefined' && LANG === 'en');
    d.innerHTML = '<b>' + (lang ? 'Pump has a new address' : 'التطبيق اتنقل لرابط جديد ✓') + '</b><br>' +
      (lang ? 'If you added it to your Home Screen, remove the old icon and add it again from this page, once.' : 'لو كنت مثبّته على الشاشة الرئيسية، امسح الأيقونة القديمة وضيفه من الصفحة دي مرة واحدة. بياناتك زي ما هي.') +
      '<br><button type="button" style="margin-top:10px;padding:9px 22px;border-radius:999px;border:0;background:var(--acc,#e9c565);color:#101814;font-weight:800;font-family:inherit">' + (lang ? 'OK' : 'تمام') + '</button>';
    d.querySelector('button').onclick = function () { try { localStorage.setItem('pump_moved_seen', '1'); } catch (e) {} d.remove(); };
    document.body.appendChild(d);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show); else setTimeout(show, 1200);
})();
