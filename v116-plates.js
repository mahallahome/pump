/* v113-plates.js — حاسبة الأوزان: أطباق البار + تسخين + تقدير أقصى وزن لمرة واحدة (إضافة بس)
   كل الحساب على الجهاز، مفيش أي شبكة ومفيش أي لمس لمنطق التمرين أو اللوج.
   التخزين: pump_plates_v1 = { bar: 20, inv: {25:1, 20:2, ...} }  (inv = عدد الأزواج المتاحة)
   الرقم اللي بيدخله المستخدم هو الوزن الكلي بالبار. */
(function () {
  'use strict';
  if (window.__pumpPlates113) return; window.__pumpPlates113 = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function fmt(n) {
    var v = Math.round(n * 100) / 100;
    return (v % 1 === 0) ? String(v) : String(v).replace(/0+$/, '');
  }

  var KEY = 'pump_plates_v1';
  var BARS = [{ kg: 20, ar: 'أولمبي 20 كجم', en: 'Olympic 20 kg' },
              { kg: 15, ar: 'بار 15 كجم', en: 'Bar 15 kg' },
              { kg: 10, ar: 'بار 10 كجم', en: 'Bar 10 kg' },
              { kg: 7.5, ar: 'بار EZ 7.5 كجم', en: 'EZ bar 7.5 kg' },
              { kg: 5, ar: 'بار 5 كجم', en: 'Bar 5 kg' }];
  var PLATES = [25, 20, 15, 10, 5, 2.5, 1.25];
  var DEF_INV = { 25: 1, 20: 2, 15: 0, 10: 2, 5: 1, 2.5: 1, 1.25: 0 };

  function load() {
    var d = null;
    try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { d = null; }
    if (!d || typeof d !== 'object') d = {};
    if (!(d.bar > 0)) d.bar = 20;
    if (!d.inv || typeof d.inv !== 'object') d.inv = {};
    for (var i = 0; i < PLATES.length; i++) {
      var k = PLATES[i];
      if (typeof d.inv[k] !== 'number') d.inv[k] = (typeof DEF_INV[k] === 'number' ? DEF_INV[k] : 0);
    }
    return d;
  }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }

  /* أكبر وزن ممكن نوصله: البار + ضعف مجموع (الطبق × عدد الأزواج) */
  function maxLoad(d) {
    var per = 0;
    for (var i = 0; i < PLATES.length; i++) per += PLATES[i] * (d.inv[PLATES[i]] || 0);
    return d.bar + 2 * per;
  }

  /* توزيع الأطباق على جنب واحد */
  function platesFor(total, d) {
    var per = (total - d.bar) / 2;
    if (per < -0.001) return { ok: false, reason: 'light', per: 0, list: [], got: 0 };
    if (per < 0.001) return { ok: true, per: 0, list: [], got: d.bar };
    var left = per, list = [];
    for (var i = 0; i < PLATES.length; i++) {
      var p = PLATES[i], have = d.inv[p] || 0;
      while (have > 0 && left >= p - 0.001) { list.push(p); left -= p; have--; }
    }
    var got = d.bar + 2 * (per - left);
    return { ok: left < 0.001, per: per, list: list, got: got, short: Math.round(left * 100) / 100 };
  }

  /* تقريب لتحت لأقرب وزن ممكن بالبار والأطباق المتاحة */
  function achievable(target, d) {
    var step = 2.5, best = d.bar, max = maxLoad(d);
    if (target > max) return max;
    for (var w = d.bar; w <= Math.min(target, max) + 0.001; w += step) best = w;
    /* لو الهدف مش من مضاعفات 2.5، بنجرب الأقرب */
    if (Math.abs(best - target) > 0.001) {
      var r = platesFor(target, d);
      if (r.ok) return target;
      return Math.floor((target - d.bar) / (2 * step)) * (2 * step) + d.bar;
    }
    return best;
  }

  function oneRM(w, r) {
    if (!(w > 0) || !(r > 0)) return 0;
    if (r === 1) return w;
    var epley = w * (1 + r / 30);
    var brzycki = (r < 37) ? w * 36 / (37 - r) : epley;
    return Math.round(((epley + brzycki) / 2) * 10) / 10;
  }

  function warmups(work, d) {
    var pcts = [[0.4, 8], [0.55, 5], [0.7, 3], [0.85, 2], [1, 1]];
    var out = [];
    for (var i = 0; i < pcts.length; i++) {
      var w = achievable(Math.round(work * pcts[i][0] / 2.5) * 2.5, d);
      out.push({ pct: Math.round(pcts[i][0] * 100), kg: w, reps: pcts[i][1] });
    }
    return out;
  }

  /* آخر مجموعة مسجّلة — قراءة أفضل-محاولة من اللوج، لو مفيش بنسيبها فاضية */
  function lastLoggedSet() {
    try {
      var raw = localStorage.getItem('gymawi_log');
      if (!raw) return null;
      var o = JSON.parse(raw);
      var found = null;
      (function walk(v, depth) {
        if (!v || depth > 6 || found) return;
        if (Array.isArray(v)) { for (var i = 0; i < v.length; i++) walk(v[i], depth + 1); return; }
        if (typeof v !== 'object') return;
        var w = v.w != null ? +v.w : (v.weight != null ? +v.weight : (v.kg != null ? +v.kg : null));
        var r = v.r != null ? +v.r : (v.reps != null ? +v.reps : null);
        if (w > 0 && r > 0) found = { w: w, r: r };
        for (var k in v) if (v.hasOwnProperty(k)) walk(v[k], depth + 1);
      })(o, 0);
      return found;
    } catch (e) { return null; }
  }

  var CSS = ''
    + '#plCard{margin:14px 0 0!important;padding:18px 16px 16px!important;border-radius:22px!important;'
    + 'background:radial-gradient(120% 90% at 0% 0%,rgba(233,197,101,.10),rgba(233,197,101,0) 62%),var(--card)!important;'
    + 'border:1px solid rgba(233,197,101,.20)!important}'
    + '#plCard .pl-h{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 12px!important;padding:0!important;border:0!important;background:none!important}'
    + '#plCard .pl-h b{font-size:14px!important;font-weight:800!important;color:#f5f2ea!important}'
    + '#plCard .pl-h span{font-size:11px!important;color:#94a09a!important}'
    + '#plCard .pl-row{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 10px}'
    + '#plCard label{display:block;font-size:11px!important;font-weight:700;color:#94a09a!important;margin:0 0 5px}'
    + '#plCard input,#plCard select{width:100%!important;min-height:46px!important;border-radius:14px!important;padding:0 12px!important;'
    + 'background:rgba(255,255,255,.05)!important;border:1px solid rgba(255,255,255,.12)!important;color:#f5f2ea!important;'
    + 'font-size:15px!important;font-weight:800!important;text-align:center;font-variant-numeric:tabular-nums}'
    + '#plCard input:focus,#plCard select:focus{outline:none!important;border-color:rgba(233,197,101,.55)!important}'
    + '#plCard .pl-out{margin:6px 0 0;padding:12px 14px;border-radius:16px;background:rgba(233,197,101,.08);border:1px solid rgba(233,197,101,.22)}'
    + '#plCard .pl-side{display:flex;align-items:center;gap:8px;flex-wrap:wrap}'
    + '#plCard .pl-plate{display:inline-flex;align-items:center;justify-content:center;min-width:44px;height:34px;border-radius:10px;'
    + 'background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);font-size:13px;font-weight:800;color:#f5f2ea}'
    + '#plCard .pl-plate.big{background:rgba(233,197,101,.16);border-color:rgba(233,197,101,.4);color:#f0d492}'
    + '#plCard .pl-note{font-size:11.5px!important;line-height:1.7!important;color:#94a09a!important;margin:8px 0 0!important}'
    + '#plCard .pl-wu{margin:10px 0 0;border-top:1px solid rgba(255,255,255,.07);padding-top:10px}'
    + '#plCard .pl-wu-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 0;font-size:12.5px;color:#c9d1cc}'
    + '#plCard .pl-wu-row b{color:#f0d492;font-variant-numeric:tabular-nums}'
    + '#plCard .pl-wu-row i{font-style:normal;color:#94a09a;font-size:11px}'
    + '#plCard .pl-1rm{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0 0}'
    + '#plCard .pl-1rm .btn{grid-column:1/-1;min-height:44px!important;border-radius:14px!important;font-size:12.5px!important;white-space:nowrap}'
    + '#plCard .pl-1rm input{min-height:44px!important;font-size:14px!important}'
    + '#plCard .pl-rm-out{margin:10px 0 0;font-size:13px;color:#c9d1cc}'
    + '#plCard .pl-rm-out b{font-size:22px;color:#f0d492;font-variant-numeric:tabular-nums}'
    + '#plCard details{margin:12px 0 0;border-top:1px solid rgba(255,255,255,.07);padding-top:8px}'
    + '#plCard summary{font-size:12px;font-weight:800;color:#94a09a;cursor:pointer}'
    + '#plCard .pl-inv{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0 0}'
    + '#plCard .pl-inv label{display:flex;align-items:center;gap:8px;font-size:12px;color:#c9d1cc;margin:0}'
    + '#plCard .pl-inv input{min-height:38px!important;font-size:13px!important;width:64px!important;flex:0 0 64px}'
    + 'html[data-theme="light"] #plCard{background:radial-gradient(120% 90% at 0% 0%,rgba(233,197,101,.20),rgba(233,197,101,0) 62%),#fff!important;border-color:rgba(163,120,32,.26)!important}'
    + 'html[data-theme="light"] #plCard .pl-h b{color:#151d18!important}';

  function css() {
    if (document.getElementById('plates113')) return;
    var s = document.createElement('style');
    s.id = 'plates113'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function build() {
    if (document.getElementById('plCard')) return;
    var v1 = document.getElementById('v1');
    if (!v1) return;
    var anchor = document.getElementById('out');
    var pc = document.querySelector('.pcards');
    var host = (pc && pc.closest('.card')) || null;   /* كارت «برامج التمرين» */
    if (!anchor && !host) return;
    css();
    var d = load();
    var c = document.createElement('div');
    c.id = 'plCard'; c.className = 'card';
    var barOpts = BARS.map(function (b) {
      return '<option value="' + b.kg + '"' + (b.kg === d.bar ? ' selected' : '') + '>' + T(b.ar, b.en) + '</option>';
    }).join('');
    var invHtml = PLATES.map(function (p) {
      return '<label><input type="number" min="0" max="10" step="1" data-plate="' + p + '" value="' + (d.inv[p] || 0) + '"> ' + fmt(p) + ' ' + T('كجم (أزواج)', 'kg (pairs)') + '</label>';
    }).join('');
    c.innerHTML =
      '<div class="pl-h"><b>' + T('حاسبة الأوزان', 'Plate calculator') + '</b><span>' + T('بار + أطباق + تسخين', 'Bar, plates, warm-up') + '</span></div>'
      + '<div class="pl-row"><div><label>' + T('الوزن المطلوب (كجم)', 'Target weight (kg)') + '</label>'
      + '<input id="plW" type="number" inputmode="decimal" min="0" max="600" step="2.5" placeholder="100"></div>'
      + '<div><label>' + T('البار', 'Bar') + '</label><select id="plBar">' + barOpts + '</select></div></div>'
      + '<div class="pl-out" id="plOut"></div>'
      + '<div class="pl-wu" id="plWu"></div>'
      + '<div class="pl-1rm"><input id="plRMw" type="number" inputmode="decimal" min="0" max="600" step="2.5" placeholder="' + T('وزن المجموعة', 'Set weight') + '">'
      + '<input id="plRMr" type="number" inputmode="numeric" min="1" max="30" step="1" placeholder="' + T('التكرارات', 'Reps') + '">'
      + '<button class="btn out" id="plRMbtn" type="button">' + T('أقصى وزن', '1RM') + '</button></div>'
      + '<div class="pl-rm-out" id="plRMout"></div>'
      + '<details><summary>' + T('الأطباق المتاحة عندك', 'Your available plates') + '</summary><div class="pl-inv">' + invHtml + '</div></details>';
    if (host && host.parentNode) host.parentNode.insertBefore(c, host);
    else anchor.parentNode.insertBefore(c, anchor.nextSibling);

    function paint() {
      var wEl = document.getElementById('plW');
      var w = parseFloat(wEl && wEl.value);
      var dd = load();
      var out = document.getElementById('plOut');
      var wu = document.getElementById('plWu');
      if (!out) return;
      if (!(w > 0)) {
        out.innerHTML = '<div class="pl-note" style="margin:0">' + T('اكتب الوزن الكلي بالبار وهنقولك الأطباق على كل جنب + التسخين.', 'Type the total weight and we show the plates per side plus your warm-up.') + '</div>';
        if (wu) wu.innerHTML = '';
      } else {
        var r = platesFor(w, dd);
        var chips = r.list.length
          ? r.list.map(function (p, i) { return '<span class="pl-plate' + (i === 0 ? ' big' : '') + '">' + fmt(p) + '</span>'; }).join('')
          : '<span class="pl-note" style="margin:0">' + T('البار لوحده.', 'Bar only.') + '</span>';
        var head = '<div class="pl-side"><span style="font-size:11.5px;color:#94a09a">' + T('كل جنب', 'Per side') + '</span>' + chips + '</div>';
        var sub = r.ok
          ? '<div class="pl-note">' + T('إجمالي ', 'Total ') + '<b style="color:#f0d492">' + fmt(r.got) + '</b> ' + T('كجم = البار + 2 × ' + fmt(r.per), 'kg = bar + 2 × ' + fmt(r.per)) + '</div>'
          : '<div class="pl-note" style="color:#f0b0a0">' + T('الأطباق اللي عندك مش بتوصل للوزن ده. أقرب وزن ممكن ', 'Your plates cannot reach that. Closest is ') + '<b>' + fmt(r.got) + '</b> ' + T('كجم (ناقص ' + fmt(r.short) + ' كجم على الجنـب).', 'kg (short by ' + fmt(r.short) + ' kg per side).') + '</div>';
        out.innerHTML = head + sub;
        if (wu) {
          var rows = warmups(w, dd).map(function (x) {
            return '<div class="pl-wu-row"><i>' + x.pct + '%</i><b>' + fmt(x.kg) + ' ' + T('كجم', 'kg') + '</b><i>× ' + x.reps + '</i></div>';
          }).join('');
          wu.innerHTML = '<div class="pl-note" style="margin:0 0 4px">' + T('تسخين مقترح قبل شغلك', 'Suggested warm-up before work sets') + '</div>' + rows;
        }
      }
      var lw = document.getElementById('plRMw'), lr = document.getElementById('plRMr');
      var o = document.getElementById('plRMout');
      if (o && lw && lr) {
        var ww = parseFloat(lw.value), rr = parseInt(lr.value, 10);
        if (ww > 0 && rr > 0) {
          var rm = oneRM(ww, rr);
          var tbl = [95, 90, 85, 80, 75].map(function (p) { return Math.round(rm * p / 100 / 2.5) * 2.5 + ' ×' + (p >= 90 ? 2 : (p >= 85 ? 3 : (p >= 80 ? 5 : 8))); }).join(' · ');
          o.innerHTML = T('أقصى وزن تقديري', 'Estimated 1RM') + ': <b>' + fmt(rm) + '</b> ' + T('كجم', 'kg')
            + '<div class="pl-note" style="margin:6px 0 0">' + T('تقدير (Epley + Brzycki) ±5%.', 'Estimate (Epley + Brzycki) ±5%.') + ' ' + tbl + '</div>';
        } else {
          o.innerHTML = '';
        }
      }
    }

    var wEl = document.getElementById('plW');
    if (wEl) wEl.addEventListener('input', paint);
    var barEl = document.getElementById('plBar');
    if (barEl) barEl.addEventListener('change', function () {
      var dd = load(); dd.bar = parseFloat(barEl.value) || 20; save(dd); paint();
    });
    var inv = document.getElementById('plCard').querySelectorAll('input[data-plate]');
    for (var i = 0; i < inv.length; i++) {
      inv[i].addEventListener('change', function (ev) {
        var dd = load();
        var p = ev.target.getAttribute('data-plate');
        dd.inv[p] = Math.max(0, Math.min(10, parseInt(ev.target.value, 10) || 0));
        save(dd); paint();
      });
    }
    var rmBtn = document.getElementById('plRMbtn');
    if (rmBtn) rmBtn.onclick = function () {
      var s = lastLoggedSet();
      if (s) { document.getElementById('plRMw').value = s.w; document.getElementById('plRMr').value = s.r; }
      paint();
    };
    ['plRMw', 'plRMr'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('input', paint);
    });
    paint();
    try { document.dispatchEvent(new CustomEvent('pump:plates-ready')); } catch (e) {}
  }

  function boot() { try { build(); } catch (e) {} setTimeout(build, 1200); setTimeout(build, 3200); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
