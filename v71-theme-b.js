/* v71-theme-b.js — "Athletic dark" identity: near-black surfaces, lime accent, heavy type,
   big touch targets, numbers as the hero. Applies to the whole app (dark theme).
   Nothing here changes behaviour except the approved navigation change (five tabs). */
(function () {
  'use strict';
  if (window.__pumpB) return; window.__pumpB = 1;

  var EN = false;
  try { EN = (typeof LANG !== 'undefined' && LANG === 'en'); } catch (e) {}
  function T(ar, en) { return EN ? en : ar; }

  /* ---------------- palette + components ---------------- */
  var CSS = ''
    /* palette: every surface the app already uses, re-pointed at the B identity */
    + ':root,html[data-theme="dark"],html[data-theme="light"]{'
    + '--bg:#0A0C0B!important;--card:#141917!important;--soft:#1B211E!important;'
    + '--ink:#F2F5F0!important;--mute:#93A198!important;--line:rgba(255,255,255,.09)!important;'
    + '--acc:#C8F751!important;--accfg:#0A0C0B!important;--gold:#C8F751!important;'
    + '--hi:#C8F751!important;--dim:#8A968E!important;color-scheme:dark}'
    + 'html,body{background:#0A0C0B!important;color:#F2F5F0}'
    + 'body{letter-spacing:-.01em}'
    + 'main{max-width:600px!important}'
    + '@media(min-width:1000px){main{max-width:1040px!important}}'

    /* cards */
    + '.card{background:#141917!important;border:1px solid rgba(255,255,255,.09)!important;'
    + 'border-radius:20px!important;padding:18px!important;'
    + 'box-shadow:0 1px 0 rgba(255,255,255,.04) inset,0 24px 46px -34px rgba(0,0,0,.95)!important}'
    + '.card .dh b,.card h2,.card h3{font-weight:900!important;letter-spacing:-.02em}'

    /* buttons: flat lime, black label, big */
    + '.btn{min-height:54px!important;border-radius:14px!important;border:0!important;'
    + 'background:#C8F751!important;color:#0A0C0B!important;font-weight:900!important;'
    + 'font-size:16px!important;box-shadow:0 18px 40px -24px rgba(200,247,81,.85)!important}'
    + '.btn:active{transform:translateY(1px)}'
    + '.btn.sm{min-height:44px!important;font-size:13.5px!important;padding:0 16px!important}'
    + '.btn.ghost,.btn.sec{background:#1B211E!important;color:#F2F5F0!important;'
    + 'box-shadow:none!important;border:1px solid rgba(255,255,255,.12)!important}'

    /* the numbers are the hero */
    + '.rings .rg b,.rg b{font-weight:900!important;letter-spacing:-.03em;font-size:19px!important}'
    + '.rings .rg span,.rg span{font-size:9.5px!important;letter-spacing:.1em;text-transform:uppercase;'
    + 'color:#93A198!important;font-weight:800!important}'
    + '.dash{padding:20px 18px 16px!important}'
    + '.dash>.dh{border-bottom:1px solid rgba(255,255,255,.08)!important;padding-bottom:14px!important}'
    + '.wbtn{border-radius:16px!important;background:#1B211E!important;border:1px solid rgba(255,255,255,.08)!important}'
    + '.wbtn button{background:#C8F751!important;color:#0A0C0B!important;font-weight:900!important}'

    /* muscle cards, chips, tabs inside cards */
    + '.pcard{border-radius:18px!important;background:#1B211E!important;border:1px solid rgba(255,255,255,.08)!important}'
    + '.pcard b{font-weight:900!important}'
    + '.tabs button.on,#pwp button.on{background:#C8F751!important;color:#0A0C0B!important;font-weight:900!important}'

    /* forms */
    + 'input,select,textarea{background:#1B211E!important;border:1px solid rgba(255,255,255,.1)!important;'
    + 'border-radius:14px!important;color:#F2F5F0!important;min-height:48px}'
    + 'input:focus,select:focus,textarea:focus{outline:2px solid rgba(200,247,81,.55)!important;outline-offset:1px}'
    + 'select option{background:#1B211E!important;color:#F2F5F3!important}select option:checked{background:#C8F751!important;color:#0A0C0B!important}'
    + 'summary{font-weight:900}'

    /* trial bar */
    + '#trialbar,.tbar{border-radius:18px!important;background:linear-gradient(120deg,rgba(200,247,81,.16),rgba(200,247,81,.04))!important;'
    + 'border:1px solid rgba(200,247,81,.35)!important;color:#F2F5F0!important;padding:14px!important}'
    + '#trialbar .btn,.tbar .btn{background:#C8F751!important;color:#0A0C0B!important;min-height:42px!important}'

    /* ---------------- first screen ---------------- */
    + '#intro{background:#0A0C0B!important}'
    + '#intro .in-bg img{filter:saturate(.72) contrast(1.14) brightness(.62)!important}'
    + '#intro .in-veil{background:linear-gradient(180deg,rgba(10,12,11,.35) 0%,rgba(10,12,11,.7) 40%,#0A0C0B 78%)!important}'
    + '#intro .in-grain{opacity:.18!important}'
    + '#intro .in-top{padding-top:calc(env(safe-area-inset-top,0px) + 18px)}'
    + '#intro .in-brand span{font-weight:900!important;letter-spacing:-.02em}'
    + '#intro .in-body{justify-content:flex-end!important;padding-bottom:34px}'
    + '#intro .in-kick{display:inline-flex!important;align-items:center;gap:8px;background:rgba(200,247,81,.12)!important;'
    + 'border:1px solid rgba(200,247,81,.45)!important;border-radius:999px!important;padding:8px 15px!important;'
    + 'color:#C8F751!important;font-size:11.5px!important;font-weight:900!important;letter-spacing:.14em!important}'
    + '#intro .in-kick i{display:none!important}'
    + '#intro .in-h{font-weight:900!important;letter-spacing:-.04em!important;line-height:1.02!important;'
    + 'font-size:clamp(40px,11vw,60px)!important;margin-top:18px!important}'
    + '#intro .in-h .gold{color:#C8F751!important;background:none!important;-webkit-background-clip:border-box!important;background-clip:border-box!important;-webkit-text-fill-color:#C8F751!important}'
    + '#intro .in-p{color:#B9C4BC!important;font-size:15.5px!important;line-height:1.7!important;max-width:34ch!important;margin-top:14px!important}'
    + '#intro .in-cta{width:100%!important;min-width:0!important;justify-content:center!important;gap:10px!important;'
    + 'margin-top:22px!important;padding:0 22px!important;height:60px!important;border-radius:16px!important;'
    + 'background:#C8F751!important;color:#0A0C0B!important;font-weight:900!important;font-size:17px!important;'
    + 'box-shadow:0 24px 50px -26px rgba(200,247,81,.95)!important;border:0!important}'
    + '#intro .in-cta svg{display:none!important}'
    + '#intro .in-foot{margin-top:16px!important;font-size:11.5px!important;color:#8A968E!important;letter-spacing:.04em}'
    + '#bstat{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:18px;width:100%}'
    + '#bstat div{background:rgba(20,25,23,.86);border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:12px 8px;text-align:center}'
    + '#bstat b{display:block;font-size:19px;font-weight:900;letter-spacing:-.03em;color:#F2F5F0}'
    + '#bstat span{font-size:10px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;color:#93A198}'
    + '@media(min-width:900px){'
    + '#intro .in-body{max-width:640px}'
    + '#intro .in-h{font-size:70px!important}'
    + '#intro .in-cta{width:auto!important;min-width:260px!important;align-self:flex-start!important}'
    + '#bstat{max-width:520px}'
    + '}'

    /* ---------------- ready-meals entry + screen ---------------- */
    + '#rmBtn .rmb{border-radius:18px!important;border:1px solid rgba(200,247,81,.4)!important;'
    + 'background:linear-gradient(120deg,rgba(200,247,81,.14),rgba(20,25,23,.9) 62%)!important}'
    + '#rmBtn .rmb b{font-weight:900!important}'
    + 'html body #rm{background:#0A0C0B!important}'
    + 'html body #rm .rm-top{background:rgba(10,12,11,.94)!important;border-bottom:1px solid rgba(255,255,255,.08)!important}'
    + 'html body #rm .rm-h h2{font-weight:900!important;letter-spacing:-.03em!important;font-size:22px!important}'
    + 'html body #rm .rm-x{background:#1B211E!important;border:1px solid rgba(255,255,255,.1)!important;color:#F2F5F0!important}'
    + 'html body #rm .rm-s{background:#1B211E!important;border:1px solid rgba(255,255,255,.1)!important;color:#F2F5F0!important;border-radius:14px!important}'
    + 'html body #rm .rm-c button{background:#141917!important;border:1px solid rgba(255,255,255,.1)!important;'
    + 'color:#93A198!important;font-weight:800!important;padding:9px 15px!important}'
    + 'html body #rm .rm-c button.on{background:#C8F751!important;color:#0A0C0B!important;border-color:transparent!important}'
    + 'html body #rm .rm-i{background:#141917!important;border:1px solid rgba(255,255,255,.09)!important;'
    + 'border-radius:18px!important;padding:15px!important}'
    + 'html body #rm .rm-ic{background:#1B211E!important;border:1px solid rgba(255,255,255,.1)!important;color:#C8F751!important}'
    + 'html body #rm .rm-n{font-weight:900!important;font-size:15px!important;letter-spacing:-.01em}'
    + 'html body #rm .rm-k{color:#93A198!important;font-weight:700!important}'
    + 'html body #rm .rm-i button[data-p]{background:#1B211E!important;border:1px solid rgba(255,255,255,.1)!important;'
    + 'color:#93A198!important;font-weight:800!important}'
    + 'html body #rm .rm-i button[data-p].on{background:rgba(200,247,81,.16)!important;color:#C8F751!important;'
    + 'border-color:rgba(200,247,81,.5)!important}'
    + 'html body #rm .rm-add{background:#C8F751!important;color:#0A0C0B!important;border:0!important;'
    + 'font-weight:900!important;border-radius:12px!important;min-height:42px!important;padding:0 16px!important}'
    + 'html body #rm .rm-toast{background:#C8F751!important;color:#0A0C0B!important;font-weight:900!important}'

    /* ---------------- five tabs, bigger targets, no overlap ---------------- */
    + '#bnav{width:min(560px,calc(100% - 20px))!important;bottom:10px!important;padding:7px!important;'
    + 'display:grid!important;grid-template-columns:repeat(5,1fr)!important;gap:2px!important;'
    + 'background:rgba(9,12,11,.94)!important;border:1px solid rgba(255,255,255,.1)!important;'
    + 'border-radius:22px!important;box-shadow:0 26px 50px -22px rgba(0,0,0,.98)!important}'
    + '#bnav #b5,#bnav #b8{display:none!important}'
    + '#bnav button{min-height:56px!important;border-radius:16px!important;padding:6px 2px!important;'
    + 'font-size:11px!important;font-weight:800!important;gap:4px!important}'
    + '#bnav button svg{width:24px!important;height:24px!important}'
    + '#bnav button.on{background:#C8F751!important;color:#0A0C0B!important}'
    + '#bnav button.on svg{color:#0A0C0B!important}'
    + 'main{padding-bottom:calc(104px + env(safe-area-inset-bottom,0px))!important}'
    + '#bsheet{top:auto!important;bottom:calc(80px + env(safe-area-inset-bottom,0px))!important;'
    + 'max-height:calc(100vh - 180px)!important;overflow-y:auto!important;overscroll-behavior:contain;'
    + 'background:#141917!important;border:1px solid rgba(255,255,255,.1)!important;border-radius:20px!important}'
    + '#bsheet button{min-height:52px!important;font-size:15px!important;font-weight:800!important;'
    + 'border-radius:14px!important;color:#F2F5F0!important}';

  var st = document.createElement('style');
  st.id = 'v71b';
  st.textContent = CSS;
  document.head.appendChild(st);

  /* ---------------- first screen: real numbers under the promise ---------------- */
  function statStrip() {
    var body = document.querySelector('#intro .in-body');
    if (!body || document.getElementById('bstat')) return;
    var meals = 0, dishes = 0;
    try { meals = (window.RMEALS || []).length; } catch (e) {}
    try { dishes = Object.keys(window.F || {}).length; } catch (e) {}
    if (!meals || !dishes) return;
    var d = document.createElement('div');
    d.id = 'bstat';
    d.innerHTML = '<div><b>' + meals + '</b><span>' + T('وجبة','meals') + '</span></div>'
      + '<div><b>' + dishes + '</b><span>' + T('طبق','dishes') + '</span></div>'
      + '<div><b>7</b><span>' + T('أسئلة','questions') + '</span></div>';
    var foot = body.querySelector('.in-foot');
    if (foot) body.insertBefore(d, foot); else body.appendChild(d);
  }

  /* ---------------- five tabs: coach and doctor move into "More" ---------------- */
  function tabs() {
    var sheet = document.getElementById('bsheet');
    if (!sheet || document.getElementById('bsCoach')) return;
    function mk(id, ar, en, call) {
      var b = document.createElement('button');
      b.id = id;
      b.setAttribute('data-en', en);
      b.textContent = EN ? en : ar;
      b.onclick = function () {
        try { (0, eval)(call + ';bMore(1)'); } catch (e) { try { (0, eval)(call); } catch (e2) {} }
        setTimeout(markMore, 40);
      };
      return b;
    }
    sheet.insertBefore(mk('bsDoctor', 'دكتور', 'Doctor', 'tab(8)'), sheet.firstChild);
    sheet.insertBefore(mk('bsCoach', 'مدربي', 'My coach', 'tab(5)'), sheet.firstChild);
  }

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

  function run() {
    statStrip();
    tabs();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  setTimeout(run, 700);
  setTimeout(run, 2200);
  try { new MutationObserver(function () { run(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  try { new MutationObserver(markMore).observe(document.body, { attributes: true, subtree: true, attributeFilter: ['class', 'style'] }); } catch (e) {}
})();
