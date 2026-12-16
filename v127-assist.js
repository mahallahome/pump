/* v127-assist.js — مساعد بمب: شات يسأل عن تمرينك وأكلك وتطبيقك ويجاوب من بياناتك
   - الأسئلة اللي ليها إجابة من بياناتك بتتجاوب فورًا من غير نت ولا سيرفر (أرقامك انت).
   - السؤال المفتوح بيروح للمساعد الذكي (نفس دالة مساعد التمرين على السيرفر) لو داخل بحساب.
   - مفيش اسم ولا إيميل ولا تيليفون بيتبعت: أرقام الخطة والسؤال بس.
   إضافة بس: شاشة جديدة من "المزيد"، ومفيش حاجة قديمة اتلمست. */
(function () {
  'use strict';
  if (window.__pumpAssist127) return; window.__pumpAssist127 = 1;

  var HK = 'pump_assist_chat';
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function L(a, e) { return EN() ? e : a; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function today() { try { return (typeof window.today === 'function') ? window.today() : new Date().toISOString().slice(0, 10); } catch (e) { return new Date().toISOString().slice(0, 10); } }
  function num(v) { var n = parseFloat(v); return isFinite(n) ? n : 0; }

  /* ---------- بياناتك ---------- */
  function prof() { try { return (JSON.parse(localStorage.getItem('gymawi') || 'null') || {}).p || {}; } catch (e) { return {}; } }
  function targ() { try { return window.T || null; } catch (e) { return null; } }
  function dayTotals() {
    try {
      var d = window.DL || {}, a = d[today()] || [0, 0];
      return { cal: num(a[0]), pro: num(a[1]) };
    } catch (e) { return { cal: 0, pro: 0 }; }
  }
  function water() {
    try { var w = JSON.parse(localStorage.getItem('gymawi_water') || '{}'); return num(w[today()]); } catch (e) { return 0; }
  }
  function wlog() { try { return (typeof window.wlLoad === 'function') ? (window.wlLoad() || {}) : {}; } catch (e) { return {}; } }
  function weights() { try { var p = JSON.parse(localStorage.getItem('gymawi_prog') || 'null'); return (p && p.weight) || []; } catch (e) { return []; } }
  function hist() { try { return window.HIST || {}; } catch (e) { return {}; } }
  function exd() { try { return window.EXD || {}; } catch (e) { return {}; } }

  function planToday() {
    try {
      if (typeof window.wkDraw === 'function') { try { window.wkDraw(); } catch (e) {} }
      var cards = document.querySelectorAll('#wex .card.has-an');
      var out = [];
      for (var i = 0; i < cards.length; i++) {
        var h = cards[i].querySelector('.meal-h h2');
        var small = cards[i].querySelector('.meal-h small');
        if (h) out.push({ name: h.firstChild.textContent.trim(), rx: small ? small.textContent : '' });
      }
      return out;
    } catch (e) { return []; }
  }
  function lastSessions(n) {
    var L2 = wlog(), days = Object.keys(L2).sort().reverse().slice(0, n), out = [];
    days.forEach(function (d) {
      var sets = 0, vol = 0;
      (L2[d] || []).forEach(function (e) { (e.sets || []).forEach(function (s) { sets++; vol += num(s[0]) * num(s[1]); }); });
      out.push({ d: d, ex: (L2[d] || []).length, sets: sets, vol: Math.round(vol) });
    });
    return out;
  }
  function weightTrend() {
    var w = weights().filter(function (x) { return x && x.kg > 0; });
    if (w.length < 2) return null;
    var a = w[0], b = w[w.length - 1];
    var dd = (new Date(b.d) - new Date(a.d)) / 86400000;
    if (!(dd > 0)) return null;
    return { first: a.kg, last: b.kg, perWeek: ((b.kg - a.kg) / dd) * 7, days: Math.round(dd) };
  }
  function bestLifts(n) {
    var H = hist(), E = exd(), out = [];
    for (var id in H) {
      var h = H[id]; if (!h || !h.length) continue;
      var best = h[0];
      h.forEach(function (x) { if (x.w * (1 + x.r / 30) > best.w * (1 + best.r / 30)) best = x; });
      out.push({ name: E[id] ? E[id][0] : id, w: best.w, r: best.r, e: Math.round(best.w * (1 + best.r / 30)) });
    }
    out.sort(function (a, b) { return b.e - a.e; });
    return out.slice(0, n);
  }

  /* ---------- أسئلة بتتجاوب من بياناتك ---------- */
  var NAV = {
    plan: { t: L('افتح خطتي', 'Open my plan'), go: 'tab(1)' },
    workout: { t: L('افتح تمريني', 'Open my workout'), go: 'tab(7)' },
    food: { t: L('افتح الأكل', 'Open food'), go: 'tab(2)' },
    progress: { t: L('افتح تقدمي', 'Open progress'), go: 'tab(5)' },
    log: { t: L('افتح سجلي', 'Open my log'), go: 'tab(9)' }
  };

  function has(q, words) { for (var i = 0; i < words.length; i++) if (q.indexOf(words[i]) >= 0) return true; return false; }

  /* v292: رسالة طويلة أو فيها أكتر من موضوع متروحش للقوالب الجاهزة (تمرين النهاردة/السعرات)
     لأن القالب بيرد على حاجة واحدة ويسيب الباقي. القوالب للأسئلة القصيرة الصريحة بس. */
  function isComplex(q) {
    var s = String(q || '').trim();
    if (!s) return false;
    var words = s.split(/\s+/).length;
    if (s.length > 45 || words > 7) return true;
    if (/[،,؛;.؟?\n]/.test(s)) return true;
    var topics = 0;
    if (/تمرين|أمرن|امرن|جيم|نادي|حديد/.test(s)) topics++;
    if (/سعر|أكل|اكل|بروتين|دايت|تخس|أخس|اخس|وزن|دهون|كيلو/.test(s)) topics++;
    if (/وقت|شغل|مشغول|مفيش نتيجة|بقالي|شهر/.test(s)) topics++;
    return topics > 1;
  }

  function answer(qRaw) {
    if (isComplex(qRaw)) return null;   /* v292: المساعد الحر هو اللي يرد */
    var q = String(qRaw || '').toLowerCase();
    var t = targ(), dt = dayTotals(), p = prof();

    /* تمرين معيّن: إزاي أعمله */
    var EX = window.EX || [];
    for (var i = 0; i < EX.length; i++) {
      var nm = String(EX[i][0] || '');
      if (nm && q.indexOf(nm.toLowerCase()) >= 0) {
        return {
          a: L('طريقة ' + nm + ':\n' + (EX[i][5] || ''), 'How to do ' + nm + ':\n' + (EX[i][5] || '')),
          demo: i, nav: []
        };
      }
    }

    /* تمرين النهاردة */
    if (has(q, ['تمرين النهاردة', 'تمريني', 'النهاردة أمرن', 'أمرن إيه', 'امرن ايه', 'today workout', 'what should i train'])) {
      var pl = planToday();
      if (!pl.length) return { a: L('افتح «تمريني» وأنا أوريك تمارين النهاردة بالتفصيل.', 'Open Workout and I will show today\'s exercises.'), nav: ['workout'] };
      var lines = pl.map(function (x) { return '• ' + x.name + (x.rx ? ' — ' + x.rx : ''); }).join('\n');
      return { a: L('تمرين النهاردة (' + pl.length + ' تمارين):\n', 'Today\'s session (' + pl.length + ' exercises):\n') + lines, nav: ['workout'] };
    }

    /* سعرات وبروتين */
    if (has(q, ['سعرات', 'سعرة', 'أكل كام', 'اكل كام', 'فاضل', 'بروتين', 'calorie', 'protein'])) {
      if (!t) return { a: L('لسه محسبناش خطتك. ادخل بياناتك من «خطتي» الأول وأنا أحسبلك سعراتك.', 'Your plan is not set up yet. Enter your details in My plan first.'), nav: ['plan'] };
      var rc = Math.max(0, Math.round(t.cal - dt.cal)), rp = Math.max(0, Math.round(t.pro - dt.pro));
      var s = L('هدفك ' + t.cal + ' سعرة و' + t.pro + ' جم بروتين.\nسجلت النهاردة ' + Math.round(dt.cal) + ' سعرة و' + Math.round(dt.pro) + ' جم بروتين.\nالباقي: ' + rc + ' سعرة و' + rp + ' جم بروتين.',
                 'Your target is ' + t.cal + ' kcal and ' + t.pro + ' g protein.\nLogged today: ' + Math.round(dt.cal) + ' kcal and ' + Math.round(dt.pro) + ' g protein.\nLeft: ' + rc + ' kcal and ' + rp + ' g protein.');
      return { a: s, nav: ['food'] };
    }

    /* وزن */
    if (has(q, ['وزني', 'وزن', 'نزلت', 'بزيد', 'بزود', 'weight'])) {
      var w = weightTrend();
      if (!w) return { a: L('سجل وزنك في «تقدمي» مرتين على الأقل وأنا أقولك الاتجاه.', 'Log your weight twice in Progress and I will read the trend.'), nav: ['progress'] };
      return { a: L('وزنك من ' + w.first + ' لـ ' + w.last + ' كجم في ' + w.days + ' يوم، يعني ' + w.perWeek.toFixed(2) + ' كجم في الأسبوع.', 'Your weight went from ' + w.first + ' to ' + w.last + ' kg over ' + w.days + ' days, about ' + w.perWeek.toFixed(2) + ' kg/week.'), nav: ['progress'] };
    }

    /* أرقام قياسية */
    if (has(q, ['قياسي', 'أرقامي', 'ارقامي', 'pr', 'أقوى', 'اقوى'])) {
      var b = bestLifts(3);
      if (!b.length) return { a: L('مفيش أرقام مسجلة لسه. سجل مجموعاتك وأنا أطلعلك أقوى أرقامك.', 'No lifts logged yet. Log your sets and I will show your best.'), nav: ['log'] };
      return { a: L('أقوى أرقامك:\n', 'Your best lifts:\n') + b.map(function (x) { return '• ' + x.name + ': ' + x.w + ' كجم × ' + x.r; }).join('\n'), nav: ['log'] };
    }

    /* آخر تمرين */
    if (has(q, ['آخر تمرين', 'اخر تمرين', 'last workout', 'آخر مرة'])) {
      var ls = lastSessions(1)[0];
      if (!ls) return { a: L('مفيش حصص مسجلة لسه.', 'No sessions logged yet.'), nav: ['log'] };
      return { a: L('آخر حصة: ' + ls.d + ' — ' + ls.ex + ' تمرين، ' + ls.sets + ' مجموعة، حجم ' + ls.vol + ' كجم.', 'Last session: ' + ls.d + ' — ' + ls.ex + ' exercises, ' + ls.sets + ' sets, ' + ls.vol + ' kg volume.'), nav: ['log'] };
    }

    /* مياه */
    if (has(q, ['مياه', 'مية', 'ميه', 'water'])) {
      return { a: L('شربت ' + water() + ' كوب النهاردة. الهدف 8 أكواب.', 'You drank ' + water() + ' cups today. Target is 8.'), nav: ['plan'] };
    }

    /* إزاي أعمل حاجة في التطبيق */
    if (has(q, ['إزاي', 'ازاي', 'كيف', 'طريقة', 'how'])) {
      if (has(q, ['أسجل', 'اسجل', 'سجل تمرين', 'log'])) return { a: L('في تبويب «تمريني» اكتب الوزن والتكرارات جنب كل تمرين واضغط «احفظ». الاقتراح اللي تحت التمرين بيتحسب من آخر مرة سجلت.', 'In Workout, type the weight and reps next to each exercise and tap Save. The suggestion under each exercise comes from your last session.'), nav: ['workout'] };
      if (has(q, ['أكل', 'اكل', 'سعرة', 'وجبة', 'calorie', 'food'])) return { a: L('من «الأكل» تقدر تحسب أي طبق بالجرام، أو تختار من الوجبات الجاهزة وتدوس «سجّلها» فتنزل في يومك.', 'In Food you can weigh any dish by grams, or pick a ready meal and tap Log to add it to your day.'), nav: ['food'] };
      if (has(q, ['اشتراك', 'دفع', 'برو', 'pro', 'subscribe'])) return { a: L('الاشتراك من «المزيد» ← باقتك. التجربة 3 أيام مجانًا، وبعدها التحويل بفودافون كاش وترفع صورة الإيصال.', 'Subscription is in More → your plan. The trial is 3 days, then Vodafone Cash transfer with a receipt upload.'), nav: [] };
      if (has(q, ['راحة', 'مؤقت', 'rest', 'timer'])) return { a: L('مؤقّت الراحة بيبدأ لوحده بعد ما تحفظ أي مجموعة، وشريط صغير فوق الشريط السفلي بيفضل شغال وانت بتتنقل.', 'The rest timer starts by itself after you save a set, and a slim bar keeps running while you move around.'), nav: [] };
      return { a: L('قولي عايز تعمل إيه بالظبط: تسجل تمرين، تحسب أكل، تشوف تقدمك، أو تشترك؟', 'Tell me what you want to do: log a workout, count food, see progress, or subscribe?'), nav: [] };
    }

    return null;
  }

  /* ---------- شاشة الشات ---------- */
  var CSS = ''
    + '#v20 .ascard{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:0;overflow:hidden;margin-bottom:12px}'
    + '#v20 .ashead{display:flex;align-items:center;gap:9px;padding:13px 14px;border-bottom:1px solid var(--line)}'
    + '#v20 .ashead .av{width:32px;height:32px;border-radius:50%;background:linear-gradient(180deg,#e2c37d,#c9a455);'
    + 'display:flex;align-items:center;justify-content:center;font-weight:800;color:#0b1020;font-size:15px;flex:0 0 32px}'
    + '#v20 .ashead b{font-size:14.5px}'
    + '#v20 .ashead small{display:block;color:var(--mute);font-size:11px;font-weight:500}'
    + '#v20 .ashead button{margin-inline-start:auto;background:var(--soft);border:1px solid var(--line);color:var(--ink);border-radius:10px;padding:6px 12px;font:inherit;font-size:12px;cursor:pointer}'
    + '#v20 .log{max-height:52vh;overflow-y:auto;padding:12px 12px 4px;display:flex;flex-direction:column;gap:8px}'
    + '#v20 .m{max-width:86%;padding:9px 12px;border-radius:14px;font-size:13.5px;line-height:1.8;white-space:pre-wrap;word-break:break-word}'
    + '#v20 .m.a{align-self:flex-start;background:var(--soft);border:1px solid var(--line);border-start-start-radius:5px}'
    + '#v20 .m.u{align-self:flex-end;background:linear-gradient(180deg,rgba(233,197,101,.22),rgba(233,197,101,.12));'
    + 'border:1px solid rgba(233,197,101,.35);border-start-end-radius:5px}'
    + '#v20 .m .go{display:inline-flex;gap:5px;margin-top:8px;margin-inline-end:6px;background:rgba(233,197,101,.14);'
    + 'border:1px solid rgba(233,197,101,.4);color:#f0d492;border-radius:999px;padding:5px 11px;font:800 11.5px inherit;font-family:inherit;cursor:pointer}'
    + '#v20 .chips{display:flex;gap:7px;flex-wrap:wrap;padding:8px 12px 0}'
    + '#v20 .chips button{background:var(--soft);border:1px solid var(--line);color:var(--ink);border-radius:999px;'
    + 'padding:7px 12px;font:inherit;font-size:12px;cursor:pointer}'

    /* v306: الشريط السفلي ثابت فوق الصف ده — نسيب مساحة تحته */
    + '#v20{padding-bottom:calc(96px + env(safe-area-inset-bottom,0px))!important}'    + '#v20 .inp{display:flex;gap:8px;padding:10px 12px 12px;border-top:1px solid var(--line);align-items:flex-end}'
    + '#v20 .inp textarea{flex:1;resize:none;min-height:42px;max-height:110px;border-radius:12px;border:1px solid var(--line);'
    + 'background:var(--soft);color:var(--ink);font:inherit;font-size:13.5px;padding:11px 12px;line-height:1.5}'
    + '#v20 .inp button{width:44px;height:44px;border-radius:12px;border:0;background:linear-gradient(180deg,#e2c37d,#c9a455);'
    + 'color:#0b1020;font-size:17px;font-weight:800;cursor:pointer;flex:0 0 44px}'
    + '#v20 .typing{color:var(--mute);font-size:12px;padding:2px 14px 8px}';

  function css() { if (document.getElementById('as127css')) return; var s = document.createElement('style'); s.id = 'as127css'; s.textContent = CSS; document.head.appendChild(s); }

  function hist_() { try { var a = JSON.parse(localStorage.getItem(HK) || '[]'); return Array.isArray(a) ? a.slice(-30) : []; } catch (e) { return []; } }
  function saveHist(a) { try { localStorage.setItem(HK, JSON.stringify(a.slice(-30))); } catch (e) {} }

  function bubble(role, text, extra) {
    var log = document.getElementById('asLog');
    if (!log) return null;
    var d = document.createElement('div');
    d.className = 'm ' + (role === 'u' ? 'u' : 'a');
    d.textContent = text;
    if (extra && extra.nav && extra.nav.length) {
      extra.nav.forEach(function (k) {
        if (!NAV[k]) return;
        var b = document.createElement('button');
        b.className = 'go'; b.type = 'button'; b.textContent = NAV[k].t;
        b.onclick = function () { try { eval(NAV[k].go); } catch (e) {} };
        d.appendChild(b);
      });
    }
    if (extra && extra.demo != null) {
      var b2 = document.createElement('button');
      b2.className = 'go'; b2.type = 'button'; b2.textContent = L('شاهد الحركة', 'Watch the move');
      b2.onclick = function () { if (window.pumpDemo) window.pumpDemo(extra.demo); };
      d.appendChild(b2);
    }
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }

  function chips() {
    var box = document.getElementById('asChips');
    if (!box) return;
    var qs = [L('تمرين النهاردة', 'Today\'s workout'), L('فاضل لي كام سعرة؟', 'Calories left?'), L('وزني بيتحرك إزاي؟', 'My weight trend'),
              L('أقوى أرقامي', 'My best lifts'), L('إزاي أسجل مجموعة؟', 'How do I log a set?')];
    box.innerHTML = qs.map(function (q, i) { return '<button type="button" data-q="' + esc(q) + '">' + esc(q) + '</button>'; }).join('');
    box.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      send(b.getAttribute('data-q'));
    };
  }

  function snapshot() {
    var t = targ(), dt = dayTotals(), w = weightTrend(), ls = lastSessions(3), p = prof();
    var parts = [];
    if (p.goal) parts.push(L('الهدف: ', 'goal: ') + ({ cut: L('تنشيف', 'cut'), keep: L('تثبيت', 'maintain'), bulk: L('تضخيم', 'bulk') }[p.goal] || p.goal));
    if (p.w) parts.push(L('الوزن: ', 'weight: ') + p.w + L(' كجم', ' kg'));
    if (t) parts.push(L('سعرات ', 'kcal ') + t.cal + L(' وبروتين ', ' protein ') + t.pro);
    parts.push(L('أكلت النهاردة ', 'today eaten ') + Math.round(dt.cal) + L(' سعرة و', ' kcal and ') + Math.round(dt.pro) + L(' جم بروتين', ' g protein'));
    if (w) parts.push(L('اتجاه الوزن ', 'weight trend ') + w.perWeek.toFixed(2) + L(' كجم/أسبوع', ' kg/week'));
    if (ls.length) parts.push(L('آخر حصص: ', 'recent sessions: ') + ls.map(function (x) { return x.d + '(' + x.ex + ')'; }).join(', '));
    return parts.join('، ');
  }

  /* v277: the session token lives in pwTok(); window.tok was never defined, so the AI call
     was skipped every time and every free question fell through to the "sign in" line. */
  function aiTok() {
    try { if (typeof window.pwTok === 'function') { var t = window.pwTok(); if (t) return t; } } catch (e) {}
    try { if (typeof window.tok === 'function') { var t2 = window.tok(); if (t2) return t2; } } catch (e) {}
    try {
      var s = (typeof pwSess === 'function') ? pwSess() : null;
      if (s && (s.t || s.access_token)) return s.t || s.access_token;
    } catch (e) {}
    return null;
  }

  function ai(q) {
    var c = (window.GCFG || null);
    return Promise.resolve(aiTok()).then(function (tk) {
      if (!c || !c.url) return { err: 'config' };
      if (!tk) return { err: 'nosession' };
      /* v304: السؤال المكتوب بس — ممنوع أي snapshot (قرار محمد) */
      var body = { q: q };
      return fetch(c.url + '/functions/v1/coach', {
        method: 'POST',
        headers: { apikey: c.anon || '', Authorization: 'Bearer ' + tk, 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      }).then(function (res) {
        if (!res.ok) return { err: 'http', status: res.status };
        return res.text().then(function (t) { return t ? { text: t } : { err: 'empty' }; });
      }).catch(function () { return { err: 'net' }; });
    }).catch(function () { return { err: 'net' }; });
  }

  function send(text) {
    var q = String(text || '').trim();
    if (!q) return;
    var ta = document.getElementById('asQ');
    if (ta) { ta.value = ''; ta.style.height = 'auto'; }
    bubble('u', q);
    var h = hist_(); h.push({ r: 'u', t: q }); saveHist(h);

    var local = answer(q);
    if (local) {
      var n = bubble('a', local.a, local);
      var h2 = hist_(); h2.push({ r: 'a', t: local.a }); saveHist(h2);
      return;
    }
    var tip = document.getElementById('asTyping');
    if (tip) tip.style.display = 'block';
    /* v306: مفيش سكوت — مهلة ١٥ ثانية ورسالة + زرار «جرّب تاني» */
    window.__asDone = false;
    if (window.__asT) clearTimeout(window.__asT);
    window.__asT = setTimeout(function () {
      if (window.__asDone) return; window.__asDone = true;
      var t2 = document.getElementById('asTyping'); if (t2) t2.style.display = 'none';
      var m2 = L('مفيش رد من المساعد لحد دلوقتي. جرّب تاني.', 'No answer from the assistant yet. Try again.');
      var nd = bubble('a', m2);
      try { var rb = document.createElement('button'); rb.type = 'button'; rb.className = 'go'; rb.textContent = L('جرّب تاني', 'Try again');
        rb.onclick = function () { try { rb.remove(); } catch (e) {} send(q); }; if (nd) nd.appendChild(rb); } catch (e) {}
    }, 15000);
    ai(q).then(function (out) {
      if (window.__asDone) return; window.__asDone = true; if (window.__asT) clearTimeout(window.__asT);
      if (tip) tip.style.display = 'none';
      if (out && out.text) {
        bubble('a', out.text);
        var h3 = hist_(); h3.push({ r: 'a', t: out.text }); saveHist(h3);
        return;
      }
      var msg;
      if (out && out.err === 'nosession') {
        msg = L('محتاج تكون مسجّل دخول عشان المساعد الذكي يشتغل. سجّل من «حسابي / تسجيل الدخول» في المزيد وأرجع لي.',
          'You need to be signed in for the smart assistant. Sign in from Account in More, then come back.');
      } else if (out && out.err === 'http') {
        if (out.status === 402) {
          var _isPro = false;
          try { _isPro = (window.PRO === true) || document.body.classList.contains('pro-on'); } catch (e) {}
          msg = _isPro
            ? L('خلصت الـ٤٠ سؤال بتاعة النهاردة، هترجع بكرة.', 'You used today\'s 40 questions — they come back tomorrow.')
            : L('خلصت الـ١٠ أسئلة بتاعة النهاردة، هترجع بكرة.', 'You used today\'s 10 questions — they come back tomorrow.');
        } else if (out.status === 429) {
          msg = L('جرّب تاني بعد شوية — المساعد مشغول دلوقتي.', 'Try again in a bit — the assistant is busy right now.');
        } else if (out.status === 401 || out.status === 403) {
          msg = L('المساعد الذكي مش متاح على الحساب ده دلوقتي.',
            'The smart assistant is not available on this account right now.');
        } else {
          msg = L('المساعد الذكي مش قادر يرد دلوقتي (خطأ ' + out.status + '). جرّب تاني بعد شوية.',
            'The smart assistant could not answer right now (error ' + out.status + '). Try again in a bit.');
        }
      } else if (out && out.err === 'net') {
        msg = L('مش قادر أوصل للمساعد الذكي — اتأكد من النت وجرّب تاني.',
          'I could not reach the smart assistant — check your connection and try again.');
      } else {
        msg = L('مش لاقي إجابة للسؤال ده في بياناتك. جرّب تسألني عن تمرين النهاردة أو السعرات أو وزنك، أو اسأل عن تمرين معيّن بالاسم.',
          'I could not answer that from your data. Ask me about today\'s workout, calories, weight, or an exercise by name.');
      }
      var nb = bubble('a', msg);
      if (!(out && out.err === 'nosession')) {
        try { var rb2 = document.createElement('button'); rb2.type = 'button'; rb2.className = 'go';
          rb2.textContent = L('جرّب تاني', 'Try again');
          rb2.onclick = function () { try { rb2.remove(); } catch (e) {} send(q); };
          if (nb) nb.appendChild(rb2); } catch (e) {}
      }
      var h4 = hist_(); h4.push({ r: 'a', t: msg }); saveHist(h4);
    });
  }
  window.asSend = function () { var ta = document.getElementById('asQ'); send(ta ? ta.value : ''); };

  /* ---------- الشاشة ---------- */
  function build() {
    css();
    if (document.getElementById('v20')) return;
    var main = document.querySelector('main');
    if (!main) return;
    var sec = document.createElement('section');
    sec.id = 'v20'; sec.className = 'hide';
    sec.innerHTML = '<div class="ascard">'
      + '<div class="ashead"><div class="av">?</div><div><b>' + L('مساعد بمب', 'Pump assistant') + '</b>'
      + '<small>' + L('بيرد من بياناتك انت', 'Answers from your own data') + '</small></div>'
      + '<button type="button" onclick="this.closest(\'section\').classList.add(\'hide\');tab(5)">' + L('رجوع', 'Back') + '</button></div>'
      + '<div class="log" id="asLog"></div>'
      + '<div class="chips" id="asChips"></div>'
      + '<div class="typing" id="asTyping" style="display:none">' + L('بيكتب…', 'typing…') + '</div>'
      + '<div class="inp"><textarea id="asQ" rows="1" placeholder="' + L('اسأل عن تمرين أو أكل أو التطبيق…', 'Ask about training, food or the app…') + '"></textarea>'
      + '<button type="button" onclick="asSend()" aria-label="' + L('ابعت', 'Send') + '">↑</button></div>'
      + '</div>'
      + '<div class="card" style="padding:12px 14px"><div class="note" style="margin:0">'
      + L('المساعد بيرد من أرقامك انت. مش بديل عن دكتور أو أخصائي تغذية، ولو حسيت بألم أو إصابة اسأل دكتور.',
          'The assistant answers from your own numbers. It is not a substitute for a doctor or dietitian.')
      + '</div></div>';
    var foot = main.querySelector('.foot');
    if (foot && foot.parentNode) foot.parentNode.insertBefore(sec, foot);
    else main.appendChild(sec);
    chips();
    var ta = document.getElementById('asQ');
    if (ta) {
      ta.addEventListener('input', function () { ta.style.height = 'auto'; ta.style.height = Math.min(110, ta.scrollHeight) + 'px'; });
      ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(ta.value); } });
    }
  }

  window.pumpAssist = function () {
    build();
    var sec = document.getElementById('v20');
    if (!sec) return;
    var secs = document.querySelectorAll('main section[id^="v"]');
    for (var i = 0; i < secs.length; i++) if (secs[i].id !== 'v20') secs[i].classList.add('hide');
    sec.classList.remove('hide');
    window.scrollTo(0, 0);
    try { document.querySelectorAll('#bnav button').forEach(function (b) { b.classList.remove('on'); }); } catch (e) {}
    var log = document.getElementById('asLog');
    if (log && !log.children.length) {
      var h = hist_();
      if (h.length) h.forEach(function (m) { bubble(m.r === 'u' ? 'u' : 'a', m.t); });
      else bubble('a', L('أهلاً 👋 أنا مساعد بمب. اسألني عن تمرين النهاردة، السعرات اللي فاضلة، وزنك، أو أي تمرين في المكتبة — وكل إجابة من بياناتك انت.',
        'Hi 👋 I am the Pump assistant. Ask about today\'s workout, calories left, your weight, or any exercise in the library. Every answer comes from your own data.'));
    }
  };

  function boot() { build(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('load', function () { setTimeout(build, 1500); });
})();
