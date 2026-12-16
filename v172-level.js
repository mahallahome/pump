/* v172-level.js — سؤال المستوى في أول الدخول (مبتدئ / متوسط / محترف) وبيغيّر الخطة فعلاً
   - السؤال جوّه فورم البداية (index.html) وبيتخزن في الملف الشخصي: g.p.level (1/2/3).
   - مبتدئ: خطة بتمارين جهاز/دامبل/كابل بس، من غير بار ولا رفعة ميتة ولا سكوات خلفي،
     وعدد تمارين أقل في اليوم.
   - متوسط: نفس خطة التطبيق زي ما هي.
   - محترف: نفس الخطة + تمرين زيادة في كل يوم.
   - بيأثر على تاب «تمريني» لأنه بيقرا window.DAYS، وعلى كارت الاستشفاء و«سوبر ست».
   مفيش أي حاجة اتشالت: لو المستوى متوسط، DAYS زي ما هو بالحرف. */
(function () {
  'use strict';
  if (window.__pumpLevel) return; window.__pumpLevel = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }

  function prof() { try { return JSON.parse(localStorage.getItem('gymawi') || '{}') || {}; } catch (e) { return {}; } }
  function saveProf(g) { try { localStorage.setItem('gymawi', JSON.stringify(g)); } catch (e) {} }
  /* المستوى بيتحفظ في مكانين: جوه الملف الشخصي (g.p.level) وفي مفتاح لوحده (pump_level)
     لأن التطبيق بيعيد كتابة gymawi من الفورم، فالمفتاح المستقل بيضمن إن الاختيار مبيضيعش. */
  function level() {
    var v = 0;
    try { v = +localStorage.getItem('pump_level') || 0; } catch (e) {}
    if (!(v >= 1 && v <= 3)) { var g = prof(); v = g && g.p ? +g.p.level : 0; }
    return (v >= 1 && v <= 3) ? v : 2;
  }
  function setLevel(l) {
    try { localStorage.setItem('pump_level', String(l)); } catch (e) {}
    var g = prof(); g.p = g.p || {}; g.p.level = l; saveProf(g);
  }

  /* مبتدئ: جهاز/دامبل/كابل — مفيش بار ولا رفعة ميتة */
  /* مبتدئ: بس التمارين اللي ليها تفاصيل ورسم في التطبيق (EXD) — دامبل/جهاز، مفيش بار
     ولا رفعة ميتة ولا سكوات خلفي. أي id بره EXD بيكسر الرسم، فمش بنستخدمه. */
  var BEGINNER = {
    A:    ['goblet', 'dbpress', 'dbrow', 'ohp', 'crunch'],
    B:    ['bulg', 'incdb', 'dbrow', 'lraise', 'curl'],
    push: ['dbpress', 'incdb', 'ohp', 'lraise', 'tri'],
    pull: ['dbrow', 'curl', 'rear', 'crunch'],
    legs: ['goblet', 'bulg', 'lunge', 'dbcalf'],
    up:   ['dbpress', 'dbrow', 'ohp', 'curl', 'tri'],
    low:  ['goblet', 'bulg', 'lunge', 'dbcalf']
  };
  /* محترف: نفس خطة التطبيق + حركة زيادة من اللي ليهم تفاصيل */
  var ADV_EXTRA = { A: 'tri', B: 'curl', push: 'rear', pull: 'lraise', legs: 'gmorn', up: 'rear', low: 'gmorn' };

  var ORIG = null;
  function snapshot() {
    if (ORIG || !window.DAYS) return;
    ORIG = {};
    Object.keys(window.DAYS).forEach(function (k) { ORIG[k] = window.DAYS[k].slice(); });
  }

  var lastApplied = 0;
  function applyDays() {
    snapshot();
    if (!ORIG) return;
    var lv = level(), k;
    for (k in ORIG) {
      if (lv === 1) window.DAYS[k] = (BEGINNER[k] || ORIG[k]).slice();
      else if (lv === 3) {
        var arr = ORIG[k].slice();
        if (ADV_EXTRA[k] && arr.indexOf(ADV_EXTRA[k]) < 0) arr.push(ADV_EXTRA[k]);
        window.DAYS[k] = arr;
      } else window.DAYS[k] = ORIG[k].slice();
    }
    /* تاب «تمريني» بيرسم من DAYS، فلازم نعيد رسمه لما المستوى يتغيّر (مرة واحدة) */
    if (lastApplied !== lv) {
      lastApplied = lv;
      setTimeout(function () {
        try { if (typeof wkDraw === 'function') wkDraw(); } catch (e) {}
      }, 120);
    }
  }

  /* السؤال في الفورم: بيحفظ في الملف الشخصي وبيعيد بناء الخطة */
  function wireSelect() {
    var sel = document.getElementById('lvl');
    if (!sel || sel.__w) return;
    sel.__w = 1;
    sel.value = String(level());
    sel.addEventListener('change', function () {
      setLevel(+sel.value || 2);
      applyDays();
      try { if (typeof build === 'function') build(); } catch (e) {}
      try { if (typeof planDraw === 'function') planDraw(); } catch (e) {}
      try { if (typeof tab === 'function') tab(1); } catch (e) {}
      setTimeout(function () { setLevel(+sel.value || 2); applyDays(); mountBadge(); }, 500);
      setTimeout(mountBadge, 1200);
    });
  }

  var CSS = ''
    + '#pxLvl{margin:10px 0 0!important;padding:12px 14px!important;display:flex;align-items:center;gap:8px}'
    + '#pxLvl .lvN{font-size:12.5px;color:#9d968a}'
    + '#pxLvl .lvB{margin-inline-start:auto;font-size:12px;font-weight:900;color:#e8e3d5;'
    + 'border:1px solid rgba(255,255,255,.22);border-radius:999px;padding:5px 11px}';

  function css() {
    if (document.getElementById('pxLvlCss')) return;
    var s = document.createElement('style'); s.id = 'pxLvlCss'; s.textContent = CSS; document.head.appendChild(s);
  }

  function mountBadge() {
    css();
    var v7 = document.getElementById('v7');
    if (!v7) return;
    var lv = level();
    var name = lv === 1 ? T('مبتدئ', 'Beginner') : lv === 3 ? T('محترف', 'Advanced') : T('متوسط', 'Intermediate');
    var box = document.getElementById('pxLvl');
    if (!box) {
      box = document.createElement('div');
      box.id = 'pxLvl'; box.className = 'card'; box.setAttribute('data-pmp', '1');
      var workouts = v7.querySelector('#wex');
      if (workouts) workouts.insertAdjacentElement('afterend', box);
      else v7.appendChild(box);
    }
    var txt = '<span class="lvN">' + T('خطتك مبنية على مستوى: ', 'Your plan is built for: ') + '</span><span class="lvB">' + name + '</span>';
    if (box.getAttribute('data-h') !== txt) { box.innerHTML = txt; box.setAttribute('data-h', txt); }
  }

  function boot() {
    applyDays();
    wireSelect();
    mountBadge();
    var n = 0;
    var iv = setInterval(function () {
      n++;
      wireSelect(); applyDays(); mountBadge();
      if (n > 240) clearInterval(iv);
    }, 500);
    document.addEventListener('click', function () { setTimeout(function () { wireSelect(); applyDays(); mountBadge(); }, 350); }, true);
    window.addEventListener('load', function () { applyDays(); setTimeout(applyDays, 1200); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
