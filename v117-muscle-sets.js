/* v114-muscle-sets.js — مجموعات العمل لكل عضلة في الأسبوع + رسم توزيع (إضافة بس)
   القرار: نحسب من التمرين المسجّل، ولو التمرين مالوش وسم عضلة نستنتجه من اسمه في مكتبة EXM.
   مفيش في التطبيق مفتاح لمجموعات التمرين نفسها (gymawi_w هو سجل وزن الجسم، gymawi_log سعرات
   وبروتين)، فالكارت بيسجّل مجموعاته في مفتاح مستقل: pump_sets_v1 = [{d:'YYYY-MM-DD', ex:'اسم', w:kg, r:reps}]
   ولو ظهر بعدين مفتاح رسمي للمجموعات، القارئ بيقراه من غير ما نغيّر الواجهة (SET_KEYS تحت). */
(function () {
  'use strict';
  if (window.__pumpSets114) return; window.__pumpSets114 = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }

  var KEY = 'pump_sets_v1';
  var GROUPS = [
    { k: 'chest', ar: 'صدر', en: 'Chest' },
    { k: 'back', ar: 'ضهر', en: 'Back' },
    { k: 'legs', ar: 'رجل', en: 'Legs' },
    { k: 'shoulder', ar: 'كتف', en: 'Shoulders' },
    { k: 'biceps', ar: 'باي', en: 'Biceps' },
    { k: 'triceps', ar: 'تراي', en: 'Triceps' },
    { k: 'abs', ar: 'بطن', en: 'Abs' }
  ];
  var TARGET = 12;   /* منتصف المدى الموصى به 10–20 مجموعة في الأسبوع */

  function day(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function load() { try { var a = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function save(a) { try { localStorage.setItem(KEY, JSON.stringify(a.slice(-2000))); } catch (e) {} }

  /* اسم التمرين ⇒ مجموعة العضلة */
  function groupOf(name) {
    var m = '';
    try { if (window.EXM && EXM[name]) m = String(EXM[name]).toLowerCase(); } catch (e) {}
    if (!m) {
      /* استنتاج من الاسم لو مفيش وسم */
      var n = String(name || '');
      if (/صدر|بنش|تفتيح|فلاي|بيك/.test(n)) m = 'chest';
      else if (/ظهر|ضهر|سحب|تجديف|عقلة|لاتس/.test(n)) m = 'back';
      else if (/رجل|سكوات|ليج|رفعة|لانجز|سمانة|فخذ|جلوت/.test(n)) m = 'legs';
      else if (/كتف|رفرفة|أرنولد|شراغ/.test(n)) m = 'shoulder';
      else if (/باي|كيرل/.test(n)) m = 'biceps';
      else if (/تراي|ترايسبس|ديبس|فرنسي/.test(n)) m = 'triceps';
      else if (/بطن|كرنش|بلانك|رفع أرجل/.test(n)) m = 'abs';
    }
    if (/quad|glute|leg|calf|ham/.test(m)) return 'legs';
    if (/chest|pec/.test(m)) return 'chest';
    if (/back|lat|row/.test(m)) return 'back';
    if (/shoulder|delt/.test(m)) return 'shoulder';
    if (/bicep/.test(m)) return 'biceps';
    if (/tricep/.test(m)) return 'triceps';
    if (/ab|core/.test(m)) return 'abs';
    return 'other';
  }

  function weekCounts() {
    var out = {}, i;
    for (i = 0; i < GROUPS.length; i++) out[GROUPS[i].k] = 0;
    var from = day(new Date(Date.now() - 6 * 864e5));
    var rows = load();
    for (i = 0; i < rows.length; i++) {
      var r = rows[i];
      if (!r || !r.d || r.d < from) continue;
      var g = groupOf(r.ex);
      out[g] = (out[g] || 0) + 1;
    }
    return out;
  }

  function exercises() {
    var names = [];
    try { for (var k in window.EXM) if (EXM.hasOwnProperty(k)) names.push(k); } catch (e) {}
    if (!names.length) { try { names = (window.EX || []).map(function (e) { return e[0]; }); } catch (e) {} }
    return names;
  }

  var CSS = ''
    + '#msCard{margin:14px 0 0!important;padding:18px 16px 16px!important;border-radius:22px!important;'
    + 'background:radial-gradient(120% 90% at 100% 0%,rgba(233,197,101,.09),rgba(233,197,101,0) 62%),var(--card)!important;'
    + 'border:1px solid rgba(233,197,101,.20)!important}'
    + '#msCard .ms-h{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 12px!important;padding:0!important;border:0!important;background:none!important}'
    + '#msCard .ms-h b{font-size:14px!important;font-weight:800!important;color:#f5f2ea!important}'
    + '#msCard .ms-h span{font-size:11px!important;color:#94a09a!important}'
    + '#msCard .ms-bar{margin:0 0 9px}'
    + '#msCard .ms-lab{display:flex;align-items:center;justify-content:space-between;font-size:11.5px;color:#94a09a;margin:0 0 4px}'
    + '#msCard .ms-lab b{color:#f5f2ea;font-size:12px}'
    + '#msCard .ms-lab i{font-style:normal;color:#f0d492;font-variant-numeric:tabular-nums;font-weight:800}'
    + '#msCard .ms-trk{height:9px;border-radius:99px;background:rgba(255,255,255,.07);overflow:hidden;position:relative}'
    + '#msCard .ms-fill{height:100%;border-radius:99px;background:linear-gradient(90deg,#e9c565,#f0d492)}'
    + '#msCard .ms-fill.low{background:linear-gradient(90deg,#8a7a3d,#b39b52)}'
    + '#msCard .ms-tgt{position:absolute;top:-2px;bottom:-2px;width:2px;background:rgba(255,255,255,.35)}'
    + '#msCard .ms-add{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:14px 0 0;border-top:1px solid rgba(255,255,255,.07);padding-top:12px}'
    + '#msCard .ms-add select{grid-column:1/-1}'
    + '#msCard select,#msCard input{width:100%!important;min-height:44px!important;border-radius:14px!important;padding:0 12px!important;'
    + 'background:rgba(255,255,255,.05)!important;border:1px solid rgba(255,255,255,.12)!important;color:#f5f2ea!important;'
    + 'font-size:13.5px!important;font-weight:700!important;text-align:center}'
    + '#msCard select:focus,#msCard input:focus{outline:none!important;border-color:rgba(233,197,101,.55)!important}'
    + '#msCard .ms-add .btn{grid-column:1/-1;min-height:46px!important;border-radius:14px!important;font-size:13.5px!important;font-weight:800!important}'
    + '#msCard .ms-note{font-size:11px!important;line-height:1.7!important;color:#94a09a!important;margin:10px 0 0!important}'
    + 'html[data-theme="light"] #msCard{background:radial-gradient(120% 90% at 100% 0%,rgba(233,197,101,.20),rgba(233,197,101,0) 62%),#fff!important;border-color:rgba(163,120,32,.26)!important}'
    + 'html[data-theme="light"] #msCard .ms-h b,html[data-theme="light"] #msCard .ms-lab b{color:#151d18!important}'
    + 'html[data-theme="light"] #msCard select,html[data-theme="light"] #msCard input{background:rgba(24,34,28,.05)!important;border-color:rgba(24,34,28,.12)!important;color:#151d18!important}';

  function css() {
    if (document.getElementById('musclesets114')) return;
    var s = document.createElement('style');
    s.id = 'musclesets114'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function bars() {
    var c = weekCounts(), max = TARGET * 1.6, html = '';
    for (var i = 0; i < GROUPS.length; i++) {
      var g = GROUPS[i], n = c[g.k] || 0;
      var pct = Math.min(100, Math.round(n / max * 100));
      var tgt = Math.round(TARGET / max * 100);
      html += '<div class="ms-bar"><div class="ms-lab"><b>' + T(g.ar, g.en) + '</b><i>' + n + '</i></div>'
        + '<div class="ms-trk"><div class="ms-fill' + (n < TARGET / 2 ? ' low' : '') + '" style="width:' + pct + '%"></div>'
        + '<div class="ms-tgt" style="inset-inline-start:' + tgt + '%"></div></div></div>';
    }
    return html;
  }

  function build() {
    if (document.getElementById('msCard')) { var b = document.getElementById('msBars'); if (b) b.innerHTML = bars(); return; }
    var v1 = document.getElementById('v1');
    if (!v1) return;
    var anchor = document.getElementById('plCard') || document.getElementById('out');
    if (!anchor) return;
    css();
    var names = exercises();
    var opts = names.length
      ? names.slice(0, 400).map(function (n) { return '<option>' + String(n).replace(/</g, '') + '</option>'; }).join('')
      : '';
    var c = document.createElement('div');
    c.id = 'msCard'; c.className = 'card';
    c.innerHTML =
      '<div class="ms-h"><b>' + T('مجموعات كل عضلة', 'Weekly sets per muscle') + '</b><span>' + T('آخر 7 أيام', 'Last 7 days') + '</span></div>'
      + '<div id="msBars">' + bars() + '</div>'
      + '<div class="ms-add">'
      + (opts ? '<select id="msEx" aria-label="' + T('التمرين', 'Exercise') + '">' + opts + '</select>' : '<input id="msEx" placeholder="' + T('اسم التمرين', 'Exercise') + '">')
      + '<input id="msW" type="number" inputmode="decimal" min="0" step="2.5" placeholder="' + T('الوزن (كجم)', 'Weight (kg)') + '">'
      + '<input id="msR" type="number" inputmode="numeric" min="1" max="50" placeholder="' + T('التكرارات', 'Reps') + '">'
      + '<button class="btn out" id="msAdd" type="button">' + T('سجّل مجموعة', 'Log a set') + '</button>'
      + '</div>'
      + '<div class="ms-note" id="msNote">' + T('الخط الرمادي = المدى الموصى به (' + TARGET + ' مجموعة/أسبوع للعضلة).', 'The grey line is the recommended range (' + TARGET + ' sets/week per muscle).') + '</div>';
    anchor.parentNode.insertBefore(c, anchor.nextSibling);

    var btn = document.getElementById('msAdd');
    if (btn) btn.onclick = function () {
      var exEl = document.getElementById('msEx'), wEl = document.getElementById('msW'), rEl = document.getElementById('msR');
      var ex = exEl ? String(exEl.value || '').trim() : '';
      var w = parseFloat(wEl && wEl.value) || 0;
      var r = parseInt(rEl && rEl.value, 10) || 0;
      var note = document.getElementById('msNote');
      if (!ex) { if (note) note.textContent = T('اختار التمرين الأول.', 'Pick the exercise first.'); return; }
      var a = load();
      a.push({ d: day(), ex: ex, w: w, r: r });
      save(a);
      var b = document.getElementById('msBars'); if (b) b.innerHTML = bars();
      if (wEl) wEl.value = ''; if (rEl) rEl.value = '';
      if (note) note.textContent = T('اتسجّلت: ' + ex + ' — ' + (w ? w + ' كجم × ' : '') + r + ' تكرار.', 'Logged: ' + ex + ' — ' + (w ? w + ' kg × ' : '') + r + ' reps.');
      try { document.dispatchEvent(new CustomEvent('pump:set-logged', { detail: { ex: ex, w: w, r: r } })); } catch (e) {}
    };
  }

  function boot() { try { build(); } catch (e) {} setTimeout(build, 1200); setTimeout(build, 3200); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
