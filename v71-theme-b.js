/* v71-theme-b.js — professional dark identity: charcoal surfaces, one calm steel accent,
   heavy type, big touch targets, numbers as the hero. Applies to the whole app (dark theme).
   Nothing here changes behaviour except the approved navigation change (five tabs).
   Palette lives in P below: change the colours in one place. */
(function () {
  'use strict';
  if (window.__pumpB) return; window.__pumpB = 1;

  var EN = false;
  try { EN = (typeof LANG !== 'undefined' && LANG === 'en'); } catch (e) {}
  function T(ar, en) { return EN ? en : ar; }

  /* first-screen headline — the one place it is written (line break kept for the layout) */
  var HEADLINE = {
    ar: ['خطة أكل وتمرين', 'مصممة لك'],
    en: ['Food and training', 'made for you.']
  };

  /* first-screen sub line */
  var SUB = {
    ar: 'خطة تمرين وأكل مبنية على بياناتك، وبتتحدّث معاك كل أسبوع',
    en: 'A training and food plan built on your data, updated with you every week.'
  };

  /* ---------------- palette ---------------- */
  /* The palette points at the app's own theme variables instead of fixed hex values, so the
     light/dark switch reaches every surface this file styles. The accent stays the app's yellow
     in dark; in light it follows --acc like the rest of the light theme. */
  var P = {
    bg: 'var(--bg)',
    card: 'var(--card)',
    soft: 'var(--soft)',
    ink: 'var(--ink)',
    mute: 'var(--mute)',
    dim: 'var(--mute)',
    line: 'var(--line)',
    acc: 'var(--acc)',
    accInk: 'var(--accfg)',
    accTint: 'var(--acc-tint)',
    accLine: 'var(--acc-line)',
    btn: 'var(--btn-fill)',
    btnInk: 'var(--btn-ink)',
    cta: 'linear-gradient(180deg,#ffeeb0,#ecc96b 44%,#c99f45)',
    ctaInk: '#150f05'
  };


  document.documentElement.classList.add(EN ? 'b-en' : 'b-ar');

  var CSS = ''
    /* palette: every surface the app already uses, re-pointed at the professional identity */
    + 'html,body{background:' + P.bg + ';color:' + P.ink + '}'
    + 'body{letter-spacing:-.01em}'
    + 'main{max-width:600px!important}'
    + '@media(min-width:1000px){main{max-width:1040px!important}}'

    /* cards */
    + '.card{background:' + P.card + '!important;border:1px solid ' + P.line + '!important;'
    + 'border-radius:18px!important;padding:18px!important;'
    + 'box-shadow:0 1px 0 rgba(255,255,255,.03) inset,0 20px 40px -32px rgba(0,0,0,.9)!important}'
    + '.card .dh b,.card h2,.card h3{font-weight:800!important;letter-spacing:-.02em}'

    /* buttons: solid light label on charcoal, big, no glow */
    + '.btn{min-height:54px!important;border-radius:14px!important;border:0!important;'
    + 'background:' + P.btn + '!important;color:' + P.btnInk + '!important;font-weight:800!important;'
    + 'font-size:16px!important;box-shadow:0 12px 28px -22px rgba(0,0,0,.9)!important}'
    + '.btn:active{transform:translateY(1px)}'
    + '.btn.sm{min-height:44px!important;font-size:13.5px!important;padding:0 16px!important}'
    + '.btn.ghost,.btn.sec{background:' + P.soft + '!important;color:' + P.ink + '!important;'
    + 'box-shadow:none!important;border:1px solid rgba(255,255,255,.12)!important}'

    /* the numbers are the hero */
    + '.rings .rg b,.rg b{font-weight:800!important;letter-spacing:-.03em;font-size:19px!important}'
    + '.rings .rg span,.rg span{font-size:9.5px!important;letter-spacing:.1em;text-transform:uppercase;'
    + 'color:' + P.mute + '!important;font-weight:700!important}'
    + '.dash{padding:20px 18px 16px!important}'
    + '.dash>.dh{border-bottom:1px solid ' + P.line + '!important;padding-bottom:14px!important}'
    + '.wbtn{border-radius:16px!important;background:' + P.soft + '!important;border:1px solid ' + P.line + '!important}'
    + '.wbtn button{background:' + P.btn + '!important;color:' + P.btnInk + '!important;font-weight:800!important}'

    /* muscle cards, chips, tabs inside cards */
    + '.pcard{border-radius:16px!important;background:' + P.soft + '!important;border:1px solid ' + P.line + '!important}'
    + '.pcard b{font-weight:800!important}'
    + '.tabs button.on,#pwp button.on{background:' + P.accTint + '!important;color:' + P.acc + '!important;'
    + 'font-weight:800!important;box-shadow:inset 0 0 0 1px ' + P.accLine + '!important}'

    /* forms */
    + 'input,select,textarea{background:' + P.soft + '!important;border:1px solid rgba(255,255,255,.1)!important;'
    + 'border-radius:12px!important;color:' + P.ink + '!important;min-height:48px}'
    + 'input:focus,select:focus,textarea:focus{outline:2px solid ' + P.accLine + '!important;outline-offset:1px}'
    + 'select option{background:' + P.soft + '!important;color:' + P.ink + '!important}'
    + 'select option:checked,#cf option:checked{background:none!important;background-image:none!important;background-color:' + P.accTint + '!important;box-shadow:inset 0 0 0 1px ' + P.accLine + '!important;color:' + P.acc + '!important}'
    + '#cf{height:auto!important;max-height:176px}'
    + 'summary{font-weight:800}'

    /* trial bar */
    + '#trialbar,.tbar{border-radius:16px!important;background:' + P.soft + '!important;'
    + 'border:1px solid ' + P.line + '!important;color:' + P.ink + '!important;padding:14px!important}'
    + '#trialbar .btn,.tbar .btn{background:' + P.btn + '!important;color:' + P.btnInk + '!important;min-height:42px!important}'

    /* ---------------- first screen ---------------- */
    + '#intro{background:#050806!important}'
    + '#intro .in-bg{height:44vh!important;bottom:auto!important;-webkit-mask-image:linear-gradient(180deg,#000 55%,transparent);mask-image:linear-gradient(180deg,#000 55%,transparent)}'
    + '#intro .in-bg img{filter:saturate(.55) contrast(1.1) brightness(.66)!important}'
    + '#intro .in-veil{background:linear-gradient(180deg,rgba(5,8,6,.45) 0%,rgba(5,8,6,.74) 42%,#050806 76%)!important}'
    + '#intro .in-grain{opacity:.1!important}'
    + '#intro .in-top{padding-top:calc(env(safe-area-inset-top,0px) + 18px)}'
    + '#intro .in-brand span{font-weight:800!important;letter-spacing:-.01em}'
    + '#intro .in-body{justify-content:flex-end!important;padding-bottom:30px}'
    + '#intro .in-kick{display:inline-flex!important;align-items:center;gap:8px;background:rgba(255,255,255,.05)!important;'
    + 'border:1px solid ' + P.accLine + '!important;border-radius:999px!important;padding:7px 14px!important;'
    + 'color:' + P.acc + '!important;font-size:11px!important;font-weight:700!important;letter-spacing:.16em!important}'
    + '#intro .in-kick i{display:none!important}'
    + '#intro .in-h{font-weight:800!important;letter-spacing:0!important;line-height:1.1!important;'
    + 'font-size:clamp(31px,8.4vw,44px)!important;margin-top:16px!important}'
    + 'html.b-en #intro .in-h{letter-spacing:-.035em!important;line-height:1.05!important}'
    + '#intro .in-p{color:#C0CAC3!important;font-size:15px!important;line-height:1.7!important;'
    + 'max-width:34ch!important;margin-top:12px!important}'
    + '#intro .in-cta{width:100%!important;min-width:0!important;justify-content:center!important;gap:10px!important;'
    + 'margin-top:22px!important;padding:0 22px!important;height:58px!important;border-radius:14px!important;'
    + 'background:' + P.btn + '!important;color:' + P.btnInk + '!important;font-weight:800!important;font-size:16.5px!important;'
    + 'box-shadow:0 16px 34px -26px rgba(0,0,0,.95)!important;border:0!important}'
    + '#intro .in-cta svg{display:none!important}'
    + '#intro .in-foot{margin-top:14px!important;font-size:11px!important;color:' + P.dim + '!important;letter-spacing:.08em}'
    + '#bstat{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:16px;width:100%}'
    + '#bstat div{background:var(--card);border:1px solid ' + P.line + ';border-radius:14px;padding:12px 8px;text-align:center}'
    + '#bstat b{display:block;font-size:20px;font-weight:800;letter-spacing:-.03em;color:' + P.ink + '}'
    + '#bstat span{font-size:9.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:' + P.mute + '}'
    + '@media(min-width:900px){'
    + '#intro .in-body{max-width:640px}'
    + '#intro .in-h{font-size:54px!important}'
    + '#intro .in-cta{width:auto!important;min-width:260px!important;align-self:flex-start!important}'
    + '#bstat{max-width:520px}'
    + '}'

    /* ---------------- ready-meals entry + screen ---------------- */
    + '#rmBtn .rmb{border-radius:16px!important;border:1px solid ' + P.line + '!important;'
    + 'background:' + P.card + '!important}'
    + '#rmBtn .rmb b{font-weight:800!important}'
    + 'html body #rm{background:' + P.bg + '!important}'
    + 'html body #rm .rm-top{background:rgba(7,10,9,.95)!important;border-bottom:1px solid ' + P.line + '!important}'
    + 'html body #rm .rm-h h2{font-weight:800!important;letter-spacing:-.02em!important;font-size:21px!important}'
    + 'html body #rm .rm-x{background:' + P.soft + '!important;border:1px solid rgba(255,255,255,.1)!important;color:' + P.ink + '!important}'
    + 'html body #rm .rm-s{background:' + P.soft + '!important;border:1px solid rgba(255,255,255,.1)!important;'
    + 'color:' + P.ink + '!important;border-radius:12px!important}'
    + 'html body #rm .rm-c button{background:' + P.soft + '!important;border:1px solid ' + P.line + '!important;'
    + 'color:' + P.mute + '!important;font-weight:700!important;padding:9px 15px!important}'
    + 'html body #rm .rm-c button.on{background:' + P.accTint + '!important;color:' + P.acc + '!important;'
    + 'border-color:' + P.accLine + '!important}'
    + 'html body #rm .rm-i{background:' + P.card + '!important;border:1px solid ' + P.line + '!important;'
    + 'border-radius:16px!important;padding:15px!important}'
    + 'html body #rm .rm-ic{background:' + P.soft + '!important;border:1px solid ' + P.line + '!important;color:' + P.acc + '!important}'
    + 'html body #rm .rm-n{font-weight:800!important;font-size:15px!important;letter-spacing:-.01em}'
    + 'html body #rm .rm-k{color:' + P.mute + '!important;font-weight:600!important}'
    + 'html body #rm .rm-i button[data-p]{background:' + P.soft + '!important;border:1px solid rgba(255,255,255,.1)!important;'
    + 'color:' + P.mute + '!important;font-weight:700!important}'
    + 'html body #rm .rm-i button[data-p].on{background:' + P.accTint + '!important;color:' + P.acc + '!important;'
    + 'border-color:' + P.accLine + '!important}'
    + 'html body #rm .rm-add{background:' + P.btn + '!important;color:' + P.btnInk + '!important;border:0!important;'
    + 'font-weight:800!important;border-radius:12px!important;min-height:42px!important;padding:0 16px!important}'
    + 'html body #rm .rm-toast{background:' + P.btn + '!important;color:' + P.btnInk + '!important;font-weight:800!important}'

    /* ---------------- five tabs, bigger targets, no overlap ---------------- */
    + '#bnav{width:min(560px,calc(100% - 20px))!important;bottom:10px!important;padding:6px!important;'
    + 'display:grid!important;grid-template-columns:repeat(5,1fr)!important;gap:2px!important;'
    + 'background:rgba(8,12,10,.94)!important;border:1px solid ' + P.line + '!important;'
    + 'border-radius:20px!important;box-shadow:0 22px 44px -24px rgba(0,0,0,.98)!important}'
    + '#bnav #b5,#bnav #b8{display:none!important}'
    + '#bnav button{min-height:56px!important;border-radius:14px!important;padding:6px 2px!important;'
    + 'font-size:11px!important;font-weight:700!important;gap:4px!important;color:' + P.mute + '!important}'
    + '#bnav button svg{width:24px!important;height:24px!important}'
    + '#bnav button.on{background:' + P.accTint + '!important;color:' + P.acc + '!important;font-weight:800!important}'
    + '#bnav button.on svg{color:' + P.acc + '!important}'
    + 'main{padding-bottom:calc(104px + env(safe-area-inset-bottom,0px))!important}'
    + '#bsheet{top:auto!important;bottom:calc(80px + env(safe-area-inset-bottom,0px))!important;'
    + 'max-height:calc(100vh - 180px)!important;overflow-y:auto!important;overscroll-behavior:contain;'
    + 'background:' + P.card + '!important;border:1px solid rgba(255,255,255,.1)!important;border-radius:18px!important}'
    + '#bsheet button{min-height:52px!important;font-size:15px!important;font-weight:700!important;'
    + 'border-radius:12px!important;color:' + P.ink + '!important}';

  var st = document.createElement('style');
  st.id = 'v71b';
  st.textContent = CSS;
  document.head.appendChild(st);

  /* ---------------- first screen: approved headline + real numbers ---------------- */
  function headline() {
    var h = document.querySelector('#intro .in-h');
    if (!h || h.getAttribute('data-bh') === '1') return;
    var lines = EN ? HEADLINE.en : HEADLINE.ar;
    h.innerHTML = '<span class="ln">' + lines[0] + '</span>'
      + '<span class="ln"><span class="gold">' + lines[1] + '</span></span>';
    h.setAttribute('data-bh', '1');
    var p = document.querySelector('#intro .in-p');
    if (p) { p.setAttribute('data-en', SUB.en); p.textContent = EN ? SUB.en : SUB.ar; }
  }

  function statStrip() {
    var body = document.querySelector('#intro .in-body');
    if (!body) return;
    /* v225: الأرقام من counts.json بس. في وضع الإنجليزي التطبيق بيعيد بناء المحتوى فالأطوال
       بتختلف عن الحقيقة (كان بيطلع 195 تمرين و1,356 طبق بدل 195 و1,345). */
    var C = window.PUMP_COUNTS || {};
    var meals = +C.meals || 0, dishes = +C.dishes || 0, exCount = +C.ex || 0;
    if (!meals || !dishes) {
      try { meals = (window.RMEALS || []).length; } catch (e) {}
      try { dishes = Object.keys(window.F || {}).length; } catch (e) {}
    }
    if (!exCount) { try { exCount = (window.EX || []).length; } catch (e) {} }
    if (!meals || !dishes) return;
    var ex = document.getElementById('bstat');
    if (ex) {
      var bs = ex.querySelectorAll('b');
      if (bs[0] && bs[0].textContent != meals) bs[0].textContent = meals;
      if (bs[1] && bs[1].textContent != dishes) bs[1].textContent = dishes;
      if (bs[2] && exCount && bs[2].textContent != exCount) bs[2].textContent = exCount;
      return;
    }
    var d = document.createElement('div');
    d.id = 'bstat';
    d.innerHTML = '<div><b>' + meals + '</b><span>' + T('وجبة', 'meals') + '</span></div>'
      + '<div><b>' + dishes + '</b><span>' + T('طبق', 'dishes') + '</span></div>'
      + '<div id="bstatExercises" data-pmp="1"><b>' + (exCount || '–') + '</b><span data-en="exercises" data-ar="تمرين">' + T('تمرين', 'exercises') + '</span></div>';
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
        try { call(); } catch (e) {}
        try { bMore(1); } catch (e2) {}
        setTimeout(markMore, 40);
      };
      return b;
    }
    sheet.insertBefore(mk('bsDoctor', 'دكتور', 'Doctor', function () { tab(8); }), sheet.firstChild);
    sheet.insertBefore(mk('bsCoach', 'مساعد التمرين', 'My training assistant', function () { tab(5); }), sheet.firstChild);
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
      var wrong = [].filter.call(document.querySelectorAll('#bnav button.on'), function (b) { return b !== bm; });
      if (!wrong.length && bm.classList.contains('on')) return;
      [].forEach.call(wrong, function (b) { b.classList.remove('on'); });
      if (!bm.classList.contains('on')) bm.classList.add('on');
    } catch (e) {}
  }

  function run() {
    headline();
    statStrip();
    tabs();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  setTimeout(run, 700);
  setTimeout(run, 2200);
  try { new MutationObserver(function () { run(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  try { new MutationObserver(markMore).observe(document.body, { attributes: true, subtree: true, attributeFilter: ['class', 'style'] }); } catch (e) {}
})();
