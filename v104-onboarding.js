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
      '#onb{position:fixed;inset:0;z-index:190;display:none;flex-direction:column;background:radial-gradient(120% 60% at 50% 0%,#14261d 0%,#0a0f0c 55%,#060a08 100%);color:#f2f1ea;padding:calc(env(safe-area-inset-top,0px) + 16px) 18px calc(env(safe-area-inset-bottom,0px) + 16px);font-family:inherit}',
      '#onb.on{display:flex}',
      '#onb .ob-top{display:flex;align-items:center;gap:10px;margin-bottom:22px}',
      '#onb .ob-bars{display:flex;gap:5px;flex:1}',
      '#onb .ob-bars i{flex:1;height:4px;border-radius:99px;background:rgba(255,255,255,.12);transition:background .25s}',
      '#onb .ob-bars i.on{background:linear-gradient(90deg,#f0d38d,#c9a455)}',
      '#onb .ob-n{font-size:12px;font-weight:700;color:#97a39c;letter-spacing:.5px;min-width:34px;text-align:center}',
      '#onb .ob-later{border:0;background:none;color:#97a39c;font-family:inherit;font-size:13px;font-weight:700;padding:6px 2px;cursor:pointer}',
      '#onb .ob-body{flex:1;display:flex;flex-direction:column;justify-content:center;min-height:0}',
      '#onb .ob-step{animation:obIn .26s cubic-bezier(.2,.7,.2,1)}',
      '@keyframes obIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}',
      '#onb h2.ob-q{margin:0 0 8px;font-size:27px;line-height:1.25;font-weight:800;letter-spacing:-.2px}',
      '#onb .ob-sub{margin:0 0 20px;font-size:14px;line-height:1.75;color:#97a39c}',
      '#onb .ob-seg{display:flex;gap:8px;margin-bottom:18px}',
      '#onb .ob-seg button{flex:1;padding:12px 6px;border-radius:14px;border:1.5px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);color:#f2f1ea;font-family:inherit;font-weight:800;font-size:15px;cursor:pointer}',
      '#onb .ob-seg button.on{border-color:#e2c37d;background:linear-gradient(180deg,rgba(240,211,141,.22),rgba(201,164,85,.12));color:#f7e7bf}',
      '#onb .ob-in{width:100%;box-sizing:border-box;padding:14px 16px;border-radius:18px;border:1.5px solid rgba(255,255,255,.16);background:rgba(255,255,255,.05);color:#fff;font-family:inherit;font-size:34px;font-weight:800;text-align:center;letter-spacing:.5px;outline:none}',
      '#onb .ob-in:focus{border-color:#e2c37d;box-shadow:0 0 0 4px rgba(226,195,125,.12)}',
      '#onb .ob-in::-webkit-outer-spin-button,#onb .ob-in::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}',
      '#onb .ob-in{-moz-appearance:textfield;appearance:textfield}',
      '#onb .ob-unit{display:block;text-align:center;color:#97a39c;font-size:13px;font-weight:700;margin-top:10px}',
      '#onb .ob-list{display:flex;flex-direction:column;gap:10px}',
      '#onb .ob-opt{display:flex;align-items:center;gap:12px;padding:15px 16px;border-radius:18px;border:1.5px solid rgba(255,255,255,.13);background:rgba(255,255,255,.04);color:#f2f1ea;font-family:inherit;text-align:start;cursor:pointer;width:100%}',
      '#onb .ob-opt b{display:block;font-size:17px;font-weight:800}',
      '#onb .ob-opt span{display:block;font-size:12.5px;color:#97a39c;margin-top:3px}',
      '#onb .ob-opt .ob-ic{flex:0 0 38px;height:38px;border-radius:12px;background:rgba(255,255,255,.06);display:flex;align-items:center;justify-content:center;font-size:19px}',
      '#onb .ob-opt.on{border-color:#e2c37d;background:linear-gradient(180deg,rgba(240,211,141,.2),rgba(201,164,85,.08))}',
      '#onb .ob-opt.on b{color:#f7e7bf}',
      '#onb .ob-chips{display:flex;flex-wrap:wrap;gap:8px;max-height:46vh;overflow:auto;padding:2px}',
      '#onb .ob-chip{border:1.5px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);color:#f2f1ea;font-family:inherit;font-weight:700;font-size:14px;padding:10px 14px;border-radius:99px;cursor:pointer;transition:transform .12s}',
      '#onb .ob-chip:active{transform:scale(.96)}',
      '#onb .ob-chip.like{border-color:#43d98a;background:rgba(67,217,138,.16);color:#bff5d6}',
      '#onb .ob-chip.bad{border-color:#e0624a;background:rgba(224,98,74,.16);color:#ffc9c0;text-decoration:line-through}',
      '#onb .ob-leg{display:flex;gap:14px;margin-top:14px;font-size:12px;color:#97a39c}',
      '#onb .ob-leg i{display:inline-block;width:10px;height:10px;border-radius:99px;margin-inline-end:5px;vertical-align:-1px}',
      '#onb .ob-foot{display:flex;gap:10px;margin-top:18px}',
      '#onb .ob-foot .btn{flex:1;margin:0;padding:15px;font-size:16px;border-radius:16px}',
      '#onb .ob-foot .ob-back{flex:0 0 96px;background:rgba(255,255,255,.06)!important;border:1px solid rgba(255,255,255,.14)!important;color:#f2f1ea!important;box-shadow:none!important}',
      '#onb .btn[disabled]{opacity:.45;box-shadow:none}',
      '#onb .ob-err{color:#ff9d8d;font-size:13px;font-weight:700;margin-top:10px;min-height:18px}',
      '#zero .ob-cta{width:100%;margin-top:4px}',
      '#tw .twrow{display:flex;justify-content:space-between;gap:10px;padding:9px 0;border-top:1px solid var(--line);font-size:14px}',
      '#tw .twrow:first-of-type{border-top:0}',
      '#tw .twrow b{font-weight:800}',
      '#tw .twrow span{color:var(--mute);white-space:nowrap}'
    ].join('');
    document.head.appendChild(s);
  }

  /* ---------- حالة الصفر: مفيش خطة قبل البيانات ---------- */
  function zeroCard(msg) {
    return '<div class="card" id="zero">' +
      '<div class="dh"><b>' + T('خطتك لسه مش متحسبة', "Your plan isn't calculated yet") + '</b><span class="note">' + T('صفر لحد ما تدخل بياناتك', 'Zero until you enter your data') + '</span></div>' +
      '<p class="note" style="margin:0 0 10px;line-height:1.85">' +
      T('كل الأرقام فوق صفر لأننا محتاجين بياناتك الأول. ٦ أسئلة سريعة، وبعدها سعراتك وخطتك وأكل النهارده.', 'Every number above is zero because we need your data first. Six quick questions, then your calories, your plan and today\'s food.') +
      '</p>' +
      (msg ? '<div class="ob-err" style="margin:0 0 10px">' + msg + '</div>' : '') +
      '<button class="btn ob-cta" onclick="pumpOnbStart()">' + T('ابدأ الأسئلة (٦ أسئلة)', 'Start the 6 questions') + '</button>' +
      '<div class="note" style="margin-top:10px">' + T('مفيش أي حساب تلقائي من غير بياناتك.', 'Nothing is calculated without your data.') + '</div>' +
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
    if (t && t.cal > 0) return;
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

  function limits() {
    return {
      w: [35, 200], h: [130, 220], age: [14, 80]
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
      if (num(st.w) < 35 || num(st.w) > 200) return T('الوزن بين ٣٥ و٢٠٠ كيلو.', 'Weight should be 35 to 200 kg.');
    }
    if (i === 1 && st.h !== '' && (num(st.h) < 130 || num(st.h) > 220)) return T('الطول بين ١٣٠ و٢٢٠ سم.', 'Height should be 130 to 220 cm.');
    if (i === 2 && st.age !== '' && (num(st.age) < 14 || num(st.age) > 80)) return T('السن بين ١٤ و٨٠ سنة.', 'Age should be 14 to 80.');
    return '';
  }

  function stepHtml() {
    var i = st.i, h = '';
    if (i === 0) {
      h += '<div class="ob-step">';
      h += '<h2 class="ob-q">' + T('وزنك كام؟', "What's your weight?") + '</h2>';
      h += '<p class="ob-sub">' + T('بالكيلو، الرقم اللي على الميزان الصبح.', 'In kg, the number on the scale in the morning.') + '</p>';
      if (!knownSex()) {
        h += '<div class="ob-seg">' +
          '<button type="button" class="' + (st.sex === 'm' ? 'on' : '') + '" onclick="pumpOnbSex(\'m\')">' + T('ذكر', 'Male') + '</button>' +
          '<button type="button" class="' + (st.sex === 'f' ? 'on' : '') + '" onclick="pumpOnbSex(\'f\')">' + T('أنثى', 'Female') + '</button>' +
          '</div>';
      }
      h += '<input class="ob-in" id="obIn" type="number" inputmode="decimal" step="0.1" min="35" max="200" placeholder="—" value="' + (st.w || '') + '" oninput="pumpOnbVal(this.value)">';
      h += '<span class="ob-unit">' + T('كيلوجرام', 'kilograms') + '</span>';
      h += '<div class="ob-err">' + (st.tried[i] ? errFor(i) : '') + '</div></div>';
    } else if (i === 1) {
      h += '<div class="ob-step">';
      h += '<h2 class="ob-q">' + T('طولك كام؟', 'How tall are you?') + '</h2>';
      h += '<p class="ob-sub">' + T('بالسنتيمتر من غير كسور.', 'In centimetres, whole number.') + '</p>';
      h += '<input class="ob-in" id="obIn" type="number" inputmode="numeric" min="130" max="220" placeholder="—" value="' + (st.h || '') + '" oninput="pumpOnbVal(this.value)">';
      h += '<span class="ob-unit">' + T('سنتيمتر', 'centimetres') + '</span>';
      h += '<div class="ob-err">' + (st.tried[i] ? errFor(i) : '') + '</div></div>';
    } else if (i === 2) {
      h += '<div class="ob-step">';
      h += '<h2 class="ob-q">' + T('سنك كام؟', 'How old are you?') + '</h2>';
      h += '<p class="ob-sub">' + T('بالسنين.', 'In years.') + '</p>';
      h += '<input class="ob-in" id="obIn" type="number" inputmode="numeric" min="14" max="80" placeholder="—" value="' + (st.age || '') + '" oninput="pumpOnbVal(this.value)">';
      h += '<span class="ob-unit">' + T('سنة', 'years') + '</span>';
      h += '<div class="ob-err">' + (st.tried[i] ? errFor(i) : '') + '</div></div>';
    } else if (i === 3) {
      h += '<div class="ob-step">';
      h += '<h2 class="ob-q">' + T('هدفك إيه؟', "What's your goal?") + '</h2>';
      h += '<p class="ob-sub">' + T('ده اللي بيحدد سعراتك.', 'This sets your calories.') + '</p>';
      h += '<div class="ob-list">' +
        opt('cut', '🔥', T('تخسيس', 'Cutting'), T('سعرات أقل من احتياجك', 'Fewer calories than you burn'), st.goal === 'cut') +
        opt('keep', '⚖️', T('تثبيت', 'Maintaining'), T('تاكل زي احتياجك بالظبط', 'Eat exactly what you burn'), st.goal === 'keep') +
        opt('bulk', '💪', T('تضخيم', 'Bulking'), T('سعرات أعلى شوية', 'A bit more calories'), st.goal === 'bulk') +
        '</div></div>';
    } else if (i === 4) {
      h += '<div class="ob-step">';
      h += '<h2 class="ob-q">' + T('بتتمرن فين؟', 'Where do you train?') + '</h2>';
      h += '<p class="ob-sub">' + T('ده بيحدد نشاطك اليومي.', 'This sets your daily activity.') + '</p>';
      h += '<div class="ob-list">' +
        opt('gym', '🏋️', T('جيم', 'Gym'), T('أوزان وأجهزة', 'Weights and machines'), st.place === 'gym') +
        opt('home', '🏠', T('بيت', 'Home'), T('وزن الجسم', 'Bodyweight'), st.place === 'home') +
        opt('none', '🚶', T('مش بتمرن', "I don't train"), T('هبدأ من الأول', 'Starting from zero'), st.place === 'none') +
        '</div></div>';
    } else {
      h += '<div class="ob-step">';
      h += '<h2 class="ob-q">' + T('أكل بتحبه أو مش بتحبه؟', 'Food you like or dislike?') + '</h2>';
      h += '<p class="ob-sub">' + T('دوسة = بتحبه، دوسة تانية = مش بتحبه، وتالتة ترجّع. اختياري، وبنستخدمه في اختيار أكل النهارده.', 'One tap = you like it, second = you don\'t, third = back to normal. Optional, and it shapes today\'s food.') + '</p>';
      h += '<div class="ob-chips">';
      for (var f = 0; f < FOODS.length; f++) {
        var k = FOODS[f][0], cls = st.like.indexOf(k) > -1 ? 'like' : (st.dislike.indexOf(k) > -1 ? 'bad' : '');
        h += '<button type="button" class="ob-chip ' + cls + '" onclick="pumpOnbFood(\'' + k + '\')">' + (en() ? FOODS[f][2] : FOODS[f][1]) + '</button>';
      }
      h += '</div>';
      h += '<div class="ob-leg"><span><i style="background:#43d98a"></i>' + T('بحبه', 'I like it') + '</span><span><i style="background:#e0624a"></i>' + T('مش بحبه', 'I don\'t') + '</span></div>';
      h += '</div>';
    }
    return h;
  }
  function opt(v, ic, title, sub, on) {
    return '<button type="button" class="ob-opt ' + (on ? 'on' : '') + '" onclick="pumpOnbPick(\'' + v + '\')">' +
      '<span class="ob-ic">' + ic + '</span><span style="flex:1"><b>' + title + '</b><span>' + sub + '</span></span></button>';
  }

  function render() {
    if (!el) return;
    el.setAttribute('dir', en() ? 'ltr' : 'rtl');
    var dots = '';
    for (var i = 0; i < 6; i++) dots += '<i class="' + (i <= st.i ? 'on' : '') + '"></i>';
    var last = st.i === 5;
    el.innerHTML =
      '<div class="ob-top"><div class="ob-bars">' + dots + '</div><span class="ob-n">' + (st.i + 1) + ' / 6</span>' +
      (st.i === 0 ? '<button class="ob-later" onclick="pumpOnbLater()">' + T('بعدين', 'Later') + '</button>' : '') +
      '</div>' +
      '<div class="ob-body">' + stepHtml() + '</div>' +
      '<div class="ob-foot">' +
      (st.i > 0 ? '<button class="btn ob-back" onclick="pumpOnbBack()">' + T('رجّع', 'Back') + '</button>' : '') +
      '<button class="btn" id="obNext" ' + (valid(st.i) ? '' : 'disabled') + ' onclick="pumpOnbNext()">' + (last ? T('جهّز خطتي', 'Build my plan') : T('التالي', 'Next')) + '</button>' +
      '</div>';
    var inp = $('obIn');
    if (inp && !('ontouchstart' in window)) setTimeout(function () { try { inp.focus(); } catch (e) {} }, 60);
  }

  function sync() {
    var b = $('obNext');
    if (b) b.disabled = !valid(st.i);
    var e = el && el.querySelector('.ob-err');
    if (e) e.textContent = st.tried[st.i] ? errFor(st.i) : '';
  }

  window.pumpOnbVal = function (v) {
    if (st.i === 0) st.w = v;
    else if (st.i === 1) st.h = v;
    else if (st.i === 2) st.age = v;
    sync();
  };
  window.pumpOnbSex = function (s) {
    st.sex = s;
    var seg = el && el.querySelectorAll('.ob-seg button');
    if (seg && seg.length === 2) {
      seg[0].className = s === 'm' ? 'on' : '';
      seg[1].className = s === 'f' ? 'on' : '';
    }
    sync();
  };
  window.pumpOnbPick = function (v) {
    if (st.i === 3) st.goal = v; else st.place = v;
    render();
    setTimeout(function () { window.pumpOnbNext(); }, 160);
  };
  window.pumpOnbFood = function (k) {
    var li = st.like.indexOf(k), di = st.dislike.indexOf(k);
    if (li > -1) { st.like.splice(li, 1); st.dislike.push(k); }
    else if (di > -1) { st.dislike.splice(di, 1); }
    else { st.like.push(k); }
    var chips = el.querySelectorAll('.ob-chip');
    for (var i = 0; i < FOODS.length; i++) {
      var cls = st.like.indexOf(FOODS[i][0]) > -1 ? 'ob-chip like' : (st.dislike.indexOf(FOODS[i][0]) > -1 ? 'ob-chip bad' : 'ob-chip');
      chips[i].className = cls;
    }
  };
  window.pumpOnbBack = function () { if (st.i > 0) { st.i--; render(); } };
  window.pumpOnbNext = function () {
    if (!valid(st.i)) { st.tried[st.i] = true; sync(); return; }
    if (st.i < 5) { st.i++; st.tried[st.i] = false; render(); return; }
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
    applyToForm();
    close();
    wrapPicker();
    try { if (typeof build === 'function') build(); } catch (e) {}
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
    var g = readProfile();
    st.sex = knownSex();
    st.w = st.w || (g && g.p && g.p.w ? g.p.w : '');
    el.classList.add('on');
    document.documentElement.style.overflow = 'hidden';
    render();
  }
  function close() {
    if (el) el.classList.remove('on');
    document.documentElement.style.overflow = '';
  }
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

  function boot() {
    injectCss();
    hook();
    var need = window.__pumpNeedOnboard;
    if (need) {
      if (hasRealData()) {
        /* عنده بيانات محفوظة بس الخطة ناقصة: بنحسب من بياناته زي الأول، من غير أسئلة */
        try { if (typeof build === 'function') build(); } catch (e) {}
      } else {
        zeroState();
        /* بنفتح الأسئلة بعد ما شاشة الدخول تتقفل */
        var waitIntro = function () {
          var intro = $('intro');
          if (intro && !intro.classList.contains('gone') && intro.style.display !== 'none') { setTimeout(waitIntro, 350); return; }
          setTimeout(function () { if (!hasRealData() && !readOnb()) open(); }, 420);
        };
        waitIntro();
      }
    } else {
      var tg = targets();
      if (!(tg && tg.cal > 0)) zeroState();
      insertWorkout();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
