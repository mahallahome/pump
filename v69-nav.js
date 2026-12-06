/* v69-nav.js — usability: five tabs, bigger touch targets, no bottom-bar overlap.
   Coach and Doctor move into the "More" sheet; nothing is removed from the app. */
(function () {
  'use strict';
  if (document.getElementById('v69css')) return;

  var CSS = ''
    + '#bnav{display:grid!important;grid-template-columns:repeat(5,1fr)!important;gap:0!important}'
    + '#bnav #b5,#bnav #b8{display:none!important}'
    + '#bnav button{min-height:56px;padding:5px 2px 6px!important;display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:3px}'
    + '#bnav button svg{width:24px!important;height:24px!important}'
    + '#bnav button span{font-size:11.5px!important;line-height:1.1}'
    + 'main{padding-bottom:calc(96px + env(safe-area-inset-bottom,0px))!important}'
    + '.btn{min-height:52px}'
    + '#bsheet button{min-height:52px!important;font-size:15px!important}'
    + '#bsheet{top:auto!important;bottom:calc(72px + env(safe-area-inset-bottom,0px))!important;'
    + 'max-height:calc(100vh - 170px)!important;overflow-y:auto!important;overscroll-behavior:contain;'
    + 'border-radius:20px 20px 0 0;padding-bottom:14px}';

  var st = document.createElement('style');
  st.id = 'v69css';
  st.textContent = CSS;
  document.head.appendChild(st);

  /* Coach and Doctor stay reachable from the More sheet */
  var sheet = document.getElementById('bsheet');
  if (sheet && !document.getElementById('bsCoach')) {
    var mk = function (id, en, ar, call) {
      var b = document.createElement('button');
      b.id = id;
      b.setAttribute('data-en', en);
      b.textContent = ar;
      b.onclick = function () {
        try { (0, eval)(call + ';bMore(1)'); } catch (e) { try { (0, eval)(call); } catch (e2) {} }
        setTimeout(markMore, 30);
      };
      return b;
    };
    var coach = mk('bsCoach', 'My coach', 'مدربي', 'tab(5)');
    var doc = mk('bsDoctor', 'Doctor', 'دكتور', 'tab(8)');
    sheet.insertBefore(doc, sheet.firstChild);
    sheet.insertBefore(coach, sheet.firstChild);

    var EN = false;
    try { EN = (typeof LANG !== 'undefined' && LANG === 'en'); } catch (e) {}
    if (EN) { coach.textContent = 'My coach'; doc.textContent = 'Doctor'; }
  }

  /* when one of those two screens is open, light up "More" instead of a hidden tab */
  function markMore() {
    try {
      var open = ['v5', 'v8'].some(function (id) {
        var el = document.getElementById(id);
        return el && getComputedStyle(el).display !== 'none';
      });
      if (!open) return;
      var bm = document.getElementById('bm');
      if (!bm) return;
      [].forEach.call(document.querySelectorAll('#bnav button'), function (b) { b.classList.remove('on'); });
      bm.classList.add('on');
    } catch (e) {}
  }
  var mo = new MutationObserver(function () { markMore(); });
  try { mo.observe(document.body, { attributes: true, subtree: true, attributeFilter: ['class', 'style'] }); } catch (e) {}
})();
