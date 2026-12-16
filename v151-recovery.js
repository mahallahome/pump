/* v151-recovery.js — كارت «استشفاء العضلات» (بند من قايمة المقارنة مع JEFIT/WorkoutGen)
   بيقرا سجل التمارين المحفوظ ويقول لكل عضلة: آخر مرة اتمرنت امتى، ومجموعات آخر ٧ أيام،
   وهل جاهزة تتمرن تاني ولا لسه بتستشفى. إضافة بس، مفيش أي تغيير في السجل أو الخطة. */
(function () {
  'use strict';
  if (window.__pumpRecovery) return; window.__pumpRecovery = 1;

  var EX_MG = {
    bench: 'صدر', incdb: 'صدر', dbpress: 'صدر', flyei: 'صدر', incline: 'صدر', mchest: 'صدر',
    row: 'ظهر', dbrow: 'ظهر', dead: 'ظهر', rowi: 'ظهر', csr: 'ظهر', mrow: 'ظهر',
    squat: 'أرجل', goblet: 'أرجل', rdl: 'أرجل', lunge: 'أرجل', dbcalf: 'أرجل', lungeD: 'أرجل',
    ohp: 'كتف', lraise: 'كتف', mlat: 'كتف', fraise: 'كتف',
    curl: 'باي', curli: 'باي', ccurl: 'باي', mcurl: 'باي',
    tri: 'تراي', skull: 'تراي', cpd: 'تراي',
    mcrunch: 'بطن', roll: 'بطن', cabd: 'بطن'
  };
  var MG_EN = { 'صدر': 'Chest', 'ظهر': 'Back', 'أرجل': 'Legs', 'كتف': 'Shoulders', 'باي': 'Biceps', 'تراي': 'Triceps', 'بطن': 'Core' };
  var ORDER = ['صدر', 'ظهر', 'أرجل', 'كتف', 'باي', 'تراي', 'بطن'];
  /* كلمات مفتاحية احتياطية لو الاسم مش موجود في مكتبة التمارين */
  var HINT = [
    ['صدر', /بنش|صدر|فلاي|ضغط دمبل|بيك ديك|كروس/, 'chest|bench|fly|pec'],
    ['ظهر', /تجديف|سحب|عقلة|رفعة ميتة|ظهر|لات|سفلي|روماني/, 'row|pull|dead|lat|back'],
    ['أرجل', /سكوات|رفعة|لانجز|رجل|سمانة|فخذ|جلوت|هيب|ليج/, 'squat|lunge|calf|leg|glute|hip|rdl'],
    ['كتف', /كتف|رفرفة|أكتاف|ضغط كتف|شولدر/, 'shoulder|delt|ohp|lateral raise'],
    ['باي', /باي|كيرل|بايسبس/, 'curl|bicep'],
    ['تراي', /تراي|بوش داون|سكال|ترايسبس/, 'tricep|pushdown|skull'],
    ['بطن', /بطن|كرانش|بلانك|كور|وودتشوب/, 'crunch|plank|core|abs|woodchop']
  ];

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function mgName(m) { return EN() ? (MG_EN[m] || m) : m; }

  function nameToMuscle() {
    var map = {};
    var EX = window.EX, EXK = window.EXK;
    if (EX && EXK) {
      for (var i = 0; i < EX.length; i++) {
        var nm = String(EX[i][0] || '').trim();
        var mg = EX_MG[EXK[i]];
        if (nm && mg) map[nm] = mg;
      }
    }
    return map;
  }

  function guess(name) {
    var s = String(name || '');
    for (var i = 0; i < HINT.length; i++) {
      if (HINT[i][1].test(s) || new RegExp(HINT[i][2], 'i').test(s)) return HINT[i][0];
    }
    return null;
  }

  function todayKey() {
    try { if (typeof window.today === 'function') return String(window.today()); } catch (e) {}
    var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function daysBetween(a, b) {
    var da = new Date(a + 'T00:00:00'), db = new Date(b + 'T00:00:00');
    return Math.round((db - da) / 86400000);
  }

  function data() {
    var log = {};
    try { log = JSON.parse(localStorage.getItem('gymawi_log') || '{}') || {}; } catch (e) { log = {}; }
    var map = nameToMuscle();
    var t = todayKey();
    var out = {};
    ORDER.forEach(function (m) { out[m] = { last: null, sets7: 0, days: null }; });
    Object.keys(log).forEach(function (dk) {
      var items = log[dk];
      if (!items || !items.length) return;
      var age = daysBetween(dk, t);
      if (isNaN(age) || age < 0 || age > 90) return;
      items.forEach(function (it) {
        var nm = it && it.n ? String(it.n).trim() : '';
        var m = map[nm] || guess(nm);
        if (!m || !out[m]) return;
        if (!out[m].last || dk > out[m].last) { out[m].last = dk; out[m].days = age; }
        if (age <= 6) out[m].sets7 += (it.sets && it.sets.length) ? it.sets.length : 1;
      });
    });
    return out;
  }

  function state(days, sets7) {
    if (days === null) return { k: 'none', ar: 'لسه ما اتمرنتش', en: 'Not trained yet', c: '#6f6f6f' };
    if (days <= 1) return { k: 'rest', ar: 'بتستشفى', en: 'Recovering', c: '#e2704e' };
    if (days === 2) return { k: 'mid', ar: 'جاهزة تقريبًا', en: 'Almost ready', c: '#e2b24e' };
    if (days <= 7) return { k: 'ok', ar: 'جاهزة', en: 'Ready', c: '#5fd98a' };
    return { k: 'late', ar: 'فات وقت', en: 'Overdue', c: '#9a8f78' };
  }

  var CSS = ''
    + '#pmpRec{margin:12px 0 0!important;padding:14px!important}'
    + '#pmpRec .rcH{display:flex;align-items:center;justify-content:space-between;margin:0 0 4px}'
    + '#pmpRec .rcH b{font-size:15px;font-weight:900;color:#f0ead9}'
    + '#pmpRec .rcNote{font-size:11.5px;color:#8d8d8d;margin:0 0 10px;line-height:1.6}'
    + '#pmpRec .rcRow{display:flex;align-items:center;gap:9px;padding:9px 0;border-top:1px solid rgba(255,255,255,.06)}'
    + '#pmpRec .rcRow:first-of-type{border-top:0}'
    + '#pmpRec .rcDot{width:9px;height:9px;border-radius:50%;flex:0 0 auto}'
    + '#pmpRec .rcName{font-size:13.5px;font-weight:800;color:#e8e3d5;min-width:52px}'
    + '#pmpRec .rcSt{font-size:12px;font-weight:800}'
    + '#pmpRec .rcSets{margin-inline-start:auto;font-size:11.5px;color:#9d968a;white-space:nowrap}';

  function css() {
    if (document.getElementById('pmpRecCss')) return;
    var s = document.createElement('style');
    s.id = 'pmpRecCss'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function render() {
    var d = data();
    var rows = ORDER.map(function (m) {
      var v = d[m], st = state(v.days, v.sets7);
      var when = v.days === null ? '' : (v.days === 0 ? T('النهارده', 'today') : v.days === 1 ? T('امبارح', 'yesterday') : T('من ' + v.days + ' يوم', v.days + ' days ago'));
      return '<div class="rcRow"><span class="rcDot" style="background:' + st.c + '"></span>'
        + '<span class="rcName">' + mgName(m) + '</span>'
        + '<span class="rcSt" style="color:' + st.c + '">' + T(st.ar, st.en) + '</span>'
        + '<span class="rcSets">' + (when ? when + ' · ' : '') + T(v.sets7 + ' مجموعة/٧ أيام', v.sets7 + ' sets/7d') + '</span></div>';
    }).join('');
    return '<div class="rcH"><b>' + T('استشفاء العضلات', 'Muscle recovery') + '</b></div>'
      + '<p class="rcNote">' + T('محسوب من سجلك: كل عضلة آخر مرة اتمرنت امتى، ومجموع مجموعاتها آخر ٧ أيام.', 'From your log: when each muscle was last trained and its sets over the last 7 days.') + '</p>'
      + rows;
  }

  function mount() {
    css();
    var v7 = document.getElementById('v7');
    if (!v7) return;
    var host = document.querySelector('#v7 #lwbtn');
    host = host && host.parentNode ? host.parentNode : v7;
    var ref = (host.id === 'v7') ? (v7.lastElementChild || null) : host.querySelector('#lwbtn');
    var box = document.getElementById('pmpRec');
    if (!box) {
      box = document.createElement('div');
      box.id = 'pmpRec';
      box.className = 'card';
      box.setAttribute('data-pmp', '1');
      host.insertBefore(box, ref ? ref.nextSibling : null);
    }
    var html = render();
    if (box.getAttribute('data-h') !== html) { box.innerHTML = html; box.setAttribute('data-h', html); }
  }

  function boot() {
    mount();
    var n = 0;
    var iv = setInterval(function () { n++; mount(); if (n > 240) clearInterval(iv); }, 500);
    document.addEventListener('click', function () { setTimeout(mount, 350); }, true);
    try { window.pmpRecoveryRender = mount; } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
