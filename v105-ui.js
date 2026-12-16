/* v105-ui.js — Pump UI 2.0: طبقة شكل واحدة فوق كل الشاشات.
   مفيش أي تغيير في السلوك: نفس الـ ids ونفس الدوال. الشغل هنا لون، مسافات، خطوط،
   وترتيب بصري بس. الطبقة بتتزرع في آخر الـ head (وبتتنقل لآخره تاني بعد التحميل)
   عشان تكسب أي ستايل قديم مزروع بالـ !important.
   الهوية: أسود فحمي دافي + ذهبي واحد، كروت زجاجية، خط عنوان Alexandria. */
(function () {
  'use strict';
  if (window.__pumpUI105) return;
  window.__pumpUI105 = 1;

  var CSS = [
    /* ============ 1. التوكنز ============ */
    ':root{',
    '--bg:#060907;--card:#0f1613;--soft:#141d18;--line:rgba(245,242,234,.09);',
    '--ink:#f5f2ea;--mute:#94a09a;--acc:#e9c565;--accfg:#171006;--hi:#f0d492;',
    '--p-gold:#e9c565;--p-gold-hi:#f8e8ba;--p-gold-deep:#b98f3f;',
    '--p-teal:#3ecfb2;--p-blue:#5aa9ff;',
    '--p-card-a:#101815;--p-card-b:#0a0f0c;',
    '--p-hair:rgba(255,255,255,.065);--p-hair2:rgba(255,255,255,.11);',
    '--p-r:22px;--p-r-sm:16px;',
    '--p-shadow:0 22px 48px -30px rgba(0,0,0,.98),0 1px 0 rgba(255,255,255,.05) inset;',
    '--p-display:"Alexandria","Tajawal",Tahoma,sans-serif;',
    '--p-body:"Tajawal",Tahoma,Arial,sans-serif;',
    '}',

    /* ============ 2. الأساس ============ */
    'html{background:var(--bg)}',
    'body{background:var(--bg)!important;color:var(--ink)!important;font-family:var(--p-body)!important;',
    '-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}',
    'body::after{content:"";position:fixed;inset:0;z-index:0;pointer-events:none;',
    'background:radial-gradient(120% 42% at 50% -4%,rgba(233,197,101,.11),rgba(233,197,101,0) 62%)}',
    'main{position:relative;z-index:1;max-width:560px!important;padding-bottom:128px!important}',
    'h1,h2,h3,b,strong{font-family:var(--p-display)}',
    'h2{font-size:17px!important;font-weight:800!important;letter-spacing:-.3px}',
    '.note{font-size:11.5px!important;color:var(--mute)!important;line-height:1.6;letter-spacing:.1px}',
    '.hide{display:none!important}',

    /* ============ 3. الهيدر (الهيرو) ============ */
    'header.hero{min-height:300px!important;margin:-20px -16px 0!important;padding:calc(env(safe-area-inset-top,0px) + 58px) 20px 34px!important;',
    'border-radius:0 0 34px 34px!important;display:flex;flex-direction:column;justify-content:flex-end;',
    'box-shadow:0 34px 70px -44px rgba(0,0,0,.95)!important;overflow:hidden}',
    'header.hero::after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;',
    'background:linear-gradient(180deg,rgba(4,7,5,.62) 0%,rgba(4,7,5,.10) 34%,rgba(6,9,7,.72) 74%,rgba(6,9,7,.97) 100%)}',
    'header.hero .hero-bg{opacity:1!important;filter:saturate(1.04) contrast(1.06)}',
    '.hero .hb{top:calc(env(safe-area-inset-top,0px) + 14px)!important;inset-inline-end:14px!important;gap:8px!important}',
    '.hero .tg{background:rgba(255,255,255,.09)!important;border:1px solid rgba(255,255,255,.20)!important;',
    'color:#fff!important;border-radius:13px!important;backdrop-filter:blur(12px) saturate(1.4)!important;',
    'font-size:12px!important;font-weight:800!important;letter-spacing:.4px;padding:8px 11px!important}',
    '.hero-t{position:relative;z-index:2;margin:0!important;text-align:start}',
    '.hero .h-cap{display:inline-flex;align-items:center;gap:8px;margin:0 0 12px;',
    'background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.16);backdrop-filter:blur(10px);',
    'border-radius:999px;padding:5px 12px 5px 10px;font-size:11.5px!important;font-weight:800!important;',
    'letter-spacing:.2px;color:#fff!important;width:auto;max-width:max-content}',
    '.hero .h-dot{width:6px;height:6px;border-radius:50%;background:var(--p-gold);',
    'box-shadow:0 0 0 4px rgba(233,197,101,.18),0 0 12px rgba(233,197,101,.8)}',
    '.hero h1{font-family:var(--p-display)!important;font-size:56px!important;font-weight:800!important;',
    'line-height:.9!important;letter-spacing:-2.6px!important;margin:0!important;color:#fff!important;',
    'text-shadow:0 18px 40px rgba(0,0,0,.6)}',
    '.hero .tg2{display:inline-block;margin-top:10px!important;font-size:11.5px!important;font-weight:700!important;',
    'letter-spacing:.32em!important;color:rgba(245,242,234,.62)!important;text-transform:uppercase}',
    '.hero .by{opacity:.42!important;font-size:11px!important}',

    /* ============ 4. الكروت ============ */
    '.card{position:relative;background:linear-gradient(180deg,var(--p-card-a),var(--p-card-b))!important;',
    'border:1px solid var(--p-hair)!important;border-radius:var(--p-r)!important;',
    'padding:18px 16px!important;margin-bottom:14px!important;box-shadow:var(--p-shadow)!important;overflow:hidden}',
    '.card::before{content:"";position:absolute;top:0;inset-inline:0;height:1px;pointer-events:none;',
    'background:linear-gradient(90deg,rgba(233,197,101,0),rgba(233,197,101,.30),rgba(233,197,101,0))}',
    '.dash .dh,.card .dh{display:flex!important;justify-content:space-between!important;align-items:center!important;',
    'margin:0 0 14px!important;padding:0 0 12px!important;border-bottom:1px solid var(--p-hair)!important}',
    '.dash .dh b,.card .dh b{font-family:var(--p-display)!important;font-size:15px!important;font-weight:800!important;',
    'letter-spacing:-.2px!important;color:var(--ink)}',
    '.dash{margin-top:-30px!important;padding:18px 16px 10px!important;z-index:3;',
    'border-color:rgba(233,197,101,.20)!important;',
    'box-shadow:0 40px 70px -40px rgba(0,0,0,1),0 0 0 1px rgba(233,197,101,.05) inset!important}',
    '.dash>.dh{border-bottom:1px solid rgba(255,255,255,.055)!important;padding-bottom:11px!important;margin-bottom:16px!important}',

    /* ============ 5. حلقات النهارده ============ */
    '.rings{display:flex!important;justify-content:space-between!important;gap:4px!important;padding:2px 2px 0!important}',
    '.rings .rg{width:96px!important;padding:0!important;border:0!important;background:none!important}',
    '.rings .rg svg{width:92px!important;height:92px!important;display:block!important;margin:0 auto!important}',
    '.rings .rg circle{stroke-width:6.5!important}',
    '.rings .rg b{position:absolute!important;top:60px!important;inset-inline:0!important;text-align:center!important;',
    'font-family:var(--p-display)!important;font-size:22px!important;font-weight:800!important;letter-spacing:-.7px!important;',
    'color:var(--ink)!important;font-variant-numeric:tabular-nums!important}',
    '.rings .rg span{margin-top:6px!important;font-size:10.5px!important;font-weight:700!important;',
    'letter-spacing:.06em!important;text-transform:none!important;color:var(--mute)!important;display:block!important}',
    '.wbtn{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;',
    'margin-top:16px!important;padding:9px 10px!important;border-radius:18px!important;',
    'background:rgba(255,255,255,.035)!important;border:1px solid var(--p-hair)!important}',
    '.wbtn button{width:38px!important;height:38px!important;border-radius:13px!important;border:1px solid rgba(233,197,101,.24)!important;',
    'background:rgba(233,197,101,.12)!important;color:var(--p-gold-hi)!important;font-size:19px!important;',
    'font-weight:800!important;line-height:1!important;display:flex!important;align-items:center!important;justify-content:center!important}',
    '.wbtn button:active{transform:scale(.94)}',
    '.wbtn span{font-size:13px!important;font-weight:800!important;color:var(--ink)!important}',

    /* ============ 6. برامج التمرين ============ */
    '.pcards{display:flex!important;grid-template-columns:none!important;gap:10px!important;overflow-x:auto!important;',
    'scroll-snap-type:x mandatory;padding:2px 16px 8px!important;margin:0 -16px!important;scrollbar-width:none}',
    '.pcards::-webkit-scrollbar{display:none}',
    '.pcard{flex:0 0 100px!important;scroll-snap-align:start;border-radius:20px!important;padding:16px 8px 13px!important;',
    'border:1px solid var(--p-hair)!important;gap:9px!important;',
    'background:linear-gradient(168deg,color-mix(in srgb,var(--pc) 20%,#121b17),#0a0f0c 84%)!important;',
    'box-shadow:0 1px 0 rgba(255,255,255,.06) inset,0 18px 34px -28px rgba(0,0,0,1)!important;transition:transform .16s,border-color .2s}',
    '.pcard:active{transform:scale(.97);border-color:rgba(233,197,101,.35)!important}',
    '.pcard .pi{width:46px;height:46px;border-radius:15px;display:flex;align-items:center;justify-content:center;',
    'background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08)}',
    '.pcard .pi svg{width:30px!important;height:30px!important;opacity:.98!important}',
    '.pcard b{font-family:var(--p-display)!important;font-size:13px!important;font-weight:800!important;letter-spacing:-.2px}',
    '.pcard small{font-size:9px!important;letter-spacing:.02em!important;color:var(--mute)!important;opacity:.85}',

    /* ============ 7. الفورم ============ */
    'label{display:block!important;font-size:11.5px!important;font-weight:800!important;color:var(--mute)!important;',
    'letter-spacing:.2px;margin-bottom:2px}',
    'input,select,textarea{background:rgba(255,255,255,.045)!important;border:1px solid var(--p-hair2)!important;',
    'border-radius:14px!important;padding:12px 13px!important;font-family:var(--p-body)!important;',
    'font-size:15px!important;font-weight:700!important;color:var(--ink)!important;margin-top:5px!important;',
    'transition:border-color .18s,box-shadow .18s}',
    'input::placeholder,textarea::placeholder{color:rgba(245,242,234,.28)!important;font-weight:500}',
    'input:focus,select:focus,textarea:focus{outline:none!important;border-color:rgba(233,197,101,.55)!important;',
    'box-shadow:0 0 0 3px rgba(233,197,101,.12)!important}',
    'select{appearance:none;background-image:linear-gradient(45deg,transparent 50%,var(--mute) 50%),linear-gradient(135deg,var(--mute) 50%,transparent 50%);',
    'background-position:calc(0% + 16px) 50%,calc(0% + 21px) 50%;background-size:5px 5px,5px 5px;background-repeat:no-repeat}',
    'html[dir=ltr] select{background-position:calc(100% - 16px) 50%,calc(100% - 21px) 50%}',
    '.grid{gap:10px!important}',

    /* ============ 8. الأزرار ============ */
    '.btn{width:100%;border:0!important;border-radius:17px!important;padding:15px 18px!important;',
    'background:linear-gradient(180deg,#f8e8ba,#e4c37c 56%,#cfa54c)!important;color:#191207!important;',
    'font-family:var(--p-display)!important;font-size:16px!important;font-weight:800!important;letter-spacing:-.1px;',
    'box-shadow:0 18px 34px -20px rgba(233,197,101,.65),0 1px 0 rgba(255,255,255,.55) inset!important;',
    'margin-top:14px!important;transition:transform .14s,filter .2s}',
    '.btn:active{transform:translateY(1px) scale(.994);filter:brightness(.97)}',
    '.btn[disabled]{background:rgba(255,255,255,.055)!important;color:rgba(245,242,234,.32)!important;',
    'box-shadow:none!important;border:1px solid rgba(255,255,255,.07)!important}',
    '.btn.out{background:rgba(255,255,255,.05)!important;color:var(--ink)!important;border:1px solid var(--p-hair2)!important;',
    'box-shadow:none!important;font-weight:800!important}',
    '.btn.sm{background:rgba(255,255,255,.07)!important;color:var(--ink)!important;border:1px solid var(--p-hair2)!important;',
    'box-shadow:none!important;font-size:12.5px!important;padding:8px 13px!important;border-radius:12px!important}',
    '.lnk{color:var(--mute)!important;font-size:12px!important;font-weight:700!important;text-decoration:none!important}',

    /* ============ 9. التابات ============ */
    '.tabs{background:rgba(255,255,255,.035)!important;border:1px solid var(--p-hair)!important;',
    'border-radius:17px!important;padding:5px!important;gap:4px!important;margin-bottom:16px!important;',
    'scrollbar-width:none;backdrop-filter:blur(8px)}',
    '.tabs::-webkit-scrollbar{display:none}',
    '.tabs button{border-radius:13px!important;padding:9px 13px!important;font-family:var(--p-body)!important;',
    'font-size:12.5px!important;font-weight:800!important;color:var(--mute)!important;background:none!important;',
    'border:0!important;transition:color .18s,background .18s}',
    '.tabs button.on{background:linear-gradient(180deg,rgba(233,197,101,.24),rgba(233,197,101,.10))!important;',
    'color:var(--p-gold-hi)!important;box-shadow:0 0 0 1px rgba(233,197,101,.26) inset,0 1px 0 rgba(255,255,255,.08) inset!important}',
    '.pb{font-style:normal!important;font-size:8px!important;font-weight:800!important;letter-spacing:.06em;',
    'background:rgba(233,197,101,.18)!important;color:var(--p-gold-hi)!important;border-radius:5px!important;',
    'padding:2px 5px!important;margin-inline-end:5px!important;vertical-align:middle}',

    /* ============ 10. الشرائح والصفوف ============ */
    '.chips{gap:7px!important}',
    '.chip{border:1px solid var(--p-hair2)!important;background:rgba(255,255,255,.04)!important;color:var(--ink)!important;',
    'border-radius:999px!important;font-size:12.5px!important;font-weight:700!important;padding:8px 13px!important}',
    '.chip.on{background:linear-gradient(180deg,rgba(233,197,101,.28),rgba(233,197,101,.14))!important;',
    'border-color:rgba(233,197,101,.5)!important;color:var(--p-gold-hi)!important}',
    '.it{border-top:1px solid var(--p-hair)!important;padding:11px 0!important;font-size:14.5px!important;align-items:center}',
    '.it .r{font-size:12.5px!important;color:var(--mute)!important;font-variant-numeric:tabular-nums}',
    '.stats b{font-family:var(--p-display)!important;font-size:23px!important;letter-spacing:-.6px!important;font-variant-numeric:tabular-nums}',
    '.stats span{font-size:10.5px!important;font-weight:700!important;letter-spacing:.02em}',
    '.tag{background:rgba(255,255,255,.06)!important;border:1px solid var(--p-hair)!important;',
    'font-size:10.5px!important;font-weight:800!important;padding:2px 9px!important}',
    '.warn{background:rgba(233,197,101,.10)!important;border:1px solid rgba(233,197,101,.24)!important;',
    'border-radius:14px!important;font-weight:800!important;font-size:13px!important;padding:12px 14px!important}',
    '.acc summary{font-family:var(--p-display)!important;font-size:15.5px!important;font-weight:800!important}',
    '.b{border-radius:16px!important;font-size:14.5px!important;padding:11px 14px!important;line-height:1.7}',
    '.bu{background:linear-gradient(180deg,#f8e8ba,#e4c37c)!important;color:#191207!important;font-weight:700}',
    '.bc{background:rgba(255,255,255,.06)!important;border:1px solid var(--p-hair)!important}',

    /* ============ 11. شريط التجربة والـ paywall ============ */
    '.tbar{background:linear-gradient(180deg,rgba(233,197,101,.16),rgba(233,197,101,.06))!important;',
    'border:1px solid rgba(233,197,101,.28)!important;border-radius:18px!important;color:var(--p-gold-hi)!important;',
    'padding:12px 15px!important;font-weight:800!important;font-size:13px!important;',
    'box-shadow:0 16px 34px -26px rgba(233,197,101,.7)!important}',
    '.tbar .btn,.tbar button{background:#f8e8ba!important;color:#191207!important;border:0!important;',
    'border-radius:999px!important;font-weight:800!important;padding:9px 15px!important;box-shadow:none!important}',
    '.paywall{border-color:rgba(233,197,101,.30)!important}',

    /* ============ 12. الشريط السفلي ============ */
    '#bnav{background:rgba(8,12,10,.92)!important;border:1px solid rgba(255,255,255,.08)!important;',
    'border-radius:24px!important;box-shadow:0 30px 60px -26px rgba(0,0,0,1),0 1px 0 rgba(255,255,255,.06) inset!important;',
    'backdrop-filter:blur(18px) saturate(1.5)!important;padding:7px 6px!important;gap:0!important}',
    '#bnav button{color:rgba(245,242,234,.52)!important;font-size:9.5px!important;font-weight:700!important;',
    'gap:4px!important;padding:7px 1px!important;border-radius:17px!important;letter-spacing:0!important}',
    '#bnav button svg{width:21px!important;height:21px!important;opacity:.9}',
    '#bnav button.on{background:rgba(233,197,101,.13)!important;color:var(--p-gold-hi)!important;font-weight:800!important}',
    '#bnav button.on svg{color:var(--p-gold)!important;opacity:1;filter:drop-shadow(0 0 10px rgba(233,197,101,.5))}',
    '#bsheet{background:linear-gradient(180deg,var(--p-card-a),var(--p-card-b))!important;',
    'border:1px solid var(--p-hair)!important;border-radius:24px!important;box-shadow:0 -30px 70px -30px rgba(0,0,0,1)!important}',

    /* ============ 13. الحالة الصفرية ============ */
    '#zero{text-align:center;padding:26px 18px 22px!important;border-color:rgba(233,197,101,.22)!important;',
    'background:radial-gradient(120% 90% at 50% -10%,rgba(233,197,101,.12),rgba(233,197,101,0) 60%),linear-gradient(180deg,var(--p-card-a),var(--p-card-b))!important}',
    '#zero .zr{width:74px;height:74px;margin:0 auto 14px;border-radius:50%;display:flex;align-items:center;justify-content:center;',
    'background:radial-gradient(circle at 30% 25%,rgba(233,197,101,.30),rgba(233,197,101,.06) 70%);',
    'border:1px solid rgba(233,197,101,.35);box-shadow:0 18px 40px -22px rgba(233,197,101,.85)}',
    '#zero .zr svg{width:32px;height:32px}',
    '#zero .zh{font-family:var(--p-display)!important;font-size:21px!important;font-weight:800!important;',
    'letter-spacing:-.5px;margin:0 0 8px!important;color:var(--ink)!important}',
    '#zero .zp{font-size:13.5px!important;line-height:1.8!important;color:var(--mute)!important;margin:0 auto 18px!important;max-width:32ch}',
    '#zero .zdots{display:flex;gap:6px;justify-content:center;margin:0 0 20px}',
    '#zero .zdots i{width:26px;height:3px;border-radius:99px;background:rgba(255,255,255,.12)}',
    '#zero .zdots i.on{background:linear-gradient(90deg,#c99b3f,#f6e2ac)}',
    '#zero .btn{margin-top:0!important}',

    /* ============ 14. الوضع الفاتح ============ */
    /* ============ 12a. button hierarchy ============ */
    '.card .btn{background:rgba(233,197,101,.08)!important;color:var(--p-gold-hi)!important;',
    'border:1px solid rgba(233,197,101,.32)!important;box-shadow:none!important;font-size:14.5px!important;',
    'padding:13px 16px!important;border-radius:15px!important}',
    '.card .btn:active{background:rgba(233,197,101,.16)!important}',
    '#zero .btn,.pform .btn,.paywall .btn,.tbar .btn,.btn.gold{background:linear-gradient(180deg,#f8e8ba,#e4c37c 56%,#cfa54c)!important;',
    'color:#191207!important;border:0!important;font-size:15.5px!important;padding:15px 18px!important;',
    'box-shadow:0 18px 34px -20px rgba(233,197,101,.65),0 1px 0 rgba(255,255,255,.55) inset!important}',
    '.card .btn.out{background:rgba(255,255,255,.045)!important;color:var(--ink)!important;border:1px solid var(--p-hair2)!important}',
    '.rings .rg{display:flex!important;flex-direction:column!important;align-items:center!important}',
    'main{padding-bottom:158px!important}',

    'html[data-theme="light"] .card .btn{background:rgba(163,120,32,.07)!important;color:#7a5713!important;',
    'border:1px solid rgba(163,120,32,.28)!important;box-shadow:none!important}',
    'html[data-theme="light"] #zero .btn,html[data-theme="light"] .pform .btn,html[data-theme="light"] .paywall .btn{',
    'background:linear-gradient(180deg,#f0cf86,#d9ab55 60%,#c39338)!important;color:#1b1405!important;border:0!important;',
    'box-shadow:0 18px 34px -22px rgba(160,120,40,.7)!important}',
    '.pcards{padding-inline:16px!important;scroll-padding-inline:16px}',

    /* ============ 12b. تثبيت الهيرو ============ */
    'header.hero{position:relative!important;display:flex!important;flex-direction:column!important;justify-content:flex-end!important;',
    'isolation:isolate;overflow:hidden!important}',
    'header.hero::after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;',
    'background:linear-gradient(180deg,rgba(4,7,5,.70) 0%,rgba(4,7,5,.12) 30%,rgba(6,9,7,.60) 70%,rgba(6,9,7,.96) 100%)}',
    'header.hero h1,.hero .hero-t h1{color:#fff!important;-webkit-text-fill-color:#fff!important;',
    'background:none!important;background-clip:border-box!important;-webkit-background-clip:border-box!important;',
    'font-size:58px!important;line-height:.88!important;letter-spacing:-2.6px!important;margin:0!important;opacity:1!important;',
    'text-shadow:0 20px 46px rgba(0,0,0,.75)!important;font-weight:800!important}',
    'header.hero h1::after,.hero .hero-t h1::after{content:"";display:block;width:52px;height:2px;margin:16px 0 0;border-radius:2px;',
    'background:linear-gradient(90deg,var(--p-gold),rgba(233,197,101,0))}',
    '.hero-t{position:relative!important;z-index:3!important;margin:auto 0 0!important;display:flex!important;flex-direction:column!important;',
    'align-items:flex-start!important;text-align:start!important;max-width:none!important}',
    '.hero .h-cap{margin:0 0 14px!important}',
    'header.hero .hb{z-index:4!important;display:flex;gap:8px}',
    '.hero .tg2{margin-top:14px!important;font-size:11px!important;font-weight:800!important;letter-spacing:.34em!important;',
    'color:rgba(245,242,234,.55)!important;text-transform:uppercase}',
    'header.hero+.tbar,#trialbar:not([style*="none"]){position:relative;z-index:4}',
    '#trialbar:not([style*="none"])~section#v1 .dash{margin-top:14px!important}',

    /* 12c: desktop frame */
    '@media (min-width:760px){',
    'body{background:radial-gradient(90% 60% at 50% 0%,#0e1714 0%,#060a08 55%,#040706 100%) fixed!important;min-height:100vh}',
    'body::after{background:radial-gradient(70% 40% at 50% 0%,rgba(233,197,101,.10),rgba(233,197,101,0) 65%)}',
    'main{max-width:620px!important;margin:34px auto 40px!important;padding:20px 20px 70px!important;',
    'background:linear-gradient(180deg,#0b1210,#070c0a)!important;border:1px solid rgba(255,255,255,.085)!important;',
    'border-radius:36px!important;overflow:hidden!important;',
    'box-shadow:0 70px 140px -50px rgba(0,0,0,1),0 0 0 1px rgba(233,197,101,.05) inset,0 1px 0 rgba(255,255,255,.05) inset!important}',
    'header.hero{margin:-20px -20px 0!important;border-radius:35px 35px 0 0!important;min-height:330px!important}',
    '.hero h1,.hero .hero-t h1{font-size:66px!important}',
    '#bnav{width:min(560px,calc(100% - 60px))!important;bottom:24px!important}',
    '#zero{padding:34px 22px 28px!important}',
    '}',
    'html[data-theme="light"] main{background:#fff!important;border-color:rgba(24,34,28,.10)!important}',
    '@media (min-width:760px){html[data-theme="light"] body{background:radial-gradient(90% 60% at 50% 0%,#efe9da 0%,#f6f3ea 55%,#efeade 100%) fixed!important}}',

    /* 13b: profile card */
    '.pform{padding:0!important;overflow:hidden}',
    '.pform-h{display:flex!important;align-items:center;gap:9px;padding:16px!important;cursor:pointer;list-style:none}',
    '.pform-h::-webkit-details-marker{display:none}',
    '.pform-t{font-family:var(--p-display);font-size:15px;font-weight:800;letter-spacing:-.2px}',
    '.pform-s{font-size:11px;color:var(--mute);font-weight:700}',
    '.pform-chev{margin-inline-start:auto;width:18px;height:18px;color:var(--mute);transition:transform .2s}',
    '.pform[open] .pform-chev{transform:rotate(180deg)}',
    '.pform[open] .pform-h{border-bottom:1px solid var(--p-hair)}',
    '.pform .grid{padding:14px 16px 0}',
    '.pform>label{margin:12px 16px 0!important}',
    '.pform>button{margin:16px!important;width:calc(100% - 32px)!important}',
    '.pcard .pi{color:var(--p-gold)}',

    'html[data-theme="light"]{--bg:#f6f3ea!important;--card:#ffffff!important;--soft:#eee9dc!important;',
    '--line:rgba(24,34,28,.12)!important;--ink:#151d18!important;--mute:#66746b!important;',
    '--acc:#a4761f!important;--accfg:#fff!important;--hi:#a4761f!important;',
    '--p-card-a:#ffffff!important;--p-card-b:#fbf9f3!important;--p-hair:rgba(24,34,28,.09)!important;',
    '--p-hair2:rgba(24,34,28,.14)!important;--p-shadow:0 18px 40px -28px rgba(24,34,28,.45),0 1px 0 rgba(255,255,255,.9) inset!important}',
    'html[data-theme="light"] body::after{background:radial-gradient(120% 42% at 50% -4%,rgba(233,197,101,.28),rgba(233,197,101,0) 60%)}',
    'html[data-theme="light"] .card::before{background:linear-gradient(90deg,rgba(201,164,85,0),rgba(201,164,85,.45),rgba(201,164,85,0))}',
    'html[data-theme="light"] .btn{background:linear-gradient(180deg,#f0cf86,#d9ab55 60%,#c39338)!important;color:#1b1405!important;',
    'box-shadow:0 18px 34px -22px rgba(160,120,40,.75),0 1px 0 rgba(255,255,255,.7) inset!important}',
    'html[data-theme="light"] .btn[disabled]{background:rgba(24,34,28,.07)!important;color:rgba(21,29,24,.34)!important;border:1px solid rgba(24,34,28,.10)!important}',
    'html[data-theme="light"] .btn.out{background:rgba(24,34,28,.05)!important;color:var(--ink)!important;border:1px solid var(--p-hair2)!important}',
    'html[data-theme="light"] input,html[data-theme="light"] select,html[data-theme="light"] textarea{background:#fff!important;border-color:rgba(24,34,28,.16)!important;color:var(--ink)!important}',
    'html[data-theme="light"] .tabs{background:rgba(24,34,28,.045)!important}',
    'html[data-theme="light"] .tabs button.on{background:linear-gradient(180deg,rgba(233,197,101,.40),rgba(233,197,101,.20))!important;color:#5d430c!important;box-shadow:0 0 0 1px rgba(163,120,32,.28) inset!important}',
    'html[data-theme="light"] #bnav{background:rgba(255,255,255,.95)!important;border:1px solid rgba(24,34,28,.10)!important;',
    'box-shadow:0 24px 50px -30px rgba(24,34,28,.5)!important}',
    'html[data-theme="light"] #bnav button{color:rgba(21,29,24,.52)!important}',
    'html[data-theme="light"] #bnav button.on{background:rgba(233,197,101,.26)!important;color:#5d430c!important}',
    'html[data-theme="light"] #bnav button.on svg{color:#a4761f!important}',
    'html[data-theme="light"] .wbtn{background:rgba(24,34,28,.04)!important}',
    'html[data-theme="light"] .wbtn button{background:rgba(233,197,101,.30)!important;color:#5d430c!important;border-color:rgba(163,120,32,.28)!important}',
    'html[data-theme="light"] .bc{background:rgba(24,34,28,.05)!important}',
    'html[data-theme="light"] .bu{background:linear-gradient(180deg,#f0cf86,#d9ab55)!important;color:#1b1405!important}',
    'html[data-theme="light"] .pcard{background:linear-gradient(168deg,color-mix(in srgb,var(--pc) 26%,#fff),#fff 88%)!important}',
    'html[data-theme="light"] .pcard .pi{background:rgba(24,34,28,.05)!important;border-color:rgba(24,34,28,.08)!important}',
    'html[data-theme="light"] .tbar{background:linear-gradient(180deg,rgba(233,197,101,.30),rgba(233,197,101,.14))!important;color:#5d430c!important;border-color:rgba(163,120,32,.30)!important}',
    'html[data-theme="light"] #zero{background:radial-gradient(120% 90% at 50% -10%,rgba(233,197,101,.28),rgba(233,197,101,0) 62%),linear-gradient(180deg,#fff,#fbf9f3)!important}',
    '@media (prefers-color-scheme:light){html:not([data-theme="dark"]){--bg:#f6f3ea!important;--card:#ffffff!important;',
    '--ink:#151d18!important;--mute:#66746b!important;--line:rgba(24,34,28,.12)!important;',
    '--p-card-a:#ffffff!important;--p-card-b:#fbf9f3!important;--p-hair:rgba(24,34,28,.09)!important}}'
  ].join('');

  function mount() {
    var el = document.getElementById('ui105');
    if (!el) {
      el = document.createElement('style');
      el.id = 'ui105';
    }
    /* appendChild on an existing node moves it to the end, so we always win the cascade */
    el.textContent = CSS;
    document.head.appendChild(el);
  }

  mount();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  window.addEventListener('load', mount);
  setTimeout(mount, 400);
  setTimeout(mount, 1500);
})();
