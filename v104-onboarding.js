/* v104-onboarding.js — أول تجربة في بمب: ٦ أسئلة، سؤال واحد في الشاشة، وبعدها الخطة.
   ليه: build() كان بيشتغل أول فتح بالقيَم الافتراضية في الفورم (٢٥ سنة / ٧٥ كجم / ١٧٥ سم /
   نشاط ١.٥٥ / تضخيم)، فاي حد جديد كان بيلاقي خطة ٣٠٢٠ سعرة مش بتاعته. دلوقتي مفيش أي حساب
   قبل ما يجاوب، والأرقام كلها صفر لحد ما يدخل بياناته. اللي عنده بيانات محفوظة زي ما هو:
   restore() بيرجّع خطته، والشاشة دي مابتظهرلوش. */
(function () {
  'use strict';
  if (window.__pumpOnb) return;
  window.__pumpOnb = 1;

  var PKEY = 'gymawi';        /* الملف الشخصي + الخطة (نفس مفتاح التطبيق) */
  var OKEY = 'gymawi_onb';    /* تفضيلات الأسئلة: بيتمرن فين + الأكل اللي بيحبه */

  function en() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, b) { return en() ? b : a; }
  function $(id) { return document.getElementById(id); }
  function num(v) { var n = parseFloat(String(v == null ? '' : v).replace(/[^\d.]/g, '')); return isFinite(n) ? n : NaN; }
  function readProfile() { try { return JSON.parse(localStorage.getItem(PKEY) || 'null'); } catch (e) { return null; } }
  function readOnb() { try { var o = JSON.parse(localStorage.getItem(OKEY) || 'null'); return (o && o.v === 1) ? o : null; } catch (e) { return null; } }
  function writeOnb(o) { try { o.v = 1; o.at = Date.now(); localStorage.setItem(OKEY, JSON.stringify(o)); } catch (e) {} }

  function hasPlan() {
    var g = readProfile();
    return !!(g && g.p && g.T && g.T.cal > 0 && g.plan && g.plan.length);
  }
  function hasRealData() {
    var g = readProfile();
    if (!g || !g.p) return false;
    return num(g.p.w) > 0 && num(g.p.h) > 0 && num(g.p.age) > 0;
  }

  /* v394: عضو عنده سجل على السيرفر مش «عضو جديد» — الأونبوردينج ميفتحش عليه. */
  function hasLogHistory() {
    try { if (sessionStorage.getItem('pump_old_member') === '1') return true; } catch (e) {}
    try { if (sessionStorage.getItem('pump_has_log') === '1') return true; } catch (e) {}
    try { return (localStorage.getItem('gymawi_log') || '').length > 200; } catch (e) { return false; }
  }
  function knownSex() {
    var g = readProfile();
    return (g && g.p && (g.p.sex === 'm' || g.p.sex === 'f')) ? g.p.sex : null;
  }

  /* ---------- الأكل اللي نعرضه في السؤال السادس (من قايمة الأكل بتاعتنا) ---------- */
  var FOODS = [
    ['chicken', 'فراخ', 'Chicken'],
    ['beef', 'لحمة', 'Beef'],
    ['fish', 'سمك', 'Fish'],
    ['tuna', 'تونة', 'Tuna'],
    ['egg', 'بيض', 'Eggs'],
    ['qareesh', 'جبنة قريش', 'Cottage cheese'],
    ['yogurt', 'زبادي', 'Yogurt'],
    ['milk', 'لبن', 'Milk'],
    ['rice', 'رز', 'Rice'],
    ['pasta', 'مكرونة', 'Pasta'],
    ['potato', 'بطاطس', 'Potato'],
    ['bread', 'عيش', 'Bread'],
    ['oats', 'شوفان', 'Oats'],
    ['foul', 'فول', 'Fava beans'],
    ['adas', 'عدس', 'Lentils'],
    ['banana', 'موز', 'Banana'],
    ['salad', 'سلطة', 'Salad'],
    ['whey', 'واي بروتين', 'Whey']
  ];

  /* ---------- تفضيلات الأكل: بتتطبّق على اختيار الوجبات ---------- */
  function prefs() {
    var o = readOnb();
    return {
      like: (o && o.like) || [],
      dislike: (o && o.dislike) || []
    };
  }
  function mealHas(meal, keys) {
    if (!meal || !meal[2]) return false;
    for (var i = 0; i < meal[2].length; i++) {
      if (keys.indexOf(meal[2][i][0]) > -1) return true;
    }
    return false;
  }
  function hideMeals(all, keep) {
    /* بنشيل الوجبة من الاختيار من غير ما نغيّر ترتيب المصفوفة، عشان أرقام الوجبات
       اللي محفوظة في الخطة (M) تفضل صح. بنرجّعها في الآخر. */
    var saved = [];
    for (var i = 0; i < all.length; i++) {
      if (keep(all[i])) continue;
      saved.push([i, all[i][2]]);
      all[i][2] = [[null, 0]];
    }
    return function () { for (var j = 0; j < saved.length; j++) all[saved[j][0]][2] = saved[j][1]; };
  }
  function wrapPicker() {
    if (typeof window.pickMeal !== 'function' || window.pickMeal.__onb) return;
    var orig = window.pickMeal;
    var wrapped = function (slot, cal, pro, taken, mk, ex) {
      var all = window.MEALS;
      if (!all || !all.length) return orig.apply(this, arguments);
      var p = prefs();
      var args = arguments;
      function pass(keep) {
        if (!keep) return orig.apply(null, args);
        var un = hideMeals(all, keep), r = null;
        try { r = orig.apply(null, args); } finally { un(); }
        return r;
      }
      var r = null;
      if (p.like.length && (slot === 'l' || slot === 'd')) {
        /* الأول: من غير الأكل اللي مش بيحبه، وبالأكل اللي بيحبه في الغدا والعشا */
        r = pass(function (m) {
          if (p.dislike.length && mealHas(m, p.dislike)) return false;
          return m[0] !== slot || mealHas(m, p.like);
        });
      }
      if (!r && p.dislike.length) r = pass(function (m) { return !mealHas(m, p.dislike); });
      if (!r) r = pass(null);
      return r;
    };
    wrapped.__onb = 1;
    window.pickMeal = wrapped;
  }
  function targets() { try { return (typeof window.T !== 'undefined' && window.T) ? window.T : null; } catch (e) { return null; } }

  /* ---------- ستايل الشاشة ---------- */
  function injectCss() {
    if ($('onbCss')) return;
    var s = document.createElement('style');
    s.id = 'onbCss';
    s.textContent = [
      '#onb{position:fixed;inset:0;z-index:190;display:none;flex-direction:column;color:#f5f2ea;overflow:hidden;',
      'background:radial-gradient(130% 50% at 50% -8%,rgba(233,197,101,.17),rgba(233,197,101,0) 60%),radial-gradient(90% 55% at 50% 106%,rgba(62,207,178,.07),rgba(62,207,178,0) 60%),linear-gradient(180deg,#080c0a,#050806 72%);',
      'padding:calc(env(safe-area-inset-top,0px) + 14px) 20px calc(env(safe-area-inset-bottom,0px) + 14px);font-family:"Tajawal",Tahoma,sans-serif}',
      '#onb.on{display:flex}',
      '#onb::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.5;',
      'background-image:radial-gradient(rgba(255,255,255,.05) 1px,transparent 1px);background-size:3px 3px}',
      '#onb .ob-top{position:relative;display:flex;align-items:center;gap:12px;margin:2px 0 24px}',
      '#onb .ob-back{width:38px;height:38px;flex:0 0 38px;border-radius:12px;border:1px solid rgba(255,255,255,.10);',
      'background:rgba(255,255,255,.05);color:#f5f2ea;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:opacity .2s}',
      '#onb .ob-back svg{width:18px;height:18px}',
      '#onb[dir="rtl"] .ob-back svg{transform:scaleX(-1)}',
      '#onb .ob-back.ghost{opacity:0;pointer-events:none}',
      '#onb .ob-skip{min-width:44px;min-height:44px;flex:0 0 auto;border:0;background:none;color:#8b9791;font-family:inherit;font-size:11.5px;font-weight:800;cursor:pointer;padding:0 6px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;-webkit-tap-highlight-color:transparent;touch-action:manipulation}',
      '#onb .ob-bars{display:flex;gap:5px;flex:1}',
      '#onb .ob-bars i{flex:1;height:4px;border-radius:99px;background:rgba(255,255,255,.10);transition:background .3s,box-shadow .3s}',
      '#onb .ob-bars i.on{background:linear-gradient(90deg,#c99b3f,#f6e2ac);box-shadow:0 0 12px rgba(233,197,101,.35)}',
      '#onb .ob-n{font-size:11.5px;font-weight:800;color:#c9a455;letter-spacing:.5px;font-variant-numeric:tabular-nums;flex:0 0 auto;margin-inline-start:2px;margin-inline-end:8px}',
      '#onb .ob-body{position:relative;flex:1;display:flex;flex-direction:column;justify-content:center;min-height:0;overflow:auto;padding:6px 0 24px}',
      '#onb .ob-body::-webkit-scrollbar{display:none}',
      '#onb .ob-step{animation:obIn .32s cubic-bezier(.2,.7,.2,1)}',
      '@keyframes obIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}',
      '#onb .ob-eyebrow{margin:0 0 10px;font-size:10.5px;font-weight:800;letter-spacing:.16em;color:#c9a455}',
      '#onb h2.ob-q{font-family:"Alexandria","Tajawal",sans-serif;margin:0 0 10px;font-size:30px;line-height:1.24;font-weight:800;letter-spacing:-.6px;color:#fbf8f1}',
      '#onb .ob-sub{margin:0 0 22px;font-size:13.5px;line-height:1.75;color:#8b9791;max-width:34ch}',
      '#onb .ob-flabel{margin:0 0 8px;font-size:11.5px;font-weight:800;color:#8b9791;letter-spacing:.2px}',
      '#onb .ob-sex{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:18px}',
      '#onb .ob-sexc{display:flex;align-items:center;justify-content:center;gap:9px;padding:15px 10px;border-radius:16px;',
      'border:1.5px solid rgba(255,255,255,.10);background:rgba(255,255,255,.035);color:#f5f2ea;font-family:inherit;font-weight:800;font-size:15px;cursor:pointer;transition:.18s}',
      '#onb .ob-sexc svg{width:20px;height:20px;fill:none;stroke:#8b9791;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}',
      '#onb .ob-sexc.on{border-color:rgba(233,197,101,.55);background:linear-gradient(180deg,rgba(233,197,101,.20),rgba(233,197,101,.05));color:#f8e8ba;box-shadow:0 0 0 3px rgba(233,197,101,.10)}',
      '#onb .ob-sexc.on svg{stroke:#e9c565}',
      '#onb .ob-numwrap{display:flex;align-items:center;justify-content:center;gap:12px;border-radius:22px;',
      'border:1.5px solid rgba(255,255,255,.10);background:linear-gradient(180deg,rgba(255,255,255,.055),rgba(255,255,255,.02));',
      'padding:16px 18px;transition:border-color .2s,box-shadow .2s}',
      '#onb .ob-numwrap:focus-within{border-color:rgba(233,197,101,.55);box-shadow:0 0 0 4px rgba(233,197,101,.10)}',
      '#onb .ob-in{flex:1;min-width:0;width:100%;box-sizing:border-box;border:0!important;background:none!important;box-shadow:none!important;border-radius:0!important;margin:0!important;padding:0!important;color:#fff;font-family:"Alexandria","Tajawal",sans-serif;',
      'font-size:44px;font-weight:800;text-align:center;letter-spacing:-1.2px;outline:none;font-variant-numeric:tabular-nums;padding:0}',
      '#onb .ob-in::placeholder{color:rgba(255,255,255,.16)}',
      '#onb .ob-in::-webkit-outer-spin-button,#onb .ob-in::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}',
      '#onb .ob-in{-moz-appearance:textfield;appearance:textfield}',
      '#onb .ob-unit{flex:0 0 auto;font-size:12.5px;font-weight:800;color:#c9a455;background:rgba(233,197,101,.12);',
      'border:1px solid rgba(233,197,101,.22);padding:7px 13px;border-radius:999px;white-space:nowrap}',
      '#onb .ob-list{display:flex;flex-direction:column;gap:10px}',
      '#onb .ob-opt{display:flex;align-items:center;gap:14px;padding:15px 16px;border-radius:18px;border:1.5px solid rgba(255,255,255,.09);',
      'background:rgba(255,255,255,.035);color:#f5f2ea;font-family:inherit;text-align:start;cursor:pointer;width:100%;transition:.18s}',
      '#onb .ob-opt .ob-ic{flex:0 0 44px;height:44px;border-radius:14px;display:flex;align-items:center;justify-content:center;',
      'background:rgba(233,197,101,.10);border:1px solid rgba(233,197,101,.18)}',
      '#onb .ob-opt .ob-ic svg{width:22px;height:22px;fill:none;stroke:#e9c565;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}',
      '#onb .ob-opt .ob-txt{flex:1;min-width:0}',
      '#onb .ob-opt .ob-txt b{display:block;font-family:"Alexandria","Tajawal",sans-serif;font-size:16px;font-weight:800;letter-spacing:-.2px}',
      '#onb .ob-opt .ob-d{display:block;font-size:12.5px;color:#8b9791;margin-top:3px}',
      '#onb .ob-opt .ob-radio{flex:0 0 22px;width:22px;height:22px;border-radius:50%;border:1.5px solid rgba(255,255,255,.18);',
      'display:flex;align-items:center;justify-content:center;transition:.18s}',
      '#onb .ob-opt.on{border-color:rgba(233,197,101,.55);background:linear-gradient(180deg,rgba(233,197,101,.16),rgba(233,197,101,.04));box-shadow:0 0 0 3px rgba(233,197,101,.08)}',
      '#onb .ob-opt.on .ob-radio{border-color:#e9c565;background:#e9c565}',
      '#onb .ob-opt.on .ob-radio::after{content:"";width:8px;height:8px;border-radius:50%;background:#1a1408}',
      '#onb .ob-chips{display:flex;flex-wrap:wrap;gap:8px;max-height:44vh;overflow:auto;padding:2px}',
      '#onb .ob-chip{border:1.5px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#f5f2ea;font-family:inherit;',
      'font-weight:700;font-size:13.5px;padding:10px 15px;border-radius:999px;cursor:pointer;transition:transform .12s,background .18s,border-color .18s}',
      '#onb .ob-chip:active{transform:scale(.96)}',
      '#onb .ob-chip.like{border-color:rgba(67,217,138,.55);background:rgba(67,217,138,.15);color:#bff5d6}',
      '#onb .ob-chip.bad{border-color:rgba(224,98,74,.5);background:rgba(224,98,74,.14);color:#ffc9c0;text-decoration:line-through}',
      '#onb .ob-leg{display:flex;gap:16px;margin-top:14px;font-size:11.5px;color:#8b9791;font-weight:700}',
      '#onb .ob-leg i{display:inline-block;width:9px;height:9px;border-radius:99px;margin-inline-end:6px;vertical-align:0}',
      '#onb .ob-foot{position:relative;margin-top:14px}',
      '#onb .ob-next{width:100%;height:56px;border:0;border-radius:18px;display:flex;align-items:center;justify-content:center;gap:10px;',
      'background:linear-gradient(180deg,#f8e8ba,#e4c37c 56%,#cfa54c);color:#191207;font-family:"Alexandria","Tajawal",sans-serif;',
      'font-weight:800;font-size:16.5px;cursor:pointer;transition:transform .14s,filter .2s;',
      'box-shadow:0 20px 38px -22px rgba(233,197,101,.75),0 1px 0 rgba(255,255,255,.6) inset}',
      '#onb .ob-next:active{transform:scale(.99);filter:brightness(.98)}',
      '#onb .ob-next svg{width:20px;height:20px}',
      '#onb[dir="rtl"] .ob-next svg{transform:scaleX(-1)}',
      '#onb .ob-next[disabled]{background:rgba(255,255,255,.055);color:rgba(245,242,234,.30);box-shadow:none;border:1px solid rgba(255,255,255,.07)}',
      '#onb .ob-hint{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:12px;font-size:11.5px;color:#6f7c75;font-weight:700}',
      '#onb .ob-later{border:0;background:none;color:#c9a455;font-family:inherit;font-size:11.5px;font-weight:800;padding:4px 2px;cursor:pointer;text-decoration:underline;text-underline-offset:3px}',
      '#onb .ob-err{color:#ff9d8d;font-size:12.5px;font-weight:700;margin-top:10px;min-height:16px}',
      '#zero .ob-cta{width:100%;margin-top:4px}',
      '#tw .twrow{display:flex;justify-content:space-between;gap:10px;padding:11px 0;border-top:1px solid rgba(255,255,255,.07);font-size:14px}',
      '#tw .twrow:first-of-type{border-top:0}',
      '#tw .twrow b{font-weight:800}',
      '#tw .twrow span{color:#8b9791;white-space:nowrap}'
    ].join('');
    document.head.appendChild(s);
  }

  /* ---------- حالة الصفر: مفيش خطة قبل البيانات ---------- */
  function zeroCard(msg) {
    return '<div class="card" id="zero">' +
      '<div class="zr"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#e9c565" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c3.6 3.2 6 6.2 6 9.4A6 6 0 0 1 6 12.4C6 9.2 8.4 6.2 12 3z"/><path d="M12 9.4v5M9.6 11.9h4.8"/></svg></div>' +
      '<h3 class="zh">' + T('خطتك لسه مش متحسبة', "Your plan isn\'t calculated yet") + '</h3>' +
      '<p class="zp">' + T('٦ أسئلة سريعة عن جسمك وهدفك، وبعدها سعراتك وخطتك وأكل النهارده جاهزين.', 'Six quick questions about your body and goal, then your calories, plan and today\'s food are ready.') + '</p>' +
      '<div class="zdots"><i class="on"></i><i></i><i></i><i></i><i></i><i></i></div>' +
      (msg ? '<div class="ob-err" style="margin:0 0 12px">' + msg + '</div>' : '') +
      '<button class="btn" onclick="' + (readDraft() ? 'pumpOnbResume()' : 'pumpOnbStart()') + '">'
        + (readDraft()
            ? T('كمّل من حيث ما وقفت — خطوة ' + (Math.min(5, Math.max(0, (readDraft().i || 0))) + 1) + ' من ٦', 'Continue where you left off — step ' + (Math.min(5, Math.max(0, (readDraft().i || 0))) + 1) + ' of 6')
            : T('ابدأ الأسئلة', 'Start the questions'))
        + '</button>' +
      '<div class="note" style="margin-top:12px">' + T('أقل من دقيقة · مفيش أي حساب من غير بياناتك.', 'Under a minute · nothing is calculated without your data.') + '</div>' +
      '</div>';
  }
  function zeroState(msg) {
    var out = $('out');
    if (out) out.innerHTML = zeroCard(msg || '');
    setZeroSub();
  }
  function setZeroSub() {
    var ds = $('dsub');
    if (!ds) return;
    var t = targets();
    if (t && t.cal > 0 && localStorage.getItem('pump_plan_submitted') === '1') return;
    ds.textContent = T('خطتك بتظهر بعد ٦ أسئلة', 'Your plan appears after 6 questions');
  }

  /* ---------- تمرين النهارده ---------- */
  var HOME_W = [
    ['ضغط (بوش أب)', 'Push-up', 3, '8–12', '8–12'],
    ['سكوات بوزن الجسم', 'Bodyweight squat', 3, '12–15', '12–15'],
    ['لانجز', 'Lunges', 3, '10 لكل رجل', '10 each leg'],
    ['جسر المؤخرة', 'Glute bridge', 3, '15', '15'],
    ['بلانك', 'Plank', 3, '30–45 ثانية', '30–45 sec']
  ];
  var START_W = [
    ['مشي سريع', 'Brisk walk', 1, '20 دقيقة', '20 min'],
    ['ضغط على الحيط', 'Wall push-up', 2, '10', '10'],
    ['سكوات للكرسي', 'Chair squat', 2, '10', '10'],
    ['بلانك', 'Plank', 2, '20 ثانية', '20 sec']
  ];
  function exRow(name, sets, reps) {
    return '<div class="twrow"><b>' + name + '</b><span dir="ltr" style="unicode-bidi:isolate">' + sets + ' × ' + reps + '</span></div>';
  }
  function workoutData() {
    var o = readOnb() || {};
    var place = o.place || 'gym';
    var d = new Date().getDay();
    if (place === 'home') return { title: T('تمرين البيت', 'Home workout'), rows: HOME_W.map(function (x) { return exRow(en() ? x[1] : x[0], x[2], en() ? x[4] : x[3]); }) };
    if (place === 'none') return { title: T('بداية خفيفة', 'A light start'), rows: START_W.map(function (x) { return exRow(en() ? x[1] : x[0], x[2], en() ? x[4] : x[3]); }) };
    var split = ['push', 'pull', 'legs'][d % 3];
    var label = { push: T('دفع: صدر + كتف + تراي', 'Push: chest, shoulder, triceps'), pull: T('سحب: ضهر + باي', 'Pull: back, biceps'), legs: T('رجل', 'Legs') }[split];
    var keys = (window.DAYS && window.DAYS[split]) || [];
    var rows = [];
    for (var i = 0; i < keys.length; i++) {
      var e = (window.EXD || {})[keys[i]];
      if (!e) continue;
      var reps = e[2] && e[3] ? (e[2] + '–' + e[3]) : (e[2] || '');
      rows.push(exRow(e[0], e[1], reps));
    }
    if (!rows.length) return null;
    return { title: label, rows: rows };
  }
  function insertWorkout() {
    var out = $('out');
    if (!out) return;
    var old = $('tw');
    if (old) old.parentNode.removeChild(old);
    if (!readOnb()) return;
    var tg = targets();
    if (!(tg && tg.cal > 0)) return;
    var w = workoutData();
    if (!w) return;
    var card = document.createElement('div');
    card.className = 'card';
    card.id = 'tw';
    card.innerHTML = '<div class="dh"><b>' + T('تمرين النهارده', "Today's workout") + '</b><span class="note">' + w.title + '</span></div>' +
      w.rows.join('') +
      '<div class="note" style="margin-top:10px">' + T('اقتراح من مكتبة التمارين. البرنامج الكامل واللوج في «تمريني».', 'A suggestion from the exercise library. The full program and log are in Workouts.') + '</div>' +
      '<button class="btn out" style="margin-top:10px" onclick="tab(7)">' + T('البرنامج الكامل في «تمريني»', 'Full program in Workouts') + '</button>';
    /* بعد كارت «احتياجك اليومي» على طول، قبل وجبات الخطة */
    var cards = out.querySelectorAll('.card');
    if (cards.length > 1) out.insertBefore(card, cards[1]);
    else out.appendChild(card);
  }

  /* ---------- الشاشة ---------- */
  var st = { i: 0, sex: null, w: '', h: '', age: '', goal: '', place: '', like: [], dislike: [], tried: {} };
  var el = null;
  /* v354: إجابات الأونبوردينج بتتحفظ أول بأول في مساحة العضو، فلو الصفحة اتعملها reload
     في نص الأسئلة بيرجع لنفس الخطوة بنفس الإجابات بدل ما يبدأ من الأول. */
  var DKEY = 'gymawi_onb_draft';
  function saveDraft() {
    try {
      localStorage.setItem(DKEY, JSON.stringify({ v: 1, at: Date.now(), i: st.i, sex: st.sex, w: st.w, h: st.h,
        age: st.age, goal: st.goal, place: st.place, like: st.like, dislike: st.dislike }));
    } catch (e) {}
  }
  function readDraft() {
    try {
      var d = JSON.parse(localStorage.getItem(DKEY) || 'null');
      if (!d || d.v !== 1) return null;
      if (!(Date.now() - (+d.at || 0) < 7 * 86400000)) return null;
      return d;
    } catch (e) { return null; }
  }
  function clearDraft() { try { localStorage.removeItem(DKEY); } catch (e) {} }

  function limits() {
    return {
      w: [35, 250], h: [120, 230], age: [13, 90]
    };
  }
  function valid(i) {
    var L = limits();
    if (i === 0) return st.w !== '' && num(st.w) >= L.w[0] && num(st.w) <= L.w[1] && (st.sex === 'm' || st.sex === 'f');
    if (i === 1) return st.h !== '' && num(st.h) >= L.h[0] && num(st.h) <= L.h[1];
    if (i === 2) return st.age !== '' && num(st.age) >= L.age[0] && num(st.age) <= L.age[1];
    if (i === 3) return !!st.goal;
    if (i === 4) return !!st.place;
    return true;
  }
  function errFor(i) {
    if (i === 0) {
      if (st.sex !== 'm' && st.sex !== 'f') return T('اختار النوع الأول.', 'Pick your sex first.');
      if (st.w === '') return '';
      if (num(st.w) < 35 || num(st.w) > 250) return T('الوزن لازم يكون بين ٣٥ و٢٥٠ كيلو.', 'Weight should be 35 to 250 kg.');
    }
    if (i === 1 && st.h !== '' && (num(st.h) < 120 || num(st.h) > 230)) return T('الطول لازم يكون بين ١٢٠ و٢٣٠ سم.', 'Height should be 120 to 230 cm.');
    if (i === 2 && st.age !== '' && (num(st.age) < 13 || num(st.age) > 90)) return T('السن لازم يكون بين ١٣ و٩٠ سنة.', 'Age should be 13 to 90.');
    return '';
  }

  var IC = {
    male: '<circle cx="12" cy="8.6" r="4.3"/><path d="M12 12.9V21M8.4 21h7.2"/>',
    female: '<circle cx="12" cy="8.4" r="4.4"/><path d="M12 12.8V21M8.4 17.2h7.2"/>',
    cut: '<path d="M12 3c3.6 3.2 6 6.2 6 9.4A6 6 0 0 1 6 12.4C6 9.2 8.4 6.2 12 3z"/><path d="M12 9v5"/>',
    keep: '<path d="M12 4v15"/><path d="M5.5 8.5h13"/><path d="M7.8 8.5a4.2 4.2 0 0 0 8.4 0"/><path d="M8 19h8"/>',
    bulk: '<path d="M3.5 9h2.2v6H3.5zM18.3 9h2.2v6h-2.2z"/><path d="M5.7 6.8h2.6v10.4H5.7zM15.7 6.8h2.6v10.4h-2.6z"/><path d="M8.3 11h7.4v2H8.3z"/>',
    gym: '<path d="M3.5 9h2.2v6H3.5zM18.3 9h2.2v6h-2.2z"/><path d="M5.7 6.8h2.6v10.4H5.7zM15.7 6.8h2.6v10.4h-2.6z"/><path d="M8.3 11h7.4v2H8.3z"/>',
    home: '<path d="M4 11.4 12 4l8 7.4"/><path d="M6.6 10.4V20h10.8v-9.6"/><path d="M10.2 20v-4.8h3.6V20"/>',
    walk: '<circle cx="13.2" cy="4.6" r="1.7"/><path d="M11.8 8.2 9.2 11l1.6 3.2-1.4 5.6"/><path d="M11.8 8.2l2.9.8 1.9 3.3"/><path d="M10.8 14.2 14.1 16l1 3.8"/>'
  };
  function icon(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'; }
  var ARN = ['١', '٢', '٣', '٤', '٥', '٦'];
  function eyebrow(i) {
    return '<p class="ob-eyebrow">' + T('الخطوة ' + ARN[i] + ' من ٦', 'Step ' + (i + 1) + ' of 6') + '</p>';
  }
  function numField(val, unit, mode, min, max, step) {
    return '<div class="ob-numwrap"><input class="ob-in" id="obIn" type="number" inputmode="' + mode + '"' +
      (step ? ' step="' + step + '"' : '') + ' min="' + min + '" max="' + max + '" placeholder="00" value="' + (val || '') + '"' +
      ' oninput="pumpOnbVal(this.value)"><span class="ob-unit">' + unit + '</span></div>';
  }

  function stepHtml() {
    var i = st.i, h = '';
    if (i === 0) {
      h += '<div class="ob-step">';
      h += eyebrow(i);
      h += '<h2 class="ob-q">' + T('وزنك كام؟', "What's your weight?") + '</h2>';
      h += '<p class="ob-sub">' + T('الرقم اللي على الميزان الصبح، من غير هدوم تقيلة.', 'The number on the scale in the morning.') + '</p>';
      if (!knownSex()) {
        h += '<div class="ob-flabel">' + T('النوع', 'Sex') + '</div>';
        h += '<div class="ob-sex">' +
          '<button type="button" class="ob-sexc' + (st.sex === 'm' ? ' on' : '') + '" onclick="pumpOnbSex(\'m\')">' + icon(IC.male) + '<b>' + T('ذكر', 'Male') + '</b></button>' +
          '<button type="button" class="ob-sexc' + (st.sex === 'f' ? ' on' : '') + '" onclick="pumpOnbSex(\'f\')">' + icon(IC.female) + '<b>' + T('أنثى', 'Female') + '</b></button>' +
          '</div>';
      }
      h += '<div class="ob-flabel">' + T('الوزن', 'Weight') + '</div>';
      h += numField(st.w, T('كجم', 'kg'), 'decimal', 35, 200, '0.1');
      h += '<div class="ob-err">' + ((st.tried[i] || (st.w !== '' && st.sex !== 'm' && st.sex !== 'f')) ? errFor(i) : '') + '</div></div>';
    } else if (i === 1) {
      h += '<div class="ob-step">';
      h += eyebrow(i);
      h += '<h2 class="ob-q">' + T('طولك كام؟', 'How tall are you?') + '</h2>';
      h += '<p class="ob-sub">' + T('بالسنتيمتر، من غير كسور.', 'In centimetres, whole number.') + '</p>';
      h += '<div class="ob-flabel">' + T('الطول', 'Height') + '</div>';
      h += numField(st.h, T('سم', 'cm'), 'numeric', 130, 220, null);
      h += '<div class="ob-err">' + (st.tried[i] ? errFor(i) : '') + '</div></div>';
    } else if (i === 2) {
      h += '<div class="ob-step">';
      h += eyebrow(i);
      h += '<h2 class="ob-q">' + T('سنك كام؟', 'How old are you?') + '</h2>';
      h += '<p class="ob-sub">' + T('بالسنين.', 'In years.') + '</p>';
      h += '<div class="ob-flabel">' + T('السن', 'Age') + '</div>';
      h += numField(st.age, T('سنة', 'years'), 'numeric', 14, 80, null);
      h += '<div class="ob-err">' + (st.tried[i] ? errFor(i) : '') + '</div></div>';
    } else if (i === 3) {
      h += '<div class="ob-step">';
      h += eyebrow(i);
      h += '<h2 class="ob-q">' + T('هدفك إيه؟', "What's your goal?") + '</h2>';
      h += '<p class="ob-sub">' + T('ده اللي بيحدد سعراتك.', 'This sets your calories.') + '</p>';
      h += '<div class="ob-list">' +
        opt('cut', IC.cut, T('تخسيس', 'Cutting'), T('سعرات أقل من احتياجك', 'Fewer calories than you burn'), st.goal === 'cut') +
        opt('keep', IC.keep, T('تثبيت', 'Maintaining'), T('تاكل زي احتياجك بالظبط', 'Eat exactly what you burn'), st.goal === 'keep') +
        opt('bulk', IC.bulk, T('تضخيم', 'Bulking'), T('سعرات أعلى شوية', 'A bit more calories'), st.goal === 'bulk') +
        '</div></div>';
    } else if (i === 4) {
      h += '<div class="ob-step">';
      h += eyebrow(i);
      h += '<h2 class="ob-q">' + T('بتتمرن فين؟', 'Where do you train?') + '</h2>';
      h += '<p class="ob-sub">' + T('ده بيحدد نشاطك اليومي.', 'This sets your daily activity.') + '</p>';
      h += '<div class="ob-list">' +
        opt('gym', IC.gym, T('جيم', 'Gym'), T('أوزان وأجهزة', 'Weights and machines'), st.place === 'gym') +
        opt('home', IC.home, T('بيت', 'Home'), T('وزن الجسم', 'Bodyweight'), st.place === 'home') +
        opt('none', IC.walk, T('مش بتمرن', "I don't train"), T('هبدأ من الأول', 'Starting from zero'), st.place === 'none') +
        '</div></div>';
    } else {
      h += '<div class="ob-step">';
      h += eyebrow(i);
      h += '<h2 class="ob-q">' + T('أكل بتحبه أو مش بتحبه؟', 'Food you like or dislike?') + '</h2>';
      h += '<p class="ob-sub">' + T('دوسة = بتحبه، دوسة تانية = مش بتحبه، وتالتة ترجّع. اختياري.', 'One tap = you like it, second = you don\'t, third = back. Optional.') + '</p>';
      h += '<div class="ob-chips">';
      for (var f = 0; f < FOODS.length; f++) {
        var k = FOODS[f][0], cls = st.like.indexOf(k) > -1 ? 'like' : (st.dislike.indexOf(k) > -1 ? 'bad' : '');
        h += '<button type="button" class="ob-chip ' + cls + '" onclick="pumpOnbFood(\'' + k + '\')">' + (en() ? FOODS[f][2] : FOODS[f][1]) + '</button>';
      }
      h += '</div>';
      h += '<div class="ob-leg"><span><i style="background:#43d98a"></i>' + T('بحبه', 'I like it') + '</span><span><i style="background:#e0624a"></i>' + T("مش بحبه", "I don't") + '</span></div>';
      h += '</div>';
    }
    return h;
  }
  function opt(v, ic, title, sub, on) {
    return '<button type="button" class="ob-opt ' + (on ? 'on' : '') + '" onclick="pumpOnbPick(\'' + v + '\')">' +
      '<span class="ob-ic">' + icon(ic) + '</span>' +
      '<span class="ob-txt"><b>' + title + '</b><span class="ob-d">' + sub + '</span></span>' +
      '<span class="ob-radio" aria-hidden="true"></span></button>';
  }

  function render() {
    if (!el) return;
    el.setAttribute('dir', en() ? 'ltr' : 'rtl');
    var bars = '';
    for (var i = 0; i < 6; i++) bars += '<i class="' + (i <= st.i ? 'on' : '') + '"></i>';
    var last = st.i === 5;
    var arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M12.5 5.8 18.8 12l-6.3 6.2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    el.innerHTML =
      '<div class="ob-top">' +
        (st.i === 0
          ? '<button class="ob-skip" type="button" onclick="pumpOnbLater()">' + T('بعدين', 'Later') + '</button>'
          : '<button class="ob-back" type="button" onclick="pumpOnbBack()" aria-label="' + T('رجوع', 'Back') + '">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H6M11.5 5.8 5.2 12l6.3 6.2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            '</button>') +
        '<span class="ob-n">' + (st.i + 1) + '/6</span>' +
        '<div class="ob-bars">' + bars + '</div>' +
      '</div>' +
      '<div class="ob-body">' + stepHtml() + '</div>' +
      '<div class="ob-foot">' +
        '<button class="ob-next" id="obNext" type="button" ' + (valid(st.i) ? '' : 'disabled') + ' onclick="pumpOnbNext()">' +
          '<span>' + (last ? T('جهّز خطتي', 'Build my plan') : T('التالي', 'Next')) + '</span>' + arrow +
        '</button>' +
        '<div class="ob-hint"><span>' + (last ? T('دقيقة واحدة وتشوف خطتك', 'One minute to your plan') : T('٦ أسئلة بس · أقل من دقيقة', 'Just 6 questions · under a minute')) + '</span></div>' +
      '</div>';
    var inp = $('obIn');
    if (inp && !('ontouchstart' in window)) setTimeout(function () { try { inp.focus(); } catch (e) {} }, 60);
  }

  function sync() {
    var b = $('obNext');
    if (b) b.disabled = !valid(st.i);
    var e = el && el.querySelector('.ob-err');
    if (!e) return;
    /* v283: the range line shows the moment a number is typed, not only after a tap on a
       disabled button (which a member cannot tap, so he never saw why he was stuck). */
    var m = errFor(st.i);
    if (m && m.indexOf('اختار') === 0 && !st.tried[st.i]) m = '';
    e.textContent = m || '';
  }

  window.pumpOnbVal = function (v) {
    if (st.i === 0) st.w = v;
    else if (st.i === 1) st.h = v;
    else if (st.i === 2) st.age = v;
    saveDraft();
    sync();
  };
  window.pumpOnbSex = function (s) {
    st.sex = s;
    saveDraft();
    var seg = el && el.querySelectorAll('.ob-sexc');
    if (seg && seg.length === 2) {
      seg[0].className = 'ob-sexc' + (s === 'm' ? ' on' : '');
      seg[1].className = 'ob-sexc' + (s === 'f' ? ' on' : '');
    }
    sync();
  };
  window.pumpOnbPick = function (v) {
    if (st.i === 3) st.goal = v; else st.place = v;
    saveDraft();
    render();
    setTimeout(function () { window.pumpOnbNext(); }, 160);
  };
  window.pumpOnbFood = function (k) {
    var li = st.like.indexOf(k), di = st.dislike.indexOf(k);
    if (li > -1) { st.like.splice(li, 1); st.dislike.push(k); }
    else if (di > -1) { st.dislike.splice(di, 1); }
    else { st.like.push(k); }
    saveDraft();
    var chips = el.querySelectorAll('.ob-chip');
    for (var i = 0; i < FOODS.length; i++) {
      var cls = st.like.indexOf(FOODS[i][0]) > -1 ? 'ob-chip like' : (st.dislike.indexOf(FOODS[i][0]) > -1 ? 'ob-chip bad' : 'ob-chip');
      chips[i].className = cls;
    }
  };
  window.pumpOnbBack = function () { if (st.i > 0) { st.i--; saveDraft(); render(); } };
  window.pumpOnbNext = function () {
    if (!valid(st.i)) { st.tried[st.i] = true; sync(); return; }
    if (st.i < 5) { st.i++; st.tried[st.i] = false; saveDraft(); render(); return; }
    finish();
  };
  window.pumpOnbLater = function () { close(); zeroState(); };

  function applyToForm() {
    var s = $('sex'); if (s) s.value = st.sex || 'm';
    var w = $('w'); if (w) w.value = st.w;
    var h = $('h'); if (h) h.value = st.h;
    var a = $('age'); if (a) a.value = st.age;
    var g = $('goal'); if (g) g.value = st.goal;
    var act = $('act'); if (act) act.value = st.place === 'gym' ? '1.55' : (st.place === 'home' ? '1.375' : '1.2');
  }
  function finish() {
    writeOnb({ place: st.place, like: st.like, dislike: st.dislike, sex: st.sex || 'm' });
    clearDraft();
    applyToForm();
    close();
    wrapPicker();
    try { if (typeof window.pumpSubmitPlan === 'function') window.pumpSubmitPlan(); } catch (e) {}
    setTimeout(function () {
      var out = $('out');
      if (out && out.scrollIntoView) { try { out.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { out.scrollIntoView(); } }
    }, 260);
  }

  function open() {
    injectCss();
    if (!el) {
      el = document.createElement('div');
      el.id = 'onb';
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-modal', 'true');
      document.body.appendChild(el);
    }
    var d = readDraft();
    if (d) {
      if (typeof d.i === 'number') st.i = Math.max(0, Math.min(5, d.i));
      if (d.sex) st.sex = d.sex;
      if (d.w != null && d.w !== '') st.w = d.w;
      if (d.h != null && d.h !== '') st.h = d.h;
      if (d.age != null && d.age !== '') st.age = d.age;
      if (d.goal) st.goal = d.goal;
      if (d.place) st.place = d.place;
      if (Array.isArray(d.like)) st.like = d.like;
      if (Array.isArray(d.dislike)) st.dislike = d.dislike;
    }
    var g = readProfile();
    st.sex = st.sex || knownSex();
    st.w = st.w || (g && g.p && g.p.w ? g.p.w : '');
    el.classList.add('on');
    document.documentElement.style.overflow = 'hidden';
    render();
  }
  function close() {
    if (el) el.classList.remove('on');
    document.documentElement.style.overflow = '';
  }
  window.pumpSubmitPlan = function () {
    var L = limits(), wv = num($('w') && $('w').value), hv = num($('h') && $('h').value), av = num($('age') && $('age').value);
    if (!(wv >= L.w[0] && wv <= L.w[1] && hv >= L.h[0] && hv <= L.h[1] && av >= L.age[0] && av <= L.age[1])) {
      if (typeof build === 'function') build();
      return;
    }
    try { if (typeof build === 'function') build(); } catch (e) { return; }
    var expected = { w: String(wv), h: String(hv), age: String(av) }, tries = 0;
    (function confirmBuiltPlan() {
      tries++;
      var g = readProfile();
      if (g && g.p && g.T && +g.T.cal > 0 && num(g.p.w) === wv && num(g.p.h) === hv && num(g.p.age) === av) {
        try { localStorage.setItem('pump_plan_submitted', '1'); } catch (e) {}
        try { if (window.__pumpPlanUI) window.__pumpPlanUI(); } catch (e) {}
        try { if (typeof hDraw === 'function') hDraw(); } catch (e) {}
        return;
      }
      if (tries < 100) setTimeout(confirmBuiltPlan, 50);
    })();
  };
  /* v359: لو العضو عمل حساب وهو في نص الأسئلة، الويزارد بيكمّل من نفس الخطوة،
     ولو إجاباته كاملة الخطة بتتولد وتتحفظ من غير أي دوسة زيادة. */
  window.pumpOnbResume = function () {
    var d = readDraft();
    if (!d) return false;
    if (hasPlan()) { clearDraft(); return false; }
    if (el && el.classList.contains('on')) return false;
    var done = d.w && d.h && d.age && d.goal && d.place;
    st.i = done ? 5 : Math.max(0, Math.min(5, typeof d.i === 'number' ? d.i : 0));
    st.sex = d.sex || null; st.w = d.w || ''; st.h = d.h || ''; st.age = d.age || '';
    st.goal = d.goal || ''; st.place = d.place || '';
    st.like = Array.isArray(d.like) ? d.like : []; st.dislike = Array.isArray(d.dislike) ? d.dislike : [];
    if (done) { finish(); return true; }
    open();
    return true;
  };
  window.pumpOnbStart = function () { st.i = 0; open(); };
  window.pumpOnbOpen = open;

  /* ---------- ربط الشاشة بالتطبيق ---------- */
  function hook() {
    /* draw() بتعيد رسم #out، فبنرجّع كارت تمرين النهارده بعدها */
    if (typeof window.draw === 'function' && !window.draw.__onb) {
      var d = window.draw;
      var wd = function () { var r = d.apply(this, arguments); try { insertWorkout(); } catch (e) {} return r; };
      wd.__onb = 1;
      window.draw = wd;
    }
    /* hDraw بتكتب سطر الهدف فوق الحلقات */
    if (typeof window.hDraw === 'function' && !window.hDraw.__onb) {
      var hd = window.hDraw;
      var wh = function () { var r = hd.apply(this, arguments); try { setZeroSub(); } catch (e) {} return r; };
      wh.__onb = 1;
      window.hDraw = wh;
    }
    /* build: من غير بيانات صح مفيش حساب */
    if (typeof window.build === 'function' && !window.build.__onb) {
      var b = window.build;
      var wb = function () {
        var L = limits(), wv = num($('w') && $('w').value), hv = num($('h') && $('h').value), av = num($('age') && $('age').value);
        var bad = !(wv >= L.w[0] && wv <= L.w[1] && hv >= L.h[0] && hv <= L.h[1] && av >= L.age[0] && av <= L.age[1]);
        if (bad && !hasPlan()) { zeroState(T('اكتب الوزن والطول والسن الأول.', 'Enter weight, height and age first.')); return; }
        return b.apply(this, arguments);
      };
      wb.__onb = 1;
      window.build = wb;
    }
    /* «امسح بيانات الجهاز» يرجّع الشاشة لحالة الصفر من غير خطة قديمة */
    if (typeof window.wipe === 'function' && !window.wipe.__onb) {
      var wp = window.wipe;
      var ww = function () {
        var had = null;
        try { had = localStorage.getItem(PKEY); } catch (e) {}
        var r = wp.apply(this, arguments);
        try {
          if (had && !localStorage.getItem(PKEY)) {
            localStorage.removeItem(OKEY);
            window.T = null;
            window.plan = [];
            zeroState();
          }
        } catch (e) {}
        return r;
      };
      ww.__onb = 1;
      window.wipe = ww;
    }
    /* تغيير اللغة بيعيد رسم الكروت بتاعتنا */
    if (typeof window.langNext === 'function' && !window.langNext.__onb) {
      var l = window.langNext;
      var wl = function () {
        var r = l.apply(this, arguments);
        try {
          if (el && el.classList.contains('on')) render();
          var tg = targets();
          if (!(tg && tg.cal > 0)) zeroState();
          insertWorkout();
        } catch (e) {}
        return r;
      };
      wl.__onb = 1;
      window.langNext = wl;
    }
  }

  function hookAuth() {
    if (typeof window.applyPro !== 'function' || window.applyPro.__onbResume) return;
    var ap = window.applyPro;
    var w = function () {
      var r = ap.apply(this, arguments);
      setTimeout(function () { try { if (!hasPlan()) window.pumpOnbResume(); } catch (e) {} }, 600);
      return r;
    };
    w.__onbResume = 1;
    window.applyPro = w;
  }
  function boot() {
    injectCss();
    hook();
    hookAuth();
    try { if (hasPlan() && readDraft()) clearDraft(); } catch (e) {}
    setTimeout(function () {
      try { if (!hasPlan() && readDraft()) window.pumpOnbResume(); } catch (e) {}
    }, 1800);
    var need = window.__pumpNeedOnboard;
    if (localStorage.getItem('pump_plan_submitted') !== '1') {
      try { if (window.__pumpPlanUI) window.__pumpPlanUI(); } catch (e) {}
    }
    if (need) {
      if (hasLogHistory()) {
        /* v394: عنده سجل — مش عضو جديد */
      } else if (!hasRealData()) {
        zeroState();
        /* بنفتح الأسئلة بعد ما شاشة الدخول تتقفل */
        var waitIntro = function () {
          var intro = $('intro');
          if (intro && !intro.classList.contains('gone') && intro.style.display !== 'none') { setTimeout(waitIntro, 350); return; }
          setTimeout(function () { if (!hasRealData() && !hasLogHistory() && !readOnb()) open(); }, 420);
        };
        waitIntro();
      } else {
        try { if (window.__pumpRemainingPlanForm) window.__pumpRemainingPlanForm(); } catch (e) {}
      }
    } else {
      var tg = targets();
      if (!(tg && tg.cal > 0)) zeroState();
      insertWorkout();
    }
    if (localStorage.getItem('pump_plan_submitted') !== '1') {
      try { if (window.__pumpPlanUI) window.__pumpPlanUI(); } catch (e) {}
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
