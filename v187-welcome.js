/* v187-welcome.js — short welcome strip on the paywall: 3 shots + one value line + trial button. */
(function () {
  if (window.__pumpWelcome187) return; window.__pumpWelcome187 = 1;
  var CSS = '.w187{background:linear-gradient(180deg,rgba(233,197,101,.10),rgba(233,197,101,.03));'
    + 'border:1px solid rgba(233,197,101,.32);border-radius:18px;padding:14px;margin:0 0 14px;text-align:center}'
    + '.w187 .w187s{display:flex;gap:8px;justify-content:center;margin:0 0 12px}'
    + '.w187 .w187s img{width:31%;height:auto;border-radius:12px;border:1px solid rgba(255,255,255,.12);'
    + 'box-shadow:0 10px 24px rgba(0,0,0,.45);display:block;object-fit:cover;object-position:top}'
    + '.w187 p{margin:0 0 12px;font-size:14.5px;line-height:1.7;color:#E7E3D6;font-weight:600}'
    + '.w187 button{width:100%;height:50px;border:0;border-radius:14px;font-family:inherit;font-weight:800;font-size:15.5px;'
    + 'color:#150f05;cursor:pointer;background:linear-gradient(180deg,#ffeeb0,#ecc96b 44%,#c99f45);'
    + 'box-shadow:0 14px 30px rgba(233,197,101,.22)}'
    + '.w187 button:active{transform:scale(.99)}';
  function css() { var s = document.createElement('style'); s.id = 'w187css'; s.textContent = CSS; (document.head || document.documentElement).appendChild(s); }
  function html() {
    var en = (typeof LANG !== 'undefined' && LANG === 'en');
    return '<div class="w187"><div class="w187s">'
      + '<img src="img/w1.jpg?v=187" alt=""><img src="img/w2.jpg?v=187" alt=""><img src="img/w3.jpg?v=187" alt="">'
      + '</div><p>' + (en ? 'A food and training plan built around your body, adjusted with you every week.'
        : 'خطة أكل وتمرين على مقاس جسمك، وبتتعدّل معاك كل أسبوع.')
      + '</p><button type="button" onclick="pumpTrialStart()">' + (en ? 'Try 3 days free' : 'جرّب 3 أيام مجانًا') + '</button></div>';
  }
  function hideBar() {
    var bar = document.getElementById('trialbar');
    if (!bar) return;
    var onPaywall = false;
    var pws = document.querySelectorAll('.paywall');
    for (var i = 0; i < pws.length; i++) if (pws[i].querySelector('.w187') && pws[i].getBoundingClientRect().height > 60) onPaywall = true;
    bar.style.display = onPaywall ? 'none' : '';
  }
  function ensure() {
    var pws = document.querySelectorAll('.paywall');
    for (var i = 0; i < pws.length; i++) {
      var pw = pws[i];
      if (pw.getBoundingClientRect().height < 60) continue;
      if (pw.querySelector('.w187')) continue;
      if (!pw.firstElementChild) continue;
      var wrap = document.createElement('div');
      wrap.innerHTML = html();
      pw.insertBefore(wrap.firstChild, pw.firstChild);
    }
    hideBar();
  }
  function boot() {
    css(); ensure();
    setTimeout(ensure, 700); setTimeout(ensure, 1800);
    try { new MutationObserver(function () { if (!document.querySelector('.w187')) ensure(); else hideBar(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
