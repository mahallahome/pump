/* v115-i18n-fix.js — تصحيح النصوص الإنجليزية اللي كانت بتطلع نص عربي (إضافة بس)
   المشكلة: قاموس v84 بيترجم بالقطع، فكلمة زي «منها» بتتحوّل لـ «ofها»، والأيام وأسطر
   الحساب مالهاش ترجمة أصلًا. الموديول ده بيشتغل في وضع EN بس وبيصلّح النصوص المعروفة
   بعد كل رسم، من غير ما يلمس أي منطق. */
(function () {
  'use strict';
  if (window.__pumpI18nFix115) return; window.__pumpI18nFix115 = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }

  var DAYS = { 'الأحد': 'Sunday', 'الاتنين': 'Monday', 'الاثنين': 'Monday', 'التلات': 'Tuesday', 'الثلاثاء': 'Tuesday',
    'الأربع': 'Wednesday', 'الأربعاء': 'Wednesday', 'الخميس': 'Thursday', 'الجمعه': 'Friday', 'الجمعة': 'Friday', 'السبت': 'Saturday' };
  var DAY_RX = new RegExp('(' + Object.keys(DAYS).join('|') + ')', 'g');

  var PAIRS = [
    [/^بياناتك$/, 'Your data'],
    [/^بتتحسب منها الخطة$/, 'used to calculate your plan'],
    [/^Doctor غذائي$/, 'Nutrition doctor'],
    [/^دكتور غذائي$/, 'Nutrition doctor'],
    [/^لسه مفيش تمارين مسجلة/, 'No workouts logged yet'],
    [/^لسه مفيش تمرين مسجّل$/, 'No workout logged yet'],
    [/^مفيش تمرين مسجّل$/, 'No workout logged yet'],
    [/^Your current plan: Pro · باقي (\d+) Day$/, 'Your plan: Pro · $1 days left'],
    [/^Your current plan: Pro · باقي (\d+) يوم$/, 'Your plan: Pro · $1 days left'],
    [/^باقي (\d+) يوم$/, '$1 days left'],
    [/^باقي (\d+) Day$/, '$1 days left']
  ];

  function fixText(t) {
    if (!t) return t;
    var s = String(t).trim();
    var out = null;
    for (var i = 0; i < PAIRS.length; i++) {
      var m = s.match(PAIRS[i][0]);
      if (m) { out = s.replace(PAIRS[i][0], PAIRS[i][1]); break; }
    }
    if (out === null && /[ء-ي]/.test(s) && DAY_RX.test(s)) {
      DAY_RX.lastIndex = 0;
      out = s.replace(DAY_RX, function (d) { return DAYS[d] || d; });
    }
    DAY_RX.lastIndex = 0;
    return out;
  }


  /* نصوص المكتبة الطويلة (الشرح المكتوب، الأخطاء، البديل) مكتوبة بالعربي بس.
     في وضع EN بنخفيها بدل ما تسيب عربي على الشاشة — البيانات نفسها بتفضل موجودة وبتظهر في العربي. */
  /* في وضع EN كارت التمرين بيتبني إنجليزي من أوله: اسم إنجليزي + الجرعة + الراحة + المستوى
     + سطر واحد «Written cue available in Arabic». الشرح العربي نفسه مبيترسمش خالص في EN
     (مش إخفاء بـCSS) — وفي وضع العربي كل حاجة زي ما هي. */
  var LEVELS = { 'مبتدئ': 'Beginner', 'متوسط': 'Intermediate', 'متقدم': 'Advanced' };
  function numPair(s) {
    var m = String(s || '').match(/\d+(?:\s*[-–]\s*\d+)?/g) || [];
    return m;
  }

  /* كتل الشرح القديمة (v108p): جرعة + راحة + مستوى بالإنجليزي، والشرح العربي مبيترسمش في EN */
  function buildEnProBlocks() {
    if (!EN()) return 0;
    var vs = document.querySelectorAll('div.v108p');
    var n = 0;
    for (var i = 0; i < vs.length; i++) {
      var el = vs[i];
      if (el.getAttribute('data-en-card') === '1') continue;
      var txt = el.textContent || '';
      var nums = txt.match(/\d+(?:\s*[-–]\s*\d+)?/g) || [];
      var sets = nums[0] || '', reps = nums[1] || '';
      var rest = '';
      var rm = txt.match(/راحة\s*(\d+(?:\s*[-–]\s*\d+)?)/);
      if (rm) rest = rm[1] + 's';
      var lvl = '';
      if (txt.indexOf('مبتدئ') > -1) lvl = 'Beginner';
      else if (txt.indexOf('متوسط') > -1) lvl = 'Intermediate';
      else if (txt.indexOf('متقدم') > -1) lvl = 'Advanced';
      var line = [];
      if (sets && reps) line.push(sets + ' × ' + reps + ' reps');
      if (rest) line.push('Rest ' + rest);
      if (lvl) line.push('Level: ' + lvl);
      el.innerHTML = '<b style="color:var(--ink,#eee)">' + (line.join(' · ') || 'Sets and reps') + '</b>'
        + '<br><span style="opacity:.85">Written cue available in Arabic</span>';
      el.setAttribute('data-en-card', '1');
      n++;
    }
    return n;
  }

  var EQUIP = { 'جهاز': 'Machine', 'كابل': 'Cable', 'بار': 'Barbell', 'دمبل': 'Dumbbell',
    'وزن الجسم': 'Bodyweight', 'عجلة': 'Ab wheel', 'بنش': 'Bench', 'حبل': 'Rope', 'جهاز كابل': 'Cable machine' };
  var __ENMAP = null;
  function enMap() {
    if (__ENMAP) return __ENMAP;
    __ENMAP = {};
    try {
      var L = window.PUMP_EN_NAMES || [];
      for (var i = 0; i < L.length; i++) {
        var e = String(L[i]), k = e.indexOf('|');
        if (k < 1) continue;
        var ar = e.slice(0, k).trim(), en = e.slice(k + 1).trim();
        if (ar && en && !/[\u0600-\u06FF]/.test(en)) __ENMAP[ar] = en;
      }
    } catch (e) {}
    return __ENMAP;
  }
  var __ENMAP_AR = null;
  function arKey(s) {
    return String(s || '').replace(/[A-Za-z][A-Za-z\s-]*/g, ' ').replace(/[^\u0621-\u064A\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function enMapAr() {
    if (__ENMAP_AR) return __ENMAP_AR;
    __ENMAP_AR = {};
    var m = enMap();
    for (var k in m) if (m.hasOwnProperty(k)) { var a = arKey(k); if (a && !__ENMAP_AR[a]) __ENMAP_AR[a] = m[k]; }
    return __ENMAP_AR;
  }
  function enNameOf(ar) {
    var k = String(ar || '').replace(/\s+/g, ' ').trim();
    if (!k) return '';
    var m = enMap();
    if (m[k]) return m[k];
    var ak = arKey(k), ma = enMapAr();
    if (ak && ma[ak]) return ma[ak];
    try { if (typeof window.pumpNameTranslate === 'function') { var x = window.pumpNameTranslate(k); if (x && x !== k && !/[\u0600-\u06FF]/.test(x)) return x; } } catch (e) {}
    return '';
  }
  function buildEnHeadings() {
    if (!EN()) return 0;
    var grid = document.getElementById('exg');
    if (!grid) return 0;
    var h3s = grid.querySelectorAll('h3');
    var EXA = window.EX || [], m = enMap();
    var n = 0;
    for (var i = 0; i < h3s.length; i++) {
      var h = h3s[i], data = EXA[i];
      if (!data) continue;
      var raw = String(data[0] || '').trim();
      var en = m[raw] || (/[\u0600-\u06FF]/.test(raw) ? '' : raw);
      if (!en) en = enNameOf(raw);
      if (!en) continue;
      var eqRaw = String(data[1] || '').trim();
      var eq = EQUIP[eqRaw] || (/^[A-Za-z][A-Za-z\s-]*$/.test(eqRaw) ? eqRaw : '');
      var cur = (h.textContent || '').replace(/\s+/g, ' ').trim();
      if (cur === (en + (eq ? ' ' + eq : ''))) { h.setAttribute('data-en-card', '1'); continue; }
      while (h.firstChild) h.removeChild(h.firstChild);
      h.appendChild(document.createTextNode(en + (eq ? ' ' : '')));
      if (eq) { var sp = document.createElement('span'); sp.className = 'tag'; sp.textContent = eq; h.appendChild(sp); }
      h.setAttribute('data-en-card', '1');
      n++;
    }
    return n;
  }


  /* تاب النصائح (v3): أي جملة عربية طويلة (شرح تمرين) مالهاش ترجمة — بتتشال من الرسم في EN */
  function stripTipsArabic() {
    if (!EN()) return 0;
    var sec = document.getElementById('v3');
    if (!sec) return 0;
    var els = sec.querySelectorAll('p, div, span, li, small, b');
    var n = 0;
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.getAttribute('data-en-card') === '1') continue;
      if (el.children && el.children.length) continue;
      var tx = (el.textContent || '').trim();
      if (tx.length < 18 || !/[\u0600-\u06FF]/.test(tx)) continue;
      if (el.closest && el.closest('svg')) continue;
      if (el.parentNode) el.parentNode.removeChild(el);
      n++;
    }
    return n;
  }

  function buildEnCards() {
    if (!EN()) return 0;
    var lis = document.querySelectorAll('li.lzl');
    var n = 0;
    for (var i = 0; i < lis.length; i++) {
      var li = lis[i];
      if (li.getAttribute('data-en-card') === '1') continue;
      var b = li.querySelector('b');
      var nameAr = b ? (b.textContent || '').trim() : '';
      if (!nameAr) continue;
      var en = nameAr;
      try { if (typeof window.pumpNameTranslate === 'function') { var x = window.pumpNameTranslate(nameAr); if (x && x !== nameAr) en = x; } } catch (e) {}
      if (/[\u0600-\u06FF]/.test(en)) {
        try {
          var EXA = window.EX || [], ENN = window.PUMP_EN_NAMES || [];
          for (var q2 = 0; q2 < EXA.length && q2 < ENN.length; q2++) {
            if (EXA[q2] && String(EXA[q2][0]).trim() === nameAr && ENN[q2] && !/[\u0600-\u06FF]/.test(ENN[q2])) { en = String(ENN[q2]).trim(); break; }
          }
        } catch (e) {}
      }
      if (/[\u0600-\u06FF]/.test(en)) continue;
      var mt = li.querySelector('.mt');
      var doseTxt = mt ? (mt.textContent || '') : '';
      var pr = numPair(doseTxt);
      var sets = pr[0] || '';
      var reps = pr[1] || '';
      var lvl = '';
      var all = li.textContent || '';
      for (var k in LEVELS) if (LEVELS.hasOwnProperty(k) && all.indexOf(k) > -1) { lvl = LEVELS[k]; break; }
      var rest = '';
      var rm = all.match(/راحة\s*(\d+(?:\s*[-–]\s*\d+)?)/);
      if (rm) rest = rm[1] + 's';
      var svg = li.querySelector('svg.lz');
      while (li.firstChild) li.removeChild(li.firstChild);
      if (svg) li.appendChild(svg);
      var box = document.createElement('div');
      var dose = (sets && reps) ? (sets + ' × ' + reps + ' reps') : '';
      box.innerHTML = '<b>' + en.replace(/</g, '') + '</b>'
        + (dose ? '<br><small class="mt">' + dose + '</small>' : '')
        + ((rest || lvl) ? '<div class="note" style="margin:4px 0 0">' + [rest ? 'Rest ' + rest : '', lvl ? 'Level: ' + lvl : ''].filter(Boolean).join(' · ') + '</div>' : '')
        + '<div class="note" style="margin:4px 0 0;opacity:.75">Written cue available in Arabic</div>';
      li.appendChild(box);
      li.setAttribute('data-en-card', '1');
      n++;
    }
    return n;
  }
  var SEL = ['#hdate', '.pform-t', '.pform-s', '#acctP', '#acctH', '#acctMail', '.dh b', '.note', 'small', 'p', 'b', 'span', 'div', 'summary', 'h1', 'h2', 'h3', 'h4', 'li', 'button'];
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1 };

  function pass() {
    if (!EN()) return;
    var nodes = document.querySelectorAll(SEL.join(','));
    var done = 0;
    for (var i = 0; i < nodes.length && i < 4000; i++) {
      var el = nodes[i];
      if (SKIP[el.tagName]) continue;
      if (el.children && el.children.length > 0) continue;   /* العناصر اللي جواها عناصر بنسيبها */
      var t = el.textContent;
      if (!t || !/[ء-ي]/.test(t)) continue;
      var n = fixText(t);
      if (n !== null && n !== t) { el.textContent = n; done++; }
    }
    try { window.__i18nFixed = (window.__i18nFixed || 0) + done; } catch (e) {}
  }

  /* كروت المكتبة كتير (157) وكل واحد فيه رسم SVG — نخلي الرسم برّه الشاشة مؤجّل */
  function css() {
    if (document.getElementById('i18n115css')) return;
    var st = document.createElement('style');
    st.id = 'i18n115css';
    st.textContent = '.lzl{content-visibility:auto;contain-intrinsic-size:auto 190px}';
    document.head.appendChild(st);
  }
  function boot() {
    css();
    pass();
    try { buildEnCards(); buildEnProBlocks(); buildEnHeadings(); stripTipsArabic(); } catch (e) {}
    setTimeout(function(){ pass(); try { buildEnCards(); buildEnProBlocks(); buildEnHeadings(); stripTipsArabic(); } catch (e) {} }, 900);
    setTimeout(function(){ pass(); try { buildEnCards(); buildEnProBlocks(); buildEnHeadings(); stripTipsArabic(); } catch (e) {} }, 2500);
    setTimeout(function(){ pass(); try { buildEnCards(); buildEnProBlocks(); buildEnHeadings(); stripTipsArabic(); } catch (e) {} }, 5000);
    document.addEventListener('click', function () { setTimeout(function(){ pass(); try { buildEnCards(); buildEnProBlocks(); buildEnHeadings(); stripTipsArabic(); } catch (e) {} }, 260); }, true);
    try { document.addEventListener('pump:lang', function () { setTimeout(pass, 60); }); } catch (e) {}
    /* المكتبة بتترسم متأخر (requestIdleCallback)، فبنعيد الكنس كل نص ثانية أول 20 ثانية */
    var n = 0;
    var iv = setInterval(function () {
      try { pass(); buildEnCards(); buildEnProBlocks(); buildEnHeadings(); stripTipsArabic(); } catch (e) {}
      if (++n > 40) clearInterval(iv);
    }, 500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
