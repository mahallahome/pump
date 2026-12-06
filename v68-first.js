/* v68-first.js — first screen: one promise, one step.
   The plan setup (7 fields) and the numbers it produces stay behind a single button
   until the user has started once; after that the screen opens exactly as before. */
(function () {
  'use strict';
  var v1 = document.getElementById('v1');
  if (!v1 || v1.getAttribute('data-fh') === '1') return;
  var sex = document.getElementById('sex');
  var formCard = sex && sex.closest ? sex.closest('.card') : null;
  if (!formCard) return;
  v1.setAttribute('data-fh', '1');

  var EN = false;
  try { EN = (typeof LANG !== 'undefined' && LANG === 'en'); } catch (e) {}

  var CSS = ''
    + '#v1 .fh-form{display:none!important}'
    + '#fhCard{border:1px solid var(--line);border-radius:18px;padding:20px 18px 18px;margin-bottom:12px;'
    + 'background:linear-gradient(165deg,color-mix(in srgb,var(--acc) 13%,var(--card)) 0%,var(--card) 62%);'
    + 'box-shadow:0 8px 24px rgba(0,0,0,.28)}'
    + '#fhCard .fh-k{display:inline-flex;align-items:center;gap:7px;font-size:11.5px;font-weight:800;letter-spacing:.14em;'
    + 'color:var(--acc);text-transform:uppercase;margin-bottom:10px}'
    + '#fhCard .fh-k i{width:22px;height:1px;background:currentColor;display:block;opacity:.7}'
    + '#fhCard .fh-h{margin:0;font-size:25px;line-height:1.25;font-weight:800;color:var(--ink);letter-spacing:-.2px}'
    + '#fhCard .fh-b{margin-top:16px;width:100%;height:56px;border:0;border-radius:18px;cursor:pointer;font-family:inherit;'
    + 'font-weight:800;font-size:16.5px;color:#0B0F0C;background:linear-gradient(180deg,#FBE7A6,#E9C565 46%,#C9A44B);'
    + 'box-shadow:0 1px 0 rgba(255,255,255,.7) inset,0 -1px 0 rgba(0,0,0,.16) inset,0 18px 34px -20px rgba(233,197,101,.75);'
    + 'transition:transform .16s cubic-bezier(.2,.8,.2,1)}'
    + '#fhCard .fh-b:active{transform:translateY(1px) scale(.995)}'
    + '#fhCard .fh-c{margin-top:9px;text-align:center;font-size:13px;font-weight:600;color:color-mix(in srgb,var(--ink) 62%,var(--mute))}'
    + 'html.fh-first .paywall{display:none!important}'
    + 'html.fh-first #trialbar{display:none!important}'
    + '#fhCard.fh-out{opacity:0;transform:translateY(-6px);transition:opacity .32s,transform .32s;pointer-events:none}';

  var st = document.createElement('style');
  st.id = 'fhCss';
  st.textContent = CSS;
  document.head.appendChild(st);

  var hero = document.createElement('div');
  hero.id = 'fhCard';
  hero.innerHTML = ''
    + '<div class="fh-k"><i></i><span>' + (EN ? 'Pump' : 'بمب') + '</span></div>'
    + '<h2 class="fh-h">' + (EN ? 'A food and training plan built for your body' : 'خطة أكل وتمرين على مقاسك') + '</h2>'
    + '<button class="fh-b" type="button" id="fhGo">' + (EN ? 'Build my plan' : 'جهّز خطتي') + '</button>'
    + '<div class="fh-c">' + (EN ? '7 questions · one minute' : '٧ أسئلة · دقيقة واحدة') + '</div>';
  v1.insertBefore(hero, v1.firstChild);

  formCard.classList.add('fh-form');
  var out = document.getElementById('out');
  var note = v1.querySelector('p.note');

  function open() {
    show(out); show(note);
    document.documentElement.classList.remove('fh-first');
    formCard.classList.remove('fh-form');
    hero.classList.add('fh-out');
    setTimeout(function () { if (hero.parentNode) hero.parentNode.removeChild(hero); }, 340);
    try { localStorage.setItem('pump_started', '1'); } catch (e) {}
    setTimeout(function () {
      try { formCard.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { formCard.scrollIntoView(); }
    }, 60);
  }

  var started = false;
  try { started = localStorage.getItem('pump_started') === '1'; } catch (e) {}

  if (started) {
    /* returning user: the screen stays as it was, no hero */
    if (hero.parentNode) hero.parentNode.removeChild(hero);
    formCard.classList.remove('fh-form');
    fixTag();
    return;
  }

  function hide(el) { if (el) el.style.setProperty('display', 'none', 'important'); }
  function show(el) { if (el) el.style.removeProperty('display'); }
  hide(out); hide(note);
  document.documentElement.classList.add('fh-first');
  document.getElementById('fhGo').addEventListener('click', open);

  /* the header tagline gets word-by-word translated in English mode; keep it whole */
  function fixTag() {
    var t = document.querySelector('.hero-t .tg2');
    if (!t) return;
    var want = EN ? 'Train \u00b7 Eat \u00b7 Plan' : '\u0623\u0643\u0644 \u00b7 \u062a\u0645\u0631\u064a\u0646 \u00b7 \u062e\u0637\u0629';
    if (t.textContent !== want) t.textContent = want;
  }
  fixTag();
  setTimeout(fixTag, 500);
  setTimeout(fixTag, 1800);
  try { new MutationObserver(fixTag).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
})();
