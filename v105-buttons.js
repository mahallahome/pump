/* v105-buttons.js: one button system for the whole app, built like a machined part.
   Layer 1 is the system: brass primary with a real material (specular sheen, grain, bevel,
   warm contact shadow), glass secondary, capsule small buttons, capsule filter chips and top
   tabs with a lit selected state, a line icon set instead of emoji, a restrained press, a gold
   focus ring, a disabled look, and hover only on devices that hover.
   Shape grammar: 20px plate (primary, cards), 14px (secondary), 999 pill (small, chips, tabs,
   header pills). One hand on every screen.
   Layer 2 (at the bottom) is the earlier sizing pass, kept as it was.
   What it never touches: anything inside the payment screen (.pw) and the payment status
   card (#pwCard). No text changes, no order changes. */
(function () {
  'use strict';
  if (window.__pumpBtn) return; window.__pumpBtn = 1;

  /* X is the protection: every selector below is excluded from .pw and #pwCard.
     Z is an id that never exists in the app; it only lifts this layer above the older
     one at the bottom of this file, so the newer rules win without reordering the file. */
  var X = ':not(.pw *):not(#pwCard *)';
  var Z = ':not(#v105off *)';
  function s(list) { return list.map(function (x) { return x + X + Z; }).join(','); }

  /* a very fine grain, painted into the brass so it reads as material and not as a gradient */
  var GRAIN = 'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'140\' height=\'140\'>' +
    '<filter id=\'g\'><feTurbulence type=\'fractalNoise\' baseFrequency=\'.8\' numOctaves=\'2\' stitchTiles=\'stitch\'/>' +
    '<feColorMatrix type=\'saturate\' values=\'0\'/></filter>' +
    '<rect width=\'140\' height=\'140\' filter=\'url(%23g)\' opacity=\'.34\'/></svg>")';

  var BRASS =
    GRAIN + ',' +
    'radial-gradient(125% 95% at 22% -12%,rgba(255,255,255,.95),rgba(255,255,255,.30) 34%,rgba(255,255,255,0) 64%),' +
    'linear-gradient(0deg,rgba(94,62,10,.34),rgba(94,62,10,0) 36%),' +
    'linear-gradient(180deg,var(--b105-g1) 0%,var(--b105-g2) 34%,var(--b105-g3) 74%,var(--b105-g4) 100%)';

  var BEVEL =
    'inset 0 1px 0 rgba(255,255,255,.92),' +
    'inset 0 -1px 0 rgba(104,68,14,.42),' +
    'inset 0 0 0 1px rgba(255,255,255,.24),' +
    '0 1px 1px rgba(10,14,11,.30),' +
    '0 8px 18px -10px rgba(201,164,75,.70),' +
    '0 22px 38px -26px rgba(201,164,75,.95)';

  var NEW = [

    /* ---------- tokens ---------- */
    'html{--b105-glass:rgba(255,255,255,.055);--b105-line:rgba(255,255,255,.14);' +
      '--b105-txt:#EDEBE2;--b105-goldtxt:#F2DFA6;--b105-goldfill:rgba(233,197,101,.16);' +
      '--b105-goldline:rgba(233,197,101,.62);--b105-ring:rgba(233,197,101,.95);' +
      '--b105-g1:#FFF1BC;--b105-g2:#EBC96D;--b105-g3:#CDA64D;--b105-g4:#AC8433;' +
      '--b105-rim:rgba(118,84,20,.62);--b105-ink:#0A0D0A;--b105-sheen:rgba(255,255,255,.10)}',
    'html[data-theme="light"]{--b105-glass:rgba(17,23,19,.045);--b105-line:rgba(17,23,19,.15);' +
      '--b105-txt:#111713;--b105-goldtxt:#6E4F0C;--b105-goldfill:rgba(201,164,75,.20);' +
      '--b105-goldline:rgba(160,124,38,.58);--b105-ring:rgba(160,124,38,.92);' +
      '--b105-g1:#FFF4C6;--b105-g2:#EDCB74;--b105-g3:#D2A84C;--b105-g4:#B0842F;' +
      '--b105-rim:rgba(122,86,18,.55);--b105-ink:#120E06;--b105-sheen:rgba(255,255,255,.55)}',

    /* ---------- shared motion + box model ---------- */
    s(['button', '.btn', '.chip', '.tg', '.lnk', '.pcard', '.tabs button', '#bnav button']) +
      '{box-sizing:border-box!important;-webkit-tap-highlight-color:transparent;' +
      'transition:transform .17s cubic-bezier(.2,.8,.2,1),box-shadow .22s ease,' +
      'background-color .2s ease,border-color .2s ease,color .2s ease,filter .2s ease!important}',

    /* ---------- primary: brass plate ---------- */
    s(['.btn:not(.out):not(.sm)']) +
      '{position:relative!important;display:inline-flex;align-items:center;justify-content:center;' +
      'gap:9px!important;width:100%!important;height:56px!important;min-height:56px!important;' +
      'padding:0 22px!important;margin-top:14px;border:1px solid var(--b105-rim)!important;' +
      'border-radius:20px!important;background-color:var(--b105-g3)!important;' +
      'background-image:' + BRASS + '!important;' +
      'background-blend-mode:soft-light,normal,normal,normal;' +
      'color:var(--b105-ink)!important;font-family:Alexandria,Tajawal,sans-serif!important;' +
      'font-weight:800!important;font-size:16px!important;line-height:1.1!important;letter-spacing:0!important;' +
      'text-shadow:0 1px 0 rgba(255,255,255,.42)!important;cursor:pointer;' +
      'box-shadow:' + BEVEL + '!important}',

    /* ---------- the trial call to action: the strongest thing in its banner ---------- */
    s(['#trialbar .btn', '.tbar .btn']) +
      '{display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:7px!important;' +
      'width:auto!important;height:44px!important;min-height:44px!important;max-height:44px!important;' +
      'padding:0 18px!important;margin:0!important;border:1px solid var(--b105-rim)!important;' +
      'border-radius:999px!important;background-color:var(--b105-g3)!important;' +
      'background-image:' + BRASS + '!important;' +
      'background-blend-mode:soft-light,normal,normal,normal;' +
      'color:var(--b105-ink)!important;font-family:Alexandria,Tajawal,sans-serif!important;' +
      'font-weight:800!important;font-size:13.5px!important;line-height:1!important;letter-spacing:0!important;' +
      'text-shadow:0 1px 0 rgba(255,255,255,.42)!important;white-space:nowrap!important;' +
      'box-shadow:' + BEVEL + '!important}',

    /* ---------- secondary: smoked glass with a machined edge ---------- */
    s(['.btn.out']) +
      '{display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;' +
      'height:52px!important;min-height:52px!important;padding:0 20px!important;' +
      'border:1px solid var(--b105-line)!important;border-radius:14px!important;' +
      'background-color:var(--b105-glass)!important;' +
      'background-image:linear-gradient(180deg,rgba(255,255,255,.09),rgba(255,255,255,0) 46%)!important;' +
      'color:var(--b105-txt)!important;font-family:Tajawal,sans-serif!important;font-weight:700!important;' +
      'font-size:14.5px!important;' +
      'box-shadow:inset 0 1px 0 var(--b105-sheen),inset 0 -1px 0 rgba(0,0,0,.16),' +
      '0 6px 16px -14px rgba(0,0,0,.9)!important;' +
      'backdrop-filter:blur(10px) saturate(1.15);-webkit-backdrop-filter:blur(10px) saturate(1.15)}',

    /* ---------- small: pill, hairline, top light ---------- */
    s(['.btn.sm']) +
      '{display:inline-flex!important;align-items:center!important;justify-content:center!important;' +
      'width:auto!important;height:40px!important;min-height:40px!important;max-height:40px!important;' +
      'padding:0 15px!important;margin:0!important;border:1px solid var(--b105-line)!important;' +
      'border-radius:999px!important;background-color:var(--b105-glass)!important;' +
      'background-image:linear-gradient(180deg,rgba(255,255,255,.10),rgba(255,255,255,0) 52%)!important;' +
      'color:var(--b105-txt)!important;font-family:Tajawal,sans-serif!important;font-weight:700!important;' +
      'font-size:12.5px!important;line-height:1.1!important;gap:6px!important;' +
      'box-shadow:inset 0 1px 0 var(--b105-sheen),inset 0 -1px 0 rgba(0,0,0,.14)!important;' +
      'flex:0 0 auto}',

    /* ---------- filter chips: pill + lit selected ---------- */
    s(['.chip', '.chips button', '.v39chips button', '#chips .chip']) +
      '{display:inline-flex;align-items:center;justify-content:center;gap:6px!important;' +
      'height:36px!important;min-height:36px!important;padding:0 14px!important;' +
      'border:1px solid var(--b105-line)!important;border-radius:999px!important;' +
      'background-color:var(--b105-glass)!important;' +
      'background-image:linear-gradient(180deg,rgba(255,255,255,.08),rgba(255,255,255,0) 55%)!important;' +
      'color:var(--b105-txt)!important;font-family:Tajawal,sans-serif!important;font-weight:700!important;' +
      'font-size:12.5px!important;line-height:1!important;' +
      'box-shadow:inset 0 1px 0 var(--b105-sheen)!important}',
    s(['.chip.on', '.chips button.on', '.v39chips button.on', '.chip[aria-pressed="true"]']) +
      '{background-color:var(--b105-goldfill)!important;' +
      'background-image:radial-gradient(120% 140% at 50% 0%,rgba(255,255,255,.22),rgba(255,255,255,0) 62%)!important;' +
      'border-color:var(--b105-goldline)!important;color:var(--b105-goldtxt)!important;' +
      'box-shadow:inset 0 1px 0 rgba(255,255,255,.28),inset 0 0 0 1px rgba(255,255,255,.06),' +
      '0 8px 18px -14px rgba(233,197,101,.95)!important}',

    /* ---------- plan-builder day chips and muscle toggles: same lit family ---------- */
    s(['.pbchips button']) +
      '{display:inline-flex!important;align-items:center!important;justify-content:center!important;' +
      'height:34px!important;min-height:34px!important;padding:0 12px!important;' +
      'border:1px solid var(--b105-line)!important;border-radius:999px!important;' +
      'background-color:var(--b105-glass)!important;' +
      'background-image:linear-gradient(180deg,rgba(255,255,255,.08),rgba(255,255,255,0) 55%)!important;' +
      'color:var(--b105-txt)!important;font-family:Tajawal,sans-serif!important;font-weight:700!important;' +
      'font-size:12.5px!important;line-height:1!important;' +
      'box-shadow:inset 0 1px 0 var(--b105-sheen)!important}',
    s(['.pbchips button.on']) +
      '{background-color:var(--b105-goldfill)!important;' +
      'background-image:radial-gradient(120% 140% at 50% 0%,rgba(255,255,255,.22),rgba(255,255,255,0) 62%)!important;' +
      'border-color:var(--b105-goldline)!important;color:var(--b105-goldtxt)!important;font-weight:800!important;' +
      'box-shadow:inset 0 1px 0 rgba(255,255,255,.28),inset 0 0 0 1px rgba(255,255,255,.06),' +
      '0 8px 18px -14px rgba(233,197,101,.95)!important}',

    /* ---------- header pills: always on the dark hero photo, in both themes ---------- */
    s(['.tg']) +
      '{display:inline-flex;align-items:center;justify-content:center;' +
      'min-width:38px!important;height:38px!important;min-height:38px!important;padding:0 12px!important;' +
      'border:1px solid rgba(255,255,255,.26)!important;border-radius:999px!important;' +
      'background-color:rgba(14,20,17,.44)!important;' +
      'background-image:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,0) 58%)!important;' +
      'color:#F6F2E6!important;font-weight:700!important;font-size:13px!important;line-height:1!important;' +
      'box-shadow:inset 0 1px 0 rgba(255,255,255,.20),0 6px 16px -12px rgba(0,0,0,.95)!important;' +
      'backdrop-filter:blur(10px) saturate(1.2);-webkit-backdrop-filter:blur(10px) saturate(1.2)}',

    /* ---------- top tabs: pill segments, same lit state as chips ---------- */
    s(['.tabs']) +
      '{display:flex;gap:5px;padding:4px!important;border:1px solid var(--b105-line)!important;' +
      'border-radius:999px!important;background-color:var(--b105-glass)!important;' +
      'box-shadow:inset 0 1px 0 var(--b105-sheen)!important}',
    s(['.tabs button']) +
      '{flex:1 0 auto;height:36px!important;min-height:36px!important;padding:0 14px!important;' +
      'border:1px solid transparent!important;border-radius:999px!important;background:transparent!important;' +
      'color:var(--mute)!important;font-family:Tajawal,sans-serif!important;font-weight:600!important;' +
      'font-size:13px!important;white-space:nowrap;line-height:1!important}',
    s(['.tabs button.on']) +
      '{background-color:var(--b105-goldfill)!important;' +
      'background-image:radial-gradient(120% 140% at 50% 0%,rgba(255,255,255,.22),rgba(255,255,255,0) 62%)!important;' +
      'border-color:var(--b105-goldline)!important;color:var(--b105-goldtxt)!important;font-weight:800!important;' +
      'box-shadow:inset 0 1px 0 rgba(255,255,255,.28)!important}',

    /* ---------- text links ---------- */
    s(['.lnk']) +
      '{display:inline-flex;align-items:center;gap:6px!important;min-height:44px!important;' +
      'padding:0 10px!important;border:0!important;border-radius:999px!important;background:none!important;' +
      'color:var(--mute)!important;font-size:13px!important;text-decoration:none!important}',

    /* ---------- card buttons (muscle cards and friends) ---------- */
    s(['.pcard']) +
      '{border-radius:20px!important;border:1px solid var(--b105-line)!important;' +
      'background-image:linear-gradient(180deg,rgba(255,255,255,.055),rgba(255,255,255,0) 42%)!important;' +
      'box-shadow:inset 0 1px 0 var(--b105-sheen),0 18px 32px -26px rgba(0,0,0,.95)!important}',

    /* ---------- bottom bar: plate with a lit selected state ---------- */
    s(['#bnav button']) + '{border-radius:20px!important}',
    s(['#bnav button.on', '#bnav button.active']) +
      '{background-color:var(--b105-goldfill)!important;' +
      'background-image:radial-gradient(120% 140% at 50% 0%,rgba(255,255,255,.20),rgba(255,255,255,0) 62%)!important;' +
      'color:var(--b105-goldtxt)!important;' +
      'box-shadow:inset 0 1px 0 rgba(255,255,255,.26),inset 0 0 0 1px rgba(255,255,255,.05)!important}',

    /* ---------- water steppers: the same machined knob, not a bare circle ---------- */
    s(['button[onclick^="hWater"]']) +
      '{width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;' +
      'padding:0!important;border:1px solid var(--b105-rim)!important;border-radius:999px!important;' +
      'background-color:var(--b105-g2)!important;' +
      'background-image:radial-gradient(120% 120% at 30% 0%,rgba(255,255,255,.85),rgba(255,255,255,.15) 45%,rgba(255,255,255,0) 70%),' +
      'linear-gradient(180deg,var(--b105-g2),var(--b105-g4))!important;' +
      'color:var(--b105-ink)!important;font-weight:800!important;font-size:19px!important;line-height:1!important;' +
      'box-shadow:inset 0 1px 0 rgba(255,255,255,.85),inset 0 -1px 0 rgba(104,68,14,.35),' +
      '0 6px 14px -10px rgba(201,164,75,.9)!important}',

    /* ---------- icons inside buttons: line, currentColor, one weight ---------- */
    s(['.btn svg', '.chip svg', '.tg svg']) +
      '{width:19px!important;height:19px!important;flex:0 0 auto;stroke-width:1.8}',
    s(['.btn.sm svg']) + '{width:16px!important;height:16px!important}',
    s(['.btn .b105i', '.btn svg.b105i']) +
      '{display:inline-block;vertical-align:-3px;margin-inline-end:2px;opacity:.92}',
    s(['#trialbar .btn svg', '.tbar .btn svg']) + '{width:16px!important;height:16px!important}',

    /* ---------- focus ring ---------- */
    s(['button:focus-visible', 'a:focus-visible', '.btn:focus-visible', '.chip:focus-visible',
       '.pcard:focus-visible', 'input:focus-visible', 'select:focus-visible', 'summary:focus-visible']) +
      '{outline:2px solid var(--b105-ring)!important;outline-offset:2px!important}',

    /* ---------- press: settle into the surface, shadow tightens ---------- */
    s(['button:active:not(:disabled)', '.btn:active:not(:disabled)', '.chip:active', '.tg:active',
       '.pcard:active', '.tabs button:active', '#bnav button:active']) +
      '{transform:translateY(1px) scale(.988)!important;filter:brightness(.97)!important}',
    s(['.btn:not(.out):not(.sm):active:not(:disabled)', '#trialbar .btn:active:not(:disabled)']) +
      '{box-shadow:inset 0 1px 0 rgba(255,255,255,.7),inset 0 -1px 0 rgba(104,68,14,.5),' +
      'inset 0 0 0 1px rgba(255,255,255,.18),0 1px 1px rgba(10,14,11,.32),' +
      '0 3px 8px -6px rgba(201,164,75,.7)!important}',

    /* ---------- disabled ---------- */
    s(['button:disabled', '.btn:disabled', '.chip:disabled', '.btn[aria-disabled="true"]']) +
      '{opacity:.5!important;cursor:not-allowed!important;filter:saturate(.55)!important;' +
      'box-shadow:none!important;transform:none!important}',

    /* ---------- hover, only where a pointer really hovers ---------- */
    '@media (hover:hover) and (pointer:fine){' + [
      s(['.btn:not(.out):not(.sm):hover', '#trialbar .btn:hover']) +
        '{transform:translateY(-1px)!important;filter:brightness(1.035)!important;' +
        'box-shadow:inset 0 1px 0 rgba(255,255,255,.95),inset 0 -1px 0 rgba(104,68,14,.42),' +
        'inset 0 0 0 1px rgba(255,255,255,.26),0 1px 1px rgba(10,14,11,.28),' +
        '0 12px 22px -12px rgba(201,164,75,.8),0 26px 44px -28px rgba(201,164,75,1)!important}',
      s(['.btn.out:hover', '.btn.sm:hover']) +
        '{border-color:var(--b105-goldline)!important;background-color:var(--b105-goldfill)!important;' +
        'color:var(--b105-goldtxt)!important}',
      s(['.chip:hover', '.chips button:hover', '.v39chips button:hover', '.tg:hover']) +
        '{border-color:var(--b105-goldline)!important;color:var(--b105-goldtxt)!important}',
      s(['.tabs button:hover']) + '{color:var(--b105-goldtxt)!important}',
      s(['.lnk:hover']) + '{color:var(--b105-goldtxt)!important;text-decoration:underline!important;' +
        'text-underline-offset:3px}',
      s(['.pcard:hover']) + '{transform:translateY(-2px)!important;border-color:var(--b105-goldline)!important}'
    ].join('\n') + '}',

    /* ---------- light mode: the plate needs a contact shadow on cream ---------- */
    'html[data-theme="light"] ' + s(['.btn:not(.out):not(.sm)']) +
      '{box-shadow:inset 0 1px 0 rgba(255,255,255,.95),inset 0 -1px 0 rgba(104,68,14,.46),' +
      'inset 0 0 0 1px rgba(255,255,255,.30),0 1px 1px rgba(46,36,12,.22),' +
      '0 10px 20px -12px rgba(150,112,30,.55),0 22px 36px -26px rgba(120,90,20,.55)!important}',
    'html[data-theme="light"] ' + s(['#trialbar .btn', '.tbar .btn']) +
      '{box-shadow:inset 0 1px 0 rgba(255,255,255,.95),inset 0 -1px 0 rgba(104,68,14,.46),' +
      'inset 0 0 0 1px rgba(255,255,255,.30),0 1px 1px rgba(46,36,12,.22),' +
      '0 8px 16px -10px rgba(150,112,30,.6)!important}',

    /* ---------- motion respect ---------- */
    '@media (prefers-reduced-motion:reduce){' + s(['button', '.btn', '.chip', '.tg', '.pcard', '.tabs button']) +
      '{transition:none!important}'
      + s(['button:active:not(:disabled)', '.btn:active:not(:disabled)', '.chip:active', '.pcard:active']) +
      '{transform:none!important}'
      + s(['.btn:not(.out):not(.sm):hover', '.pcard:hover']) + '{transform:none!important}'
      + '}'
  ];

  /* ---------- the earlier sizing pass, unchanged, below the new system ---------- */
  var OLD = [
    s(['button', '.btn', '.chip', '.tg', '.lnk']) + '{-webkit-tap-highlight-color:transparent;transition:transform .12s ease,filter .12s ease,background-color .15s ease,border-color .15s ease}',
    s(['button:focus-visible', '.btn:focus-visible', 'a:focus-visible', 'input:focus-visible', 'select:focus-visible']) + '{outline:2px solid rgba(233,197,101,.95)!important;outline-offset:2px}',
    s(['button:active:not(:disabled)', '.chip:active', '.tg:active']) + '{transform:scale(.97)}',
    s(['button:disabled', '.btn:disabled']) + '{opacity:.5!important;cursor:not-allowed!important;filter:saturate(.6)}',
    s(['.btn.sm']) + '{box-sizing:border-box;height:44px!important;min-height:44px}',
    s(['.chips button', '.chip', '.v39chips button']) + '{box-sizing:border-box;min-height:40px;padding:6px 14px!important;display:inline-flex;align-items:center;justify-content:center}',
    s(['.tg']) + '{box-sizing:border-box;min-height:40px;min-width:40px;display:inline-flex;align-items:center;justify-content:center}',
    s(['.lnk']) + '{box-sizing:border-box;padding:10px 10px!important;min-height:44px;display:inline-flex;align-items:center}'
  ];

  var css = NEW.concat(OLD).join('\n');
  var st = document.createElement('style');
  st.id = 'v105-buttons'; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  /* ---------- the icon set: one grid (24), one weight (1.8), round caps ---------- */
  var ICON = {
    '\u2705': 'M4.5 12.6l4.8 4.8L19.5 7',
    '\u2713': 'M4.5 12.6l4.8 4.8L19.5 7',
    '\u{1F525}': 'M12 3.2c2.9 3.8 4.9 6 4.9 8.9A4.9 4.9 0 0 1 7.1 12c0-2.5 1.6-4.4 2.9-6 .3 1.6 1 2.5 2 3.1.2-1.9.2-4 0-5.9z',
    '\u{1F504}': 'M20 11a8 8 0 1 0-2.3 6.3M20 5.6V11h-5.4',
    '\u{1F634}': 'M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z',
    '\u{1F4E4}': 'M12 16.5V4.2M7.6 8.6L12 4.2l4.4 4.4M5 14.2v4.4A1.4 1.4 0 0 0 6.4 20h11.2a1.4 1.4 0 0 0 1.4-1.4v-4.4'
  };
  var EM = /[\u2705\u2713\u{1F525}\u{1F504}\u{1F634}\u{1F4E4}]/u;

  /* a leading icon on the main calls to action, matched on the label, never a text change */
  var LEAD = [
    [['ابدأ التجربة', 'Start the trial', 'اشترك', 'Subscribe'], 'M12 3.4l1.9 5.1 5.1 1.9-5.1 1.9L12 17.4l-1.9-5.1L5 10.4l5.1-1.9zM18.6 15.4l.8 2.1 2.1.8-2.1.8-.8 2.1-.8-2.1-2.1-.8 2.1-.8z'],
    [['جرّب برو 3 أيام مجانًا', 'Try Pro free for 3 days'], 'M12 3.4l1.9 5.1 5.1 1.9-5.1 1.9L12 17.4l-1.9-5.1L5 10.4l5.1-1.9zM18.6 15.4l.8 2.1 2.1.8-2.1.8-.8 2.1-.8-2.1-2.1-.8 2.1-.8z'],
    [['جهّز خطتي وابدأ التحدي', 'Build my plan'], 'M4.2 9v6M7.2 7.4v9.2M16.8 7.4v9.2M19.8 9v6M7.2 12h9.6'],
    [['أضف للوجبة', 'Add to meal'], 'M12 5.2v13.6M5.2 12h13.6'],
    [['ابدأ العدّ بحساس الموبايل', 'Start counting'], 'M3 12h4l2.4-5.6 4.2 11.2 2.4-5.6H21']
  ];

  function mkSvg(path, cls) {
    var el = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    el.setAttribute('viewBox', '0 0 24 24');
    el.setAttribute('fill', 'none');
    el.setAttribute('stroke', 'currentColor');
    el.setAttribute('stroke-width', '1.8');
    el.setAttribute('stroke-linecap', 'round');
    el.setAttribute('stroke-linejoin', 'round');
    el.setAttribute('aria-hidden', 'true');
    el.setAttribute('class', cls || 'b105i');
    el.innerHTML = '<path d="' + path + '"/>';
    return el;
  }

  function leadIcon(b) {
    if (b.querySelector('svg')) return;
    var t = (b.textContent || '').replace(/\s+/g, ' ').trim();
    if (!t || t.length > 46) return;
    for (var i = 0; i < LEAD.length; i++) {
      var names = LEAD[i][0];
      for (var j = 0; j < names.length; j++) {
        if (t.indexOf(names[j]) > -1) { b.insertBefore(mkSvg(LEAD[i][1]), b.firstChild); return; }
      }
    }
  }

  function svgFor(ch) {
    var body = ICON[ch]; if (!body) return null;
    return mkSvg(body);
  }

  function swap(root) {
    if (!root || !root.querySelectorAll) return;
    var btns = root.querySelectorAll('button');
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      if (b.getAttribute('data-b105i')) continue;
      if (b.closest('.pw') || b.closest('#pwCard')) continue;
      var walker = document.createTreeWalker(b, NodeFilter.SHOW_TEXT, null);
      var node, hit = null;
      while ((node = walker.nextNode())) { if (EM.test(node.nodeValue)) { hit = node; break; } }
      if (hit) {
        var v = hit.nodeValue, m = v.match(EM), idx = v.indexOf(m[0]);
        var svg = svgFor(m[0]);
        if (svg) {
          var before = v.slice(0, idx).replace(/\s+$/, '');
          var after = v.slice(idx + m[0].length).replace(/^\s+/, '');
          var frag = document.createDocumentFragment();
          if (before) frag.appendChild(document.createTextNode(before + ' '));
          frag.appendChild(svg);
          if (after) frag.appendChild(document.createTextNode(' ' + after));
          hit.parentNode.replaceChild(frag, hit);
        }
      }
      if (b.classList.contains('btn') && !b.classList.contains('out')) leadIcon(b);
      b.setAttribute('data-b105i', '1');
    }
  }

  function boot() {
    swap(document);
    var q = [], t = 0;
    function flush() {
      t = 0;
      var list = q; q = [];
      for (var i = 0; i < list.length; i++) { if (list[i].isConnected) swap(list[i]); }
    }
    function push(n) {
      if (!n || n.nodeType !== 1) return;
      if (n.closest && (n.closest('.pw') || n.closest('#pwCard'))) return;
      q.push(n);
      if (!t) t = setTimeout(flush, 220);
    }
    try {
      var mo = new MutationObserver(function (list) {
        for (var i = 0; i < list.length; i++) {
          var nodes = list[i].addedNodes;
          for (var j = 0; j < nodes.length; j++) push(nodes[j]);
        }
      });
      mo.observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
