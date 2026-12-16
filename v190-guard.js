/* v190-guard.js — safe calorie floor notice + over-aggressive goal warning. */
(function () {
  if (window.__pumpGuard190) return; window.__pumpGuard190 = 1;
  var CSS = '.w190{margin:0 0 12px;padding:12px 14px;border-radius:14px;font-size:13px;line-height:1.65;font-weight:600;'
    + 'background:rgba(233,197,101,.10);border:1px solid rgba(233,197,101,.38);color:#F3E7C6;display:flex;gap:10px;align-items:flex-start}'
    + '.w190 b{color:#FFE9AE;font-weight:800}'
    + '.w190 button{margin-inline-start:auto;background:none;border:0;color:#B9B6AA;font-family:inherit;font-size:16px;line-height:1;cursor:pointer;padding:0 2px}';
  function en() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function css() { if (document.getElementById('w190css')) return; var s = document.createElement('style'); s.id = 'w190css'; s.textContent = CSS; (document.head || document.documentElement).appendChild(s); }
  function msg() {
    var T = window.T; if (!T || (!T.floorHit && !T.aggr)) return null;
    var parts = [];
    if (T.aggr) parts.push(en() ? '<b>That target is aggressive.</b> Losing 0.5-1% of bodyweight a week is the safe range; faster usually costs muscle and energy.'
      : '<b>الهدف ده مبالغ فيه شوية.</b> الخسارة الآمنة من 0.5% لـ1% من وزنك في الأسبوع؛ الأسرع من كده بيحرق عضل وبيهدّي الطاقة.');
    if (T.floorHit) parts.push(en() ? 'Your target was raised to the safe minimum; we do not go below it.'
      : 'هدف السعرات اترفع للحد الآمن — مش بننزل تحته.');
    return parts.join(' ');
  }
  function ensure() {
    var T = window.T; if (!T) return;
    try { if (localStorage.getItem('pump190hide') === '1') return; } catch (e) {}
    var m = msg(); if (!m) return;
    var host = document.getElementById('v1'); if (!host) return;
    if (host.getBoundingClientRect().height < 40) return;
    if (host.querySelector('.w190')) return;
    var d = document.createElement('div'); d.className = 'w190';
    d.innerHTML = '<div>' + m + '</div><button type="button" aria-label="close">×</button>';
    d.querySelector('button').onclick = function () { try { localStorage.setItem('pump190hide', '1'); } catch (e) {} d.remove(); };
    host.insertBefore(d, host.firstChild);
  }
  function boot() { css(); ensure(); setTimeout(ensure, 1200); setTimeout(ensure, 3000);
    try { new MutationObserver(function () { if (!document.querySelector('.w190')) ensure(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
