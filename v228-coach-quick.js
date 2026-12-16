/* v228-coach-quick.js — إجابات سريعة جوه شاشة مساعد التمرين، محسوبة من بيانات المستخدم نفسه
   (أهدافه في T، ووزنه من ملفه) ومن قاعدة الأكل في التطبيق. مفيش أي رقم مخترع، ومفيش ادعاء طبي:
   كل إجابة بتقفل بسطر إنها حسابات وقواعد ثابتة مش نصيحة طبية. */
(function () {
  'use strict';
  if (window.__pumpCoachQuick228) return;
  window.__pumpCoachQuick228 = 1;

  function isEN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T_(ar, en) { return isEN() ? en : ar; }
  function num(v) { v = +v; return isFinite(v) ? v : 0; }

  function profile() {
    try {
      var raw = localStorage.getItem('gymawi');
      var g = raw ? JSON.parse(raw) : null;
      return (g && g.p) ? g.p : null;
    } catch (e) { return null; }
  }
  function targets() {
    try { if (typeof T !== 'undefined' && T) return T; } catch (e) {}
    return null;
  }
  function weight() {
    var p = profile();
    return p ? num(p.w) : 0;
  }

  /* أعلى الأطباق بروتين لكل 100 جم من قاعدة التطبيق نفسها */
  function proteinDishes(n) {
    var F = window.F || {};
    var rows = [];
    var SUPP = /بروتين|بودرة|واي|كازين|مكمل|بار|سيرم|مالتو|protein|whey|casein|powder|bar/i;
    var EGY = /فول|عدس|قريش|فراخ|لحمة|لحم|سمك|بيض|جبن|بسطرمة|كبدة|حمص|تونة|لبن|زبادي|شوفان|فطير|كشري/;
    for (var k in F) {
      var f = F[k];
      if (!f || !f.n || !num(f.p)) continue;
      if (SUPP.test(f.n)) continue;
      rows.push({ n: f.n, p: num(f.p), c: num(f.c), eg: EGY.test(f.n) ? 1 : 0 });
    }
    rows.sort(function (a, b) { return (b.eg - a.eg) || (b.p - a.p); });
    var out = [], seen = {};
    for (var i = 0; i < rows.length && out.length < n; i++) {
      if (seen[rows[i].n]) continue;
      seen[rows[i].n] = 1;
      out.push(rows[i]);
    }
    return out;
  }

  function answers() {
    var t = targets(), w = weight();
    var out = [];
    var pro = t ? num(t.pro) : 0, cal = t ? num(t.cal) : 0;

    out.push({
      q: T_('البروتين اليومي', 'Daily protein'),
      a: pro
        ? T_('هدفك في خطتك ' + pro + ' جم بروتين في اليوم' + (w ? ' (حوالي ' + (Math.round(pro / w * 10) / 10) + ' جم لكل كيلو من وزنك ' + w + ' كجم)' : '') + '. وزّعه على 3-4 وجبات، كل وجبة فيها مصدر بروتين: فراخ، لحمة، سمك، بيض، جبنة قريش، أو عدس.',
             'Your plan sets ' + pro + ' g of protein a day' + (w ? ' (about ' + (Math.round(pro / w * 10) / 10) + ' g per kg of your ' + w + ' kg)' : '') + '. Spread it over 3-4 meals, each with a protein source: chicken, beef, fish, eggs, cottage cheese or lentils.')
        : T_('لسه مفيش خطة محسوبة على بياناتك — ادخل بياناتك من «خطتي» وأنا أحسبلك البروتين.', 'No plan on your numbers yet — enter your details in My plan and I will work out your protein.')
    });

    out.push({
      q: T_('تضخيم', 'Bulking'),
      a: T_('قاعدة التطبيق في التضخيم: زيادة حوالي 350 سعرة فوق احتياجك، وبروتين 2 جم لكل كيلو من وزنك.' +
            (cal ? ' بخطتك الحالية ده معناه حوالي ' + cal + ' سعرة و' + pro + ' جم بروتين.' : '') +
            ' الزيادة الأسبوعية المعقولة 0.25-0.5% من وزنك؛ لو بتزيد أسرع من كده قلّل السعرات شوية.',
            'The app\'s bulking rule: about 350 kcal above maintenance, with 2 g of protein per kg of bodyweight.' +
            (cal ? ' On your current plan that is about ' + cal + ' kcal and ' + pro + ' g protein.' : '') +
            ' A sensible weekly gain is 0.25-0.5% of bodyweight; if you gain faster, ease the calories down.')
    });

    out.push({
      q: T_('تنشيف', 'Cutting'),
      a: T_('قاعدة التطبيق في التنشيف: نقص حوالي 450 سعرة عن احتياجك، وبروتين 2.2 جم لكل كيلو، مع الحفاظ على الأوزان في التمرين.' +
            (cal ? ' خطتك الحالية حوالي ' + cal + ' سعرة و' + pro + ' جم بروتين.' : '') +
            ' النزول المعقول 0.5-1% من وزنك في الأسبوع؛ لو بتنزل أسرع بكتير زوّد السعرات شوية.',
            'The app\'s cutting rule: about 450 kcal below maintenance, protein at 2.2 g per kg, and keep your lifting loads.' +
            (cal ? ' Your current plan is about ' + cal + ' kcal and ' + pro + ' g protein.' : '') +
            ' A sensible loss is 0.5-1% of bodyweight per week; if you drop much faster, add some calories back.')
    });

    var dishes = proteinDishes(3);
    out.push({
      q: T_('بدائل مصرية عالية البروتين', 'Egyptian high-protein swaps'),
      a: dishes.length
        ? T_('أعلى أطباق البروتين في قاعدة التطبيق لكل 100 جم: ' + dishes.map(function (d) { return d.n + ' (' + d.p + ' جم بروتين، ' + d.c + ' سعرة)'; }).join(' · ') + '. تقدر تبدّل أي وجبة في خطتك بواحد منهم من «الأكل».',
             'Highest-protein items in the app database per 100 g: ' + dishes.map(function (d) { return d.n + ' (' + d.p + ' g protein, ' + d.c + ' kcal)'; }).join(' · ') + '. You can swap any meal in your plan for one of them from the Food tab.')
        : T_('قاعدة الأكل لسه بتحمّل — افتح تبويب «الأكل» وجرّب تاني.', 'The food database is still loading — open the Food tab and try again.')
    });

    return out;
  }

  var ID = 'p228quick';
  function mount() {
    var sec = document.getElementById('v5');
    if (!sec) return;
    if (document.getElementById(ID)) return;
    var card = document.createElement('div');
    card.id = ID;
    card.className = 'card';
    card.style.cssText = 'margin:10px 0 12px';
    var list = answers();
    var html = '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">' +
      '<b style="font-size:15px">' + T_('إجابات سريعة من بياناتك', 'Quick answers from your data') + '</b>' +
      '<span style="font-size:11px;color:#8b9791">' + T_('قواعد + أرقامك', 'Rules + your numbers') + '</span></div>';
    for (var i = 0; i < list.length; i++) {
      html += '<details style="border-top:1px solid #232326;padding:8px 0">' +
        '<summary style="cursor:pointer;font-size:14px;font-weight:700">' + list[i].q + '</summary>' +
        '<p style="margin:8px 0 0;font-size:13.5px;line-height:1.8;color:#cfcac0">' + list[i].a + '</p></details>';
    }
    html += '<p style="margin:10px 0 0;font-size:11.5px;color:#8b9791">' +
      T_('دي حسابات من خطتك وقواعد ثابتة في التطبيق، مش نصيحة طبية. لو عندك حالة صحية أو أدوية، اسأل دكتور.', 'These are calculations from your plan and fixed app rules, not medical advice. If you have a health condition or take medication, ask a doctor.') + '</p>';
    card.innerHTML = html;
    sec.insertBefore(card, sec.firstChild);
  }

  function boot() {
    mount();
    setTimeout(mount, 1200);
    setTimeout(mount, 3000);
    setTimeout(mount, 7000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
