/* v148-about.js — صفحة تعريفية قبل الدخول (بند 1 في قايمة محمد)
   زرار «إيه بمب؟» على شاشة الدخول بيفتح صفحة كاملة بتتزحلق: المميزات، بيشتغل إزاي،
   أسئلة شائعة، وزرار الأسعار + زرار الدخول. الشاشة الأصلية زي ما هي، إضافة بس.
   ملاحظة: صور «قبل وبعد» وآراء المستخدمين مش موجودة في التطبيق، فمش بتتعرض لحد ما
   تبقى فيه صور وآراء حقيقية — مش بنخترع شهادات. */
(function () {
  'use strict';
  if (window.__pumpAbout) return; window.__pumpAbout = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }

  var FEATURES = [
    ['<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 11h18a9 9 0 0 1-18 0Z"/><path d="M8 7c0-1.2.9-2 2-2M13 7c0-1.2.9-2 2-2"/></svg>', 'خطة أكل بالعربي', '1,411 طبق مصري بسعراته، وخطة أسبوع كامل بقايمة مشتريات.', 'Food plan in Arabic', '1,411 Egyptian dishes with calories, and a full weekly plan with a shopping list.'],
    ['<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12"/></svg>', '233 تمرين بالرسم', 'كل تمرين برسم يوضّح العضلة المستهدفة والحركة، ومجموعاتك محفوظة.', '233 illustrated exercises', 'Every exercise drawn with the muscle it hits, and your sets saved.'],
    ['<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/></svg>', 'حاسبة الأوزان', 'الأطباق على كل ناحية من البار والتسخين المناسب قبل المجموعة.', 'Weight calculator', 'Plates per side and the right warm-up sets before you lift.'],
    ['<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 16h13l4-2.5c1-.6.7-2.2-.4-2.4l-4.4-.8-2-2.3H8v3L3 12v4Z"/><path d="M3 19h17"/></svg>', 'عدّاد خطوات', 'بيعدّ من حساس الموبايل، من غير ساعة ومن غير حساب تاني.', 'Step counter', 'Counts from the phone sensor, no watch and no second account.'],
    ['<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 19V5M4 19h16"/><path d="M8 15l3-4 3 2 4-6"/></svg>', 'سجل ومتابعة', 'وزنك وتكراراتك ومجموعات كل عضلة آخر ٧ أيام في مكان واحد.', 'Log and progress', 'Your weight, reps and weekly sets per muscle in one place.'],
    ['<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M20 12a7 7 0 0 1-7 7H9l-4 3v-4.5A7 7 0 0 1 4 12a7 7 0 0 1 7-7h2a7 7 0 0 1 7 7Z"/></svg>', 'مساعد التمرين في الشات', 'اسأل عن التمرين أو الأكل وانت جوّه التطبيق.', 'Coach in chat', 'Ask about training or food without leaving the app.']
  ];

  var STEPS = [
    ['١', 'جاوب ٦ أسئلة', 'وزنك وطولك وهدفك ومكان تمرينك — دقيقة واحدة.', '1', 'Answer 6 questions', 'Weight, height, goal and where you train. One minute.'],
    ['٢', 'استلم خطتك', 'تمرين وأكل مبنيين على إجاباتك، مش خطة عامة.', '2', 'Get your plan', 'Training and food built on your answers, not a generic plan.'],
    ['٣', 'امشي عليها وسجّل', 'كل ما تسجّل، الخطة بتتحدّث على اللي عملته.', '3', 'Follow it and log', 'The more you log, the more the plan adjusts to you.']
  ];

  var FAQ = [
    ['محتاج نت عشان أستخدم التطبيق؟', 'لأ. التطبيق بيفتح ويشتغل من غير نت، والنسخة السحابية اختيارية لو عايز بياناتك معاك على جهاز تاني.', 'Do I need internet?', 'No. The app opens and works offline; the cloud copy is optional if you want your data on another device.'],
    ['الأكل مصري فعلًا؟', 'أيوه. 1,411 طبق مصري بسعراته، مش قايمة أكل أجنبي مترجم.', 'Is the food actually Egyptian?', 'Yes. 1,411 Egyptian dishes with their calories, not a translated foreign list.'],
    ['إزاي أدفع؟', 'فودافون كاش أو إنستاباي، وبتبعتها وبتتفعّل بعد مراجعتنا. مفيش بيانات كارت.', 'How do I pay?', 'Vodafone Cash or InstaPay, activated after our review. No card details.'],
    ['بياناتي بتروح فين؟', 'سجلّك محفوظ على موبايلك. النسخة السحابية بتنزل لما تختارها، وتقدر تمسحها في أي وقت.', 'Where does my data go?', 'Your log lives on your phone. The cloud copy only when you choose it, and you can delete it any time.'],
    ['أقدر أحذف حسابي؟', 'أيوه، من جوه التطبيق: المزيد ← حذف حسابي وبياناتي.', 'Can I delete my account?', 'Yes, inside the app: More → Delete my account and data.'],
    ['فيه نسخة مجانية؟', 'أيوه، فيها أرقامك اليومية وحاسبة الأوزان والخطوات وسجل التمرين. PRO بيفتح خطة الأكل وبرنامج التمرين المفصّل والتقارير.', 'Is there a free version?', 'Yes: daily numbers, the weight calculator, steps and the workout log. PRO adds the food plan, the detailed program and reports.']
  ];

  var CSS = ''
    + '#rdAboutBtn{margin:10px 0 0;display:block;width:100%;padding:12px 14px;border-radius:14px;cursor:pointer;'
    + 'background:transparent;border:1px solid rgba(255,255,255,.12);color:#cfcabd;font:inherit;font-size:14px;font-weight:800}'
    + '#rdAboutBtn:active{transform:translateY(1px)}'
    + '#rdAbout{position:fixed;inset:0;z-index:9100;display:none;background:#06090a;overflow-y:auto;'
    + '-webkit-overflow-scrolling:touch}'
    + '#rdAbout.on{display:block}'
    + '#rdAbout .wrap{max-width:620px;margin:0 auto;padding:calc(18px + env(safe-area-inset-top,0px)) 18px calc(30px + env(safe-area-inset-bottom,0px))}'
    + '#rdAbout .top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 18px}'
    + '#rdAbout .top b{font-size:20px;color:#f5f2ea}'
    + '#rdAbout .top button{border:0;background:rgba(255,255,255,.07);color:#cfcabd;font:inherit;font-size:13px;font-weight:800;padding:9px 15px;border-radius:999px;cursor:pointer}'
    + '#rdAbout h2{font-size:22px;color:#fff;margin:26px 0 10px;font-weight:900}'
    + '#rdAbout h2 span{color:#e2b24e}'
    + '#rdAbout .abtHero{background:linear-gradient(165deg,rgba(226,178,78,.14),rgba(226,178,78,.03) 60%),#0d1110;'
    + 'border:1px solid rgba(226,178,78,.28);border-radius:20px;padding:16px}'
    + '#rdAbout .abtHero p{margin:0;font-size:14px;line-height:1.8;color:#c9c4b6}'
    + '#rdAbout .fgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}'
    + '#rdAbout .f{background:#0d1110;border:1px solid rgba(255,255,255,.07);border-radius:16px;padding:13px}'
    + '#rdAbout .f i{display:block;margin-bottom:8px;color:#e2b24e}'+ '#rdAbout .f i svg{width:22px;height:22px}'
    + '#rdAbout .f b{display:block;font-size:13.5px;color:#f2efe7;font-weight:800;margin-bottom:4px}'
    + '#rdAbout .f span{font-size:11.5px;line-height:1.65;color:#9a9a9a}'
    + '#rdAbout .step{display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-bottom:1px solid rgba(255,255,255,.06)}'
    + '#rdAbout .step em{flex:0 0 auto;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;'
    + 'background:rgba(226,178,78,.16);border:1px solid rgba(226,178,78,.4);color:#e2b24e;font-style:normal;font-weight:900;font-size:13px}'
    + '#rdAbout .step b{display:block;font-size:14px;color:#f2efe7;margin-bottom:3px}'
    + '#rdAbout .step span{font-size:12.5px;line-height:1.7;color:#9a9a9a}'
    + '#rdAbout details{background:#0d1110;border:1px solid rgba(255,255,255,.07);border-radius:14px;margin:8px 0;padding:2px 14px}'
    + '#rdAbout summary{cursor:pointer;font-size:13.5px;font-weight:800;color:#eee9df;padding:12px 0;list-style:none}'
    + '#rdAbout summary::-webkit-details-marker{display:none}'
    + '#rdAbout details p{margin:0 0 12px;font-size:12.5px;line-height:1.8;color:#9a9a9a}'
    + '#rdAbout .cta{display:flex;gap:10px;margin:24px 0 0}'
    + '#rdAbout .cta button{flex:1;padding:16px 12px;border-radius:16px;border:0;font:inherit;font-size:15px;font-weight:900;cursor:pointer}'
    + '#rdAbout .cta .go{background:linear-gradient(180deg,#f0c25c,#dca93c);color:#141005}'
    + '#rdAbout .cta .alt{background:rgba(255,255,255,.05);border:1px solid rgba(226,178,78,.36);color:#e2b24e}'
    + '#rdAbout .foot{margin:18px 0 0;font-size:11.5px;color:#7d7d7d;text-align:center;line-height:1.7}';

  function css() {
    if (document.getElementById('rdAboutCss')) return;
    var s = document.createElement('style');
    s.id = 'rdAboutCss'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function build() {
    var d = document.getElementById('rdAbout');
    if (d) return d;
    d = document.createElement('div');
    d.id = 'rdAbout';
    var feats = FEATURES.map(function (f) {
      return '<div class="f"><i>' + f[0] + '</i><b>' + T(f[1], f[3]) + '</b><span>' + T(f[2], f[4]) + '</span></div>';
    }).join('');
    var steps = STEPS.map(function (s) {
      return '<div class="step"><em>' + T(s[0], s[3]) + '</em><div><b>' + T(s[1], s[4]) + '</b><span>' + T(s[2], s[5]) + '</span></div></div>';
    }).join('');
    var faq = FAQ.map(function (q) {
      return '<details><summary>' + T(q[0], q[2]) + '</summary><p>' + T(q[1], q[3]) + '</p></details>';
    }).join('');
    d.innerHTML = '<div class="wrap">'
      + '<div class="top"><b>' + T('إيه بمب؟', 'What is Pump?') + '</b>'
      + '<button type="button" id="rdAboutClose">' + T('اقفل', 'Close') + '</button></div>'
      + '<div class="abtHero"><p>' + T('بمب تطبيق تمرين وأكل بالعربي، مبني على بياناتك انت. بتجاوب ٦ أسئلة، بتاخد خطة تمرين وأكل، وكل ما تسجّل بتبقى الخطة أدق.',
        'Pump is a training and food app in Arabic, built on your own numbers. Answer six questions, get a training and food plan, and the plan gets sharper every time you log.') + '</p></div>'
      + '<h2>' + T('اللي جواه', 'What is inside') + '</h2><div class="fgrid">' + feats + '</div>'
      + '<h2>' + T('بيشتغل ', 'How it ') + '<span>' + T('إزاي', 'works') + '</span></h2>' + steps
      + '<h2>' + T('أسئلة شائعة', 'Questions') + '</h2>' + faq
      + '<div class="cta"><button type="button" class="go" id="rdAboutEnter">' + T('ادخل بمب', 'Enter Pump') + '</button>'
      + '<button type="button" class="alt" id="rdAboutPrice">' + T('الأسعار', 'Pricing') + '</button></div>'
      + '<p class="foot">Mohamed Elmasry</p>'
      + '</div>';
    document.body.appendChild(d);
    d.querySelector('#rdAboutClose').addEventListener('click', close);
    d.querySelector('#rdAboutEnter').addEventListener('click', function () {
      close();
      var cta = document.querySelector('#intro .in-cta');
      if (cta) cta.click();
    });
    d.querySelector('#rdAboutPrice').addEventListener('click', function () {
      close();
      if (window.rdPriceOpen) window.rdPriceOpen();
    });
    return d;
  }

  function open() {
    var d = build();
    d.classList.add('on');
    d.scrollTop = 0;
    try { document.body.style.overflow = 'hidden'; } catch (e) {}
  }
  function close() {
    var d = document.getElementById('rdAbout');
    if (d) d.classList.remove('on');
    try { document.body.style.overflow = ''; } catch (e) {}
  }
  window.rdAboutOpen = open;

  function mount() {
    css();
    var body = document.getElementById('v4');
    if (!body || document.getElementById('rdAboutBtn')) return;
    var b = document.createElement('button');
    b.id = 'rdAboutBtn';
    b.type = 'button';
    b.textContent = T('إيه بمب؟ المميزات والأسئلة الشائعة', 'What is Pump? Features and questions');
    b.addEventListener('click', open);
    var price = document.getElementById('rdPrice');
    if (price && price.parentNode === body) price.insertAdjacentElement('afterend', b);
    else body.appendChild(b);
  }

  function boot() {
    mount();
    var n = 0;
    var iv = setInterval(function () { n++; mount(); if (n > 120) clearInterval(iv); }, 500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
