/* v126-adapt.js — الخطة بتتظبط لوحدها (adaptive plan)
   بتقرا اللي انت سجلته فعلًا: حصصك، أوزانك، تكراراتك، ووزن جسمك — وتعدّل الخطة على
   أساسه: أيام التمرين، الوزن المقترح لكل تمرين، سعراتك، وأسبوع التخفيف.
   كل تعديل بيطلع بجملة عربية واحدة تقول ليه اتغير، وتقدر تشيله بزرار واحد.
   بتشتغل من غير سيرفر ومن غير ما تلمس أي بيانات قديمة. */
(function () {
  'use strict';
  if (window.__pumpAdapt126) return; window.__pumpAdapt126 = 1;

  var K = 'pump_adapt';
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function L(a, e) { return EN() ? e : a; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function today() { try { return (typeof window.today === 'function') ? window.today() : new Date().toISOString().slice(0, 10); } catch (e) { return new Date().toISOString().slice(0, 10); } }
  function daysAgo(n) { var d = new Date(); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10); }

  function load() { try { var s = JSON.parse(localStorage.getItem(K) || 'null'); return (s && typeof s === 'object') ? s : null; } catch (e) { return null; } }
  function save(s) { try { s ? localStorage.setItem(K, JSON.stringify(s)) : localStorage.removeItem(K); } catch (e) {} }

  /* ---------- قراءة البيانات ---------- */
  function logs() { try { return (typeof window.wlLoad === 'function') ? (window.wlLoad() || {}) : {}; } catch (e) { return {}; } }
  function profile() { try { var g = JSON.parse(localStorage.getItem('gymawi') || 'null'); return (g && g.p) ? g.p : {}; } catch (e) { return {}; } }
  function targets() { try { return window.T || null; } catch (e) { return null; } }
  function weights() { try { var p = JSON.parse(localStorage.getItem('gymawi_prog') || 'null'); return (p && Array.isArray(p.weight)) ? p.weight : []; } catch (e) { return []; } }
  function hist() { try { return window.HIST || {}; } catch (e) { return {}; } }
  function pdays() { try { var s = document.getElementById('pdays'); return s ? parseInt(s.value, 10) || 4 : 4; } catch (e) { return 4; } }
  function exd() { try { return window.EXD || {}; } catch (e) { return {}; } }

  function sessionDays(days) {
    var L2 = logs(), from = daysAgo(days), out = [];
    for (var d in L2) {
      if (d >= from && Array.isArray(L2[d]) && L2[d].length) out.push(d);
    }
    out.sort();
    return out;
  }

  /* ميل الوزن بالكيلو في الأسبوع من آخر ٢١ يوم */
  function weightSlope() {
    var w = weights().filter(function (x) { return x && x.d && x.kg > 0; });
    if (w.length < 2) return null;
    var from = daysAgo(21), pts = w.filter(function (x) { return x.d >= from; });
    if (pts.length < 2) pts = w.slice(-2);
    var n = pts.length, sx = 0, sy = 0, sxy = 0, sxx = 0;
    var t0 = new Date(pts[0].d + 'T00:00:00').getTime();
    pts.forEach(function (p) {
      var x = (new Date(p.d + 'T00:00:00').getTime() - t0) / 86400000;
      sx += x; sy += +p.kg; sxy += x * p.kg; sxx += x * x;
    });
    var den = n * sxx - sx * sx;
    if (!den) return null;
    var perDay = (n * sxy - sx * sy) / den;
    return { perWeek: perDay * 7, first: pts[0].kg, last: pts[pts.length - 1].kg, n: n };
  }

  /* ---------- قواعد التعديل ---------- */
  function analyse() {
    var items = [], p = profile(), days = pdays();
    var goal = p.goal || 'keep';
    var sessions14 = sessionDays(14), sessions7 = sessionDays(7);
    var planned14 = days * 2;

    /* 1) الالتزام */
    if (sessions14.length >= 1 && sessions14.length < planned14 * 0.6 && days > 2) {
      items.push({
        id: 'days', kind: 'days', to: Math.max(2, days - 1),
        line: L('التزمت بـ ' + sessions14.length + ' حصة من ' + planned14 + ' آخر أسبوعين — قللت الخطة لـ ' + Math.max(2, days - 1) + ' أيام عشان تكمّل.',
                'You did ' + sessions14.length + ' of ' + planned14 + ' sessions in two weeks — the plan now asks for ' + Math.max(2, days - 1) + ' days.'),
        why: L('خطة أكبر من وقتك بتخليك تسيب التمرين. أيام أقل = التزام أعلى.', 'A plan bigger than your week is how people quit. Fewer days, better adherence.')
      });
    }

    /* 2) وقفة في تمرين: ٣ جلسات بنفس الوزن ونفس التكرار */
    var H = hist(), E = exd(), stalls = [];
    for (var id in H) {
      var h = H[id]; if (!h || h.length < 3) continue;
      var last3 = h.slice(-3);
      var same = last3.every(function (x) { return x.w === last3[0].w && x.r === last3[0].r; });
      if (!same) continue;
      var d = E[id];
      if (d && last3[0].r >= d[3]) continue;         /* لسه بيزود تكرار، مش واقف */
      stalls.push({ id: id, name: d ? d[0] : id, w: last3[0].w, r: last3[0].r, tag: d ? d[5] : '' });
    }
    var inPlan = {};
    try {
      var cards = document.querySelectorAll('#wex .card.has-an .meal-h h2');
      for (var ci = 0; ci < cards.length; ci++) {
        var nm = cards[ci].firstChild ? cards[ci].firstChild.textContent.trim() : '';
        if (nm) inPlan[nm] = 1;
      }
    } catch (e) {}
    stalls.sort(function (a, b) {
      var pa = inPlan[a.name] ? 1 : 0, pb = inPlan[b.name] ? 1 : 0;
      if (pa !== pb) return pb - pa;
      return b.w - a.w;
    });
    var stall = stalls[0] || null;
    if (stall) {
      var alt = alternative(stall);
      items.push({
        id: 'stall-' + stall.id, kind: 'load', ex: stall.id, to: Math.max(0, Math.round((stall.w * 0.9) * 2) / 2),
        line: L(stall.name + ' واقف عند ' + stall.w + ' كجم 3 جلسات — نزّلت الوزن 10% وأضفتلك بديل: ' + (alt ? alt.name : 'تمرين تاني لنفس العضلة') + '.',
                stall.name + ' has not moved from ' + stall.w + ' kg in three sessions — I dropped it 10% and lined up a swap: ' + (alt ? alt.name : 'another exercise for the same muscle') + '.'),
        why: L('لما الوزن يقف ٣ جلسات، الجسم اتعوّد. تخفيف بسيط + تمرين جديد بيرجّع التقدم.', 'Three flat sessions means the body adapted. A small deload plus a new angle restarts progress.'),
        alt: alt ? alt.id : '', altName: alt ? alt.name : '',
        note: L('نزّلت الوزن 10% (واقف 3 جلسات)' + (alt ? ' — جرّب ' + alt.name : '') + '.', 'Dropped 10% (three flat sessions)' + (alt ? ' — try ' + alt.name : '') + '.')
      });
      stalls.slice(1, 2).forEach(function (s2) {
        var a2 = alternative(s2);
        items.push({
          id: 'stall-' + s2.id, kind: 'load', ex: s2.id, to: Math.max(0, Math.round((s2.w * 0.9) * 2) / 2),
          line: L(s2.name + ' واقف عند ' + s2.w + ' كجم 3 جلسات — نزّلت الوزن 10%.', s2.name + ' has not moved from ' + s2.w + ' kg in three sessions — dropped 10%.'),
          why: L('وقفة 3 جلسات معناها الجسم اتعوّد على نفس الحمل.', 'Three flat sessions means the body adapted to the same load.'),
          alt: a2 ? a2.id : '', altName: a2 ? a2.name : '',
          note: L('نزّلت الوزن 10% (واقف 3 جلسات).', 'Dropped 10% (three flat sessions).')
        });
      });
    }

    /* 3) قوة بتزيد: زوّد الوزن المقترح */
    var ups = [];
    for (var id2 in H) {
      var hh = H[id2]; if (!hh || hh.length < 2) continue;
      var a = hh[hh.length - 2], b = hh[hh.length - 1];
      var d2 = E[id2]; if (!d2) continue;
      if (b.r >= d2[3] && a.r >= d2[2] && b.w >= a.w) {
        ups.push({ id: id2, name: d2[0], w: b.w, inc: d2[4] || 2.5 });
      }
    }
    if (ups.length) {
      var top = ups[0];
      items.push({
        id: 'up-' + top.id, kind: 'load', ex: top.id, to: Math.round((top.w + top.inc) * 2) / 2,
        line: L('قوتك في ' + top.name + ' زادت — الوزن المقترح بقى ' + (Math.round((top.w + top.inc) * 2) / 2) + ' كجم.',
                'You got stronger on ' + top.name + ' — the suggested weight is now ' + (Math.round((top.w + top.inc) * 2) / 2) + ' kg.'),
        why: L('وصلت لأعلى التكرارات المطلوبة، فالدور على وزن أكبر.', 'You hit the top of the rep range, so the weight goes up.')
      });
    }

    /* 4) وزن الجسم والهدف */
    var ws = weightSlope();
    if (ws && ws.n >= 2) {
      var adj = 0, msg = '';
      if (goal === 'bulk' && ws.perWeek < 0.15) { adj = 200; msg = L('وزنك زاد ' + ws.perWeek.toFixed(2) + ' كجم/أسبوع بس وهدفك تضخيم — زودت سعراتك 200.', 'You gained only ' + ws.perWeek.toFixed(2) + ' kg/week while bulking — calories are up 200.'); }
      else if (goal === 'cut' && ws.perWeek > -0.2) { adj = -200; msg = L('وزنك بينزل ' + Math.abs(ws.perWeek).toFixed(2) + ' كجم/أسبوع بس وهدفك تخسيس — قللت سعراتك 200.', 'You are losing only ' + Math.abs(ws.perWeek).toFixed(2) + ' kg/week while cutting — calories are down 200.'); }
      else if (goal === 'keep' && Math.abs(ws.perWeek) > 0.35) { adj = ws.perWeek > 0 ? -150 : 150; msg = L('وزنك بيتحرك ' + ws.perWeek.toFixed(2) + ' كجم/أسبوع وهدفك تثبيت — عدلت سعراتك ' + (adj > 0 ? '+' : '') + adj + '.', 'Your weight is moving ' + ws.perWeek.toFixed(2) + ' kg/week while maintaining — calories adjusted by ' + adj + '.'); }
      if (adj) items.push({
        id: 'cal', kind: 'cal', to: adj, line: msg,
        why: L('الرقم اللي في الخطة اتحسب من وزنك أول مرة. وزنك الحقيقي هو اللي بيقول هل الرقم صح.', 'The plan number came from your starting weight. Your real trend is what says whether it is right.')
      });
    }

    /* 5) غياب طويل */
    var all = sessionDays(365);
    if (all.length) {
      var lastDay = all[all.length - 1];
      var gap = Math.round((new Date(today() + 'T00:00:00') - new Date(lastDay + 'T00:00:00')) / 86400000);
      if (gap >= 10) items.push({
        id: 'restart', kind: 'deload', to: 80,
        line: L('بقالك ' + gap + ' يوم من غير تمرين — أول أسبوع رجوع بوزن أخف 20% لحد ما ترجع لإيقاعك.',
                gap + ' days since your last session — your first week back runs at 80% of the weight.'),
        why: L('العضلة بتفقد تحمّلها بسرعة. الرجوع بنفس الأوزان القديمة أول أسبوع = إصابة.', 'Strength drops fast. Coming back at old numbers in week one is how people get hurt.')
      });
    }

    return items;
  }

  function alternative(st) {
    var E = exd(), want = String(st.tag || '').split('+')[0].trim(), out = null;
    for (var id in E) {
      if (id === st.id) continue;
      var d = E[id];
      if (!d || d[5].indexOf(want) < 0) continue;
      if (!out || (d[1] || 0) >= 3) out = { id: id, name: d[0] };
      if (out && d[1] >= 3) break;
    }
    return out;
  }

  /* ---------- تطبيق التعديلات ---------- */
  var applied = null;   /* {load:{id:kg}, cal:adj, days:n, deload:bool} */

  function syncApplied() {
    var s = load();
    applied = (s && s.applied && s.apply) ? s.apply : null;
    hookSg();
  }

  /* وزن مقترح معدّل + سبب مكتوب تحت التمرين */
  function hookSg() {
    if (typeof window.sg !== 'function') return;
    if (window.sg.__ad126) { return; }
    var base = window.sg;
    var w = function (id) {
      var r = base(id);
      try {
        if (!applied || !r) return r;
        var ov = applied.load && applied.load[id];
        if (ov != null) {
          return { w: ov, t: (applied.note && applied.note[id]) ? applied.note[id] : r.t };
        }
      } catch (e) {}
      return r;
    };
    w.__ad126 = 1;
    window.sg = w;
  }

  function applyAll(items) {
    var before = { days: pdays(), cal: 0, load: {}, note: {} };
    try { var sm = JSON.parse(localStorage.getItem('gymawi_smart') || '{}'); before.cal = sm.calAdj || 0; } catch (e) {}
    var apply = { load: {}, note: {} }, changed = [];
    items.forEach(function (it) {
      if (it.kind === 'load') {
        apply.load[it.ex] = it.to;
        apply.note[it.ex] = it.note || it.line;
        changed.push(it.line);
      } else if (it.kind === 'cal') {
        if (typeof window.smApply === 'function') { window.smApply(it.to); changed.push(it.line); }
      } else if (it.kind === 'days') {
        var sel = document.getElementById('pdays');
        if (sel) { sel.value = String(it.to); try { window.wkDraw(); } catch (e) {} changed.push(it.line); }
      } else if (it.kind === 'deload') {
        /* وزن أخف ٢٠٪ على كل تمرين في السجل */
        var H = hist();
        for (var id in H) {
          var h = H[id]; if (!h || !h.length) continue;
          var lw = h[h.length - 1].w;
          if (lw > 0) { apply.load[id] = Math.round((lw * it.to / 100) * 2) / 2; apply.note[id] = it.line; }
        }
        changed.push(it.line);
      }
    });
    var s = { at: new Date().toISOString(), items: items, applied: true, apply: apply, before: before, changed: changed };
    save(s);
    syncApplied();
    render();
    return s;
  }

  function undo() {
    var s = load();
    if (!s || !s.applied) return;
    try {
      var b = s.before || {};
      if (b.days) { var sel = document.getElementById('pdays'); if (sel) { sel.value = String(b.days); try { window.wkDraw(); } catch (e) {} } }
      if (typeof window.smApply === 'function') window.smApply(b.cal || 0);
    } catch (e) {}
    s.applied = false; s.apply = null; s.undoneAt = new Date().toISOString();
    save(s); syncApplied(); render();
    try { if (typeof window.wkDraw === 'function') window.wkDraw(); } catch (e) {}
  }
  window.adUndo = undo;

  /* ---------- الواجهة ---------- */
  var CSS = ''
    + '#adcard{border:1px solid rgba(233,197,101,.30);background:linear-gradient(180deg,rgba(233,197,101,.09),rgba(233,197,101,.02));'
    + 'border-radius:14px;padding:11px 13px;margin-bottom:10px}'
    + '#adcard .adh{display:flex;align-items:center;gap:7px;margin-bottom:3px}'
    + '#adcard .adh b{font-size:13.5px}'
    + '#adcard .adh .sp{width:6px;height:6px;border-radius:50%;background:#e9c565;box-shadow:0 0 0 3px rgba(233,197,101,.16)}'
    + '#adcard .adh small{margin-inline-start:auto;font-size:10px;color:var(--mute)}'
    + '#adcard .line{font-size:12.8px;line-height:1.7;color:var(--ink);font-weight:600;'
    + 'display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'
    + '#adcard.open .line{-webkit-line-clamp:unset;overflow:visible}'
    + '#adcard .acts{display:flex;align-items:center;gap:8px;margin-top:7px}'
    + '#adcard .acts button{border-radius:10px;padding:7px 12px;font:inherit;font-weight:800;font-size:12px;cursor:pointer;'
    + 'border:1px solid var(--line);background:var(--soft);color:var(--ink)}'
    + '#adcard .acts .go{background:linear-gradient(180deg,#e2c37d,#c9a455);color:#0b1020;border-color:transparent}'
    + '#adcard .acts .lk{background:none;border:0;color:var(--mute);font-weight:700;padding:7px 2px;margin-inline-start:auto}'
    + '#adcard .more{display:none;margin-top:8px;border-top:1px dashed rgba(233,197,101,.22);padding-top:6px}'
    + '#adcard.open .more{display:block}'
    + '#adcard .it{display:flex;gap:8px;padding:6px 0;border-bottom:1px solid var(--line);font-size:12px;line-height:1.7;color:var(--ink)}'
    + '#adcard .it:last-child{border-bottom:0}'
    + '#adcard .it i{font-style:normal;flex:0 0 auto;opacity:.9}'
    + '#adcard .it small{display:block;color:var(--mute);font-size:11px;margin-top:1px}'
    + '#adcard .tag{display:inline-block;font-size:10px;font-weight:800;color:#9df0bd;background:rgba(126,224,166,.12);'
    + 'border:1px solid rgba(126,224,166,.35);border-radius:999px;padding:2px 8px}'
    + 'html[data-theme="light"] #adcard{background:linear-gradient(180deg,rgba(233,197,101,.20),rgba(233,197,101,.04));border-color:rgba(163,120,32,.38)}'
    + 'html[data-theme="light"] #adcard .tag{color:#166534;background:rgba(22,101,52,.08);border-color:rgba(22,101,52,.25)}';

  function css() { if (document.getElementById('ad126css')) return; var s = document.createElement('style'); s.id = 'ad126css'; s.textContent = CSS; document.head.appendChild(s); }

  function host() {
    /* كارت في أول "تمريني" */
    var v7 = document.getElementById('v7');
    if (!v7) return null;
    var box = document.getElementById('adcard');
    if (!box) {
      box = document.createElement('div');
      box.id = 'adcard';
      var workouts = v7.querySelector('#wex');
      if (workouts) workouts.insertAdjacentElement('afterend', box);
      else v7.appendChild(box);
    }
    return box;
  }

  function fmtWhen(iso) {
    try {
      var d = new Date(iso), diff = (Date.now() - d.getTime()) / 60000;
      if (diff < 60) return L('من دقايق', 'minutes ago');
      if (diff < 1440) return L('من ' + Math.round(diff / 60) + ' ساعة', Math.round(diff / 60) + 'h ago');
      return L('من ' + Math.round(diff / 1440) + ' يوم', Math.round(diff / 1440) + 'd ago');
    } catch (e) { return ''; }
  }

  function render() {
    css();
    var box = host();
    if (!box) return;
    var st = load();
    var items = (st && st.items && st.items.length) ? st.items : analyse();
    var done = !!(st && st.applied);

    if (!items.length) {
      var n = sessionDays(28).length;
      box.className = '';
      box.innerHTML = '<div class="adh"><span class="sp"></span><b>' + L('خطتك بتتظبط لوحدها', 'Your plan adapts itself') + '</b></div>'
        + '<div class="line" style="font-weight:500;color:var(--mute);font-size:12.5px">'
        + (n < 2
          ? L('سجّل تمرينين وأنا أبدأ أعدّل الخطة على أرقامك: الالتزام، الأوزان، ووزن جسمك.', 'Log two sessions and I start tuning the plan to your real numbers: adherence, loads and body weight.')
          : L('خطتك متظبطة على آخر ' + n + ' حصة سجّلتها. كمّل تسجيل وأنا بتابع.', 'Your plan matches your last ' + n + ' logged sessions. Keep logging and I keep watching.'))
        + '</div>';
      return;
    }

    var head = items[0].line;
    box.className = done ? 'done' : '';
    box.innerHTML = '<div class="adh"><span class="sp"></span><b>' + L('خطتك اتظبطت', 'Plan adjusted') + '</b>'
      + (done ? '<span class="tag">' + L('متطبّق', 'applied') + '</span>' : '')
      + '<small>' + (st && st.at ? fmtWhen(st.at) : L('دلوقتي', 'now')) + '</small></div>'
      + '<div class="line">' + esc(head) + '</div>'
      + '<div class="acts">'
      + (done
          ? '<button type="button" onclick="adUndo()">' + L('رجّع الخطة', 'Undo') + '</button>'
          : '<button type="button" class="go" onclick="adApply()">' + L('طبّق', 'Apply') + '</button>')
      + '<button type="button" class="lk" onclick="adMore()">' + L('التفاصيل ›', 'Details ›') + '</button>'
      + '</div>'
      + '<div class="more">' + items.map(function (it) {
          return '<div class="it"><i>' + (it.kind === 'cal' ? '🍽' : it.kind === 'days' ? '📅' : it.kind === 'deload' ? '🌙' : '🏋️') + '</i><div>'
            + esc(it.line) + '<small>' + esc(it.why || '') + '</small></div></div>';
        }).join('') + '</div>';
  }

  window.adMore = function () { var b = document.getElementById('adcard'); if (b) b.classList.toggle('open'); };
  window.adApply = function () {
    var st = load();
    var items = (st && st.items && st.items.length) ? st.items : analyse();
    if (!items.length) return;
    applyAll(items);
    try { if (typeof window.wkDraw === 'function') window.wkDraw(); } catch (e) {}
    try { if (typeof window.draw === 'function') window.draw(); } catch (e) {}
  };

  /* ---------- تشغيل ---------- */
  function boot() {
    css(); syncApplied();
    /* احسب مرة كل يوم، ومن غير ما نلمس أي حاجة غير الكارت */
    var st = load();
    var items = analyse();
    save({
      at: (st && st.at) || new Date().toISOString(),
      items: items,
      applied: !!(st && st.applied),
      apply: st && st.applied ? st.apply : null,
      before: st && st.before,
      changed: st && st.changed
    });
    render();
    try {
      var v7 = document.getElementById('v7');
      if (v7) new MutationObserver(function () { if (!document.getElementById('adcard')) render(); }).observe(v7, { childList: true });
    } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('load', function () { setTimeout(boot, 1500); });
  if (typeof window.tab === 'function') {
    var _tab = window.tab;
    window.tab = function () { var r = _tab.apply(this, arguments); setTimeout(function () { render(); hookSg(); }, 450); return r; };
  }
  window.pumpAdaptDebug = function () { var it = analyse(); return { items: it, E: Object.keys(exd()).length, stallAlt: it[0] && it[0].alt, altName: it[0] && it[0].altName }; };
  window.pumpAdaptNow = function () { var s = load(); if (s) { s.items = analyse(); s.at = new Date().toISOString(); save(s); } render(); };
})();
