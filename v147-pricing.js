/* v147-pricing.js — الأسعار والباقات قبل التسجيل (بند 2 في قايمة محمد)
   على شاشة الدخول فيه لينك «الأسعار والباقات» بيفتح شيت فيه:
   - الباقات بأسعارها من window.PLANS (نفس أرقام التطبيق، مش مكتوبة بإيدي).
   - الفرق بين المجاني و PRO: قايمة PRO بتتقري من نص التطبيق نفسه (.paywall .pwf li)،
     وقايمة المجاني هي الكروت اللي فعلًا بتظهر من غير اشتراك.
   إضافة بس: مفيش حاجة قديمة اتغيرت. */
(function () {
  'use strict';
  if (window.__pumpPrice) return; window.__pumpPrice = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  var FREE_AR = ['أرقامك اليومية: سعرات، بروتين، مياه', 'حاسبة الأوزان والأطباق والتسخين', 'عدّاد الخطوات بحساس الموبايل',
    'مجموعات كل عضلة آخر ٧ أيام', 'برامج التمرين وسجل التمرين والوزن', 'بياناتك وخطتك الأساسية'];
  var FREE_EN = ['Your daily numbers: calories, protein, water', 'Barbell and plate calculator with warm-up sets',
    'Step counter from the phone sensor', 'Weekly sets per muscle group', 'Workout programs, workout and weight log', 'Your profile and base plan'];

  var CSS = ''
    + '#rdPrice{margin:14px 0 0;display:block;width:100%;padding:12px 14px;border-radius:14px;cursor:pointer;'
    + 'background:rgba(255,255,255,.03);border:1px solid rgba(226,178,78,.34);color:#e2b24e;'
    + 'font:inherit;font-size:14px;font-weight:800;text-align:center}'
    + '#rdPrice:active{transform:translateY(1px)}'
    + '#rdPsheet{position:fixed;inset:0;z-index:9000;display:none;align-items:flex-end;justify-content:center;'
    + 'background:rgba(0,0,0,.62);backdrop-filter:blur(3px)}'
    + '#rdPsheet.on{display:flex}'
    + '#rdPsheet .sh{width:min(560px,100%);max-height:92vh;overflow:auto;background:#0b0f0c;'
    + 'border:1px solid rgba(226,178,78,.26);border-radius:22px 22px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom,0px))}'
    + '#rdPsheet .hd{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 12px}'
    + '#rdPsheet .hd b{font-size:19px;color:#f5f2ea}'
    + '#rdPsheet .hd button{border:0;background:rgba(255,255,255,.06);color:#cfcabd;font:inherit;font-size:13px;'
    + 'font-weight:700;padding:8px 14px;border-radius:999px;cursor:pointer}'
    + '#rdPsheet .plans{display:flex;gap:10px;margin:0 0 14px}'
    + '#rdPsheet .plan{flex:1;padding:14px 12px;border-radius:16px;text-align:center;'
    + 'background:linear-gradient(165deg,rgba(226,178,78,.14),rgba(226,178,78,.03) 60%),#101010;'
    + 'border:1px solid rgba(226,178,78,.30)}'
    + '#rdPsheet .plan b{display:block;font-size:13px;color:#e8d7ab;font-weight:800}'
    + '#rdPsheet .plan strong{display:block;font-size:26px;color:#fff;font-weight:900;margin:6px 0 2px;direction:ltr}'
    + '#rdPsheet .plan span{display:block;font-size:11.5px;color:#9a9a9a}'
    + '#rdPsheet .plan .off{display:inline-block;margin-top:9px;font-size:11px;font-weight:800;color:#141005;'
    + 'background:#e2b24e;border-radius:999px;padding:3px 9px}'
    + '#rdPsheet h4{margin:16px 0 8px;font-size:14px;color:#f5f2ea}'
    + '#rdPsheet ul{margin:0;padding:0;list-style:none}'
    + '#rdPsheet li{display:flex;gap:8px;font-size:13px;line-height:1.6;color:#c9c4b6;padding:6px 0;'
    + 'border-bottom:1px solid rgba(255,255,255,.05)}'
    + '#rdPsheet li i{flex:0 0 auto;font-style:normal;color:#e2b24e;font-weight:900}'
    + '#rdPsheet li.free i{color:#7f8a83}'
    + '#rdPsheet .cta{display:flex;gap:10px;margin:16px 0 0}'
    + '#rdPsheet .cta button{flex:1;padding:15px 12px;border-radius:15px;border:0;font:inherit;font-size:15px;font-weight:900;cursor:pointer}'
    + '#rdPsheet .cta .go{background:linear-gradient(180deg,#f0c25c,#dca93c);color:#141005}'
    + '#rdPsheet .cta .alt{background:rgba(255,255,255,.05);border:1px solid rgba(226,178,78,.36);color:#e2b24e}'
    + '#rdPsheet .note{font-size:11.5px;color:#8d8d8d;margin:12px 0 0;line-height:1.7}';

  function css() {
    if (document.getElementById('rdPCss')) return;
    var s = document.createElement('style');
    s.id = 'rdPCss'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function plans() {
    var P = window.PLANS || {}, out = [];
    Object.keys(P).sort(function (a, b) { return a - b; }).forEach(function (d) {
      out.push({ d: +d, p: P[d].p });
    });
    return out;
  }

  function proFeatures() {
    var li = document.querySelectorAll('.paywall .pwf li'), out = [];
    for (var i = 0; i < li.length; i++) {
      var t = (li[i].textContent || '').trim();
      if (t && out.indexOf(t) < 0) out.push(t);
    }
    if (!out.length) {
      out = EN()
        ? ['A full week of meals with a shopping list', 'A detailed training program with weight tracking',
           'Your training assistant, weight and progress tracking', 'Weekly reports, recipes and a barcode scanner']
        : ['خطة أكل لأسبوع كامل مع قايمة مشتريات', 'برنامج تمرين مفصّل ومتابعة الأوزان',
           'مساعد التمرين ومتابعة وزنك وتطورك', 'تقارير أسبوعية ووصفات وماسح الباركود'];
    }
    return out;
  }

  function money(n) { return fmt(n) + ' ' + T('جنيه', 'EGP'); }

  function sheet() {
    var s = document.getElementById('rdPsheet');
    if (s) return s;
    s = document.createElement('div');
    s.id = 'rdPsheet';
    s.innerHTML = '<div class="sh" role="dialog" aria-modal="true">'
      + '<div class="hd"><b>' + T('الأسعار والباقات', 'Plans and pricing') + '</b>'
      + '<button type="button" id="rdPclose">' + T('اقفل', 'Close') + '</button></div>'
      + '<div class="plans" id="rdPplans"></div>'
      + '<h4>' + T('من غير اشتراك (مجاني)', 'Free, no subscription') + '</h4><ul id="rdPfree"></ul>'
      + '<h4>' + T('مع PRO', 'With PRO') + '</h4><ul id="rdPpro"></ul>'
      + '<div class="cta"><button type="button" class="go" id="rdPenter">' + T('ادخل بمب', 'Enter Pump') + '</button>'
      + '<button type="button" class="alt" id="rdPbuy">' + T('شوف الباقات كاملة', 'See the full plans') + '</button></div>'
      + '<p class="note">' + T('الدفع حاليًا تحويل فودافون كاش أو إنستاباي، والتفعيل بمراجعة مننا. أسعار الباقات زي ما هي في التطبيق.',
        'Payment is currently a Vodafone Cash or InstaPay transfer, activated after our review. Prices are the app\'s own.') + '</p>'
      + '</div>';
    document.body.appendChild(s);
    s.addEventListener('click', function (e) { if (e.target === s) close(); });
    s.querySelector('#rdPclose').addEventListener('click', close);
    s.querySelector('#rdPenter').addEventListener('click', function () {
      close();
      var cta = document.querySelector('#intro .in-cta');
      if (cta) cta.click();
    });
    s.querySelector('#rdPbuy').addEventListener('click', function () {
      close();
      var cta = document.querySelector('#intro .in-cta');
      if (cta) cta.click();
      setTimeout(function () { try { tab(6); } catch (e) {} }, 900);
    });
    return s;
  }

  function fill() {
    var box = document.getElementById('rdPplans');
    if (!box) return;
    var ps = plans(), monthly = ps.filter(function (x) { return x.d === 30; })[0];
    box.innerHTML = ps.map(function (x) {
      var lab = x.d === 365 ? T('سنة', 'Yearly') : x.d === 30 ? T('شهر', 'Monthly') : x.d + ' ' + T('يوم', 'days');
      var unit = x.d === 365 ? T('جنيه / سنة', 'EGP / year') : T('جنيه / شهر', 'EGP / month');
      var off = '';
      if (x.d === 365 && monthly) {
        var pct = Math.round((1 - x.p / (monthly.p * 12)) * 100);
        if (pct > 0) off = '<span class="off">' + T('خصم ', 'Save ') + pct + '%</span>';
      }
      return '<div class="plan"><b>' + lab + '</b><strong>' + fmt(x.p) + '</strong><span>' + unit + '</span>' + off + '</div>';
    }).join('');

    var free = document.getElementById('rdPfree');
    if (free) {
      free.innerHTML = (EN() ? FREE_EN : FREE_AR).map(function (t) {
        return '<li class="free"><i>✓</i><span>' + t + '</span></li>';
      }).join('');
    }
    var pro = document.getElementById('rdPpro');
    if (pro) {
      pro.innerHTML = proFeatures().map(function (t) {
        return '<li><i>★</i><span>' + t + '</span></li>';
      }).join('');
    }
  }

  function open() {
    var s = sheet();
    fill();
    s.classList.add('on');
    try { document.body.style.overflow = 'hidden'; } catch (e) {}
  }
  function close() {
    var s = document.getElementById('rdPsheet');
    if (s) s.classList.remove('on');
    try { document.body.style.overflow = ''; } catch (e) {}
  }
  window.rdPriceOpen = open;

  function mount() {
    css();
    var body = document.getElementById('v4');
    if (!body || document.getElementById('rdPrice')) return;
    var b = document.createElement('button');
    b.id = 'rdPrice';
    b.type = 'button';
    b.textContent = T('الأسعار والباقات · إيه الفرق بين المجاني و PRO', 'Plans and pricing · free vs PRO');
    b.addEventListener('click', open);
    var anchor = document.getElementById('pumpInstallHome') || document.querySelector('#intro .in-cta');
    if (anchor && anchor.parentNode === body) anchor.insertAdjacentElement('afterend', b);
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
