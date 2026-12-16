/* v154-superset.js — سوبر ست + ملاحظة التمرين (فجوة رقم ١ و٢ في قايمة المقارنة مع JEFIT)
   بيفتح كارت في تاب «تمريني»: تختار تمرينين من تمرين النهاردة، عدد الراوندات، ووقت الراحة
   بين الراوندات، والتطبيق يمشي معاك A1 ثم A2 وتايمر. وملاحظة للتمرين بتتحفظ لليوم.
   إضافة بس: مش بيلمس تسجيل المجموعات ولا الخطة. */
(function () {
  'use strict';
  if (window.__pumpSuper) return; window.__pumpSuper = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function ls(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function ss(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function todayKey() {
    try { if (typeof window.today === 'function') return String(window.today()); } catch (e) {}
    var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }

  var CSS = ''
    + '#pxSup{margin:12px 0 0!important;padding:14px!important}'
    + '#pxSup .spH{font-size:15px;font-weight:900;color:#f0ead9;margin:0 0 4px}'
    + '#pxSup .spNote{font-size:11.5px;color:#8d8d8d;margin:0 0 10px;line-height:1.6}'
    + '#pxSup select,#pxSup input[type=number]{width:100%;margin-top:4px;padding:10px;border-radius:11px;'
    + 'background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);color:#f0ead9;font:inherit;font-size:13px;font-weight:700}'
    + '#pxSup label{display:block;font-size:11.5px;color:#9d968a;margin:8px 0 0}'
    + '#pxSup .spRow2{display:flex;gap:8px}'
    + '#pxSup .spRow2>div{flex:1 1 0;min-width:0}'
    + '#pxSup .spBtn{width:100%;margin:12px 0 0;padding:13px;border-radius:13px;border:0;font:inherit;font-weight:900;background:#e2b24e;color:#141414}'
    + '#pxSup .spStop{background:rgba(255,255,255,.08);color:#e8e3d5;border:1px solid rgba(255,255,255,.16)}'
    + '#pxSup .spStage{margin:12px 0 0;font-size:13.5px;color:#e8e3d5;line-height:1.9}'
    + '#pxSup .spStage b{color:#e2b24e}'
    + '#pxSup .spTimer{font-size:26px;font-weight:900;color:#e2b24e;margin:6px 0 0;letter-spacing:1px}'
    + '#pxSup textarea{width:100%;margin-top:4px;padding:10px;border-radius:11px;background:rgba(255,255,255,.05);'
    + 'border:1px solid rgba(255,255,255,.12);color:#f0ead9;font:inherit;font-size:13px;min-height:64px;resize:vertical}';

  function css() {
    if (document.getElementById('pxSupCss')) return;
    var s = document.createElement('style'); s.id = 'pxSupCss'; s.textContent = CSS; document.head.appendChild(s);
  }

  function exNames() {
    var out = [];
    try {
      var v7 = document.getElementById('v7');
      if (!v7) return out;
      var ins = v7.querySelectorAll('input[id^="w_"]');
      for (var i = 0; i < ins.length; i++) {
        var c = ins[i].closest ? ins[i].closest('.card') : null;
        var h = c ? c.querySelector('h2') : null;
        var t = h ? (h.textContent || '').replace(/\s+/g, ' ').trim() : '';
        if (t && out.indexOf(t) < 0) out.push(t);
      }
    } catch (e) {}
    return out;
  }

  var st = { on: false, round: 1, rounds: 3, phase: 'A1', rest: 90, left: 0, iv: null, a: '', b: '' };

  function stopTimer() {
    if (st.iv) { clearInterval(st.iv); st.iv = null; }
    st.on = false; st.left = 0;
  }

  function tick(box) {
    var el = box.querySelector('#spTimer');
    if (st.left > 0) {
      st.left--;
      if (el) el.textContent = Math.floor(st.left / 60) + ':' + ('0' + (st.left % 60)).slice(-2);
      if (st.left === 0) { st.phase = st.phase === 'rest' ? 'A1' : st.phase; paint(box); }
    }
  }

  function paint(box) {
    var stage = box.querySelector('#spStage');
    var timer = box.querySelector('#spTimer');
    if (!stage) return;
    if (!st.on) {
      stage.innerHTML = T('اختار تمرينين من تمرين النهاردة، وابدأ الراوند.', 'Pick two exercises from today and start the round.');
      if (timer) timer.textContent = '';
      return;
    }
    var line = st.phase === 'A1'
      ? T('راوند <b>' + st.round + '/' + st.rounds + '</b> — اعمل <b>' + st.a + '</b> وبعدها على طول ' + st.b,
          'Round <b>' + st.round + '/' + st.rounds + '</b> — do <b>' + st.a + '</b>, then straight into ' + st.b)
      : T('خلصت راوند <b>' + st.round + '/' + st.rounds + '</b> — ارتاح وبعدين ابدأ اللي بعده',
          'Round <b>' + st.round + '/' + st.rounds + '</b> done — rest, then go again');
    stage.innerHTML = line;
    if (timer && st.left > 0) timer.textContent = Math.floor(st.left / 60) + ':' + ('0' + (st.left % 60)).slice(-2);
  }

  function card() {
    var saved = ls('pump_super', {}) || {};
    var noteKey = 'pump_note_' + todayKey();
    var d = document.createElement('div');
    d.id = 'pxSup'; d.className = 'card'; d.setAttribute('data-pmp', '1');
    d.innerHTML = '<div class="spH">' + T('سوبر ست', 'Superset') + '</div>'
      + '<p class="spNote">' + T('تمرينين ورا بعض من غير راحة بينهم، وبعدهم راحة. الراحة بين الراوندات بتحسب لوحدها.', 'Two exercises back to back with no rest between them, then rest. The rest between rounds is timed for you.') + '</p>'
      + '<label>' + T('التمرين الأول', 'First exercise') + '<select id="spA"></select></label>'
      + '<label>' + T('التمرين التاني', 'Second exercise') + '<select id="spB"></select></label>'
      + '<div class="spRow2"><div><label>' + T('عدد الراوندات', 'Rounds') + '<input id="spR" type="number" min="1" max="10" step="1" value="3"></label></div>'
      + '<div><label>' + T('راحة (ثانية)', 'Rest (sec)') + '<input id="spT" type="number" min="15" max="300" step="15" value="90"></label></div></div>'
      + '<button class="spBtn" type="button" id="spGo">' + T('ابدأ السوبر ست', 'Start superset') + '</button>'
      + '<div class="spStage" id="spStage"></div><div class="spTimer" id="spTimer"></div>'
      + '<label>' + T('ملاحظة التمرين النهاردة', 'Note for today') + '<textarea id="spNote" placeholder="' + T('مثال: الكوع اليمين كان حساس في البنش', 'e.g. right elbow felt off on bench') + '"></textarea></label>'
      + '<button class="spBtn spStop" type="button" id="spSave">' + T('احفظ الملاحظة', 'Save note') + '</button>';
    return d;
  }

  function wire(box) {
    var names = exNames();
    var A = box.querySelector('#spA'), B = box.querySelector('#spB');
    if (A && A.options.length === 0) {
      var opts = names.length ? names : [T('التمرين الأول', 'Exercise 1')];
      var fill = function (sel, def) {
        sel.innerHTML = opts.map(function (n) { return '<option>' + n + '</option>'; }).join('');
        if (def && opts.indexOf(def) >= 0) sel.value = def;
      };
      fill(A, names[0]); fill(B, names[1] || names[0]);
    }
    var saved = ls('pump_super', {}) || {};
    if (A && saved.a && names.indexOf(saved.a) >= 0) A.value = saved.a;
    if (B && saved.b && names.indexOf(saved.b) >= 0) B.value = saved.b;
    var R = box.querySelector('#spR'), Tm = box.querySelector('#spT');
    if (R && saved.rounds) R.value = saved.rounds;
    if (Tm && saved.rest) Tm.value = saved.rest;
    var note = box.querySelector('#spNote');
    if (note && !note.value) note.value = localStorage.getItem('pump_note_' + todayKey()) || '';

    var go = box.querySelector('#spGo');
    if (go && !go.__w) {
      go.__w = 1;
      go.addEventListener('click', function () {
        st.a = A ? A.value : ''; st.b = B ? B.value : '';
        st.rounds = Math.max(1, Math.min(10, parseInt(R && R.value, 10) || 3));
        st.rest = Math.max(15, Math.min(300, parseInt(Tm && Tm.value, 10) || 90));
        ss('pump_super', { a: st.a, b: st.b, rounds: st.rounds, rest: st.rest });
        stopTimer();
        st.on = true; st.round = 1; st.phase = 'A1';
        paint(box);
        if (go) go.textContent = T('راوند خلص — راحة', 'Round done — rest');
        if (st.iv) clearInterval(st.iv);
        st.iv = setInterval(function () {
          if (!document.getElementById('pxSup')) { stopTimer(); return; }
          if (st.left > 0) { tick(box); return; }
          if (st.phase === 'A1') { st.phase = 'rest'; st.left = st.rest; paint(box); tick(box); }
          else if (st.phase === 'rest') {
            if (st.round >= st.rounds) { stopTimer(); paint(box); if (go) go.textContent = T('خلصت — ابدأ من جديد', 'Done — start again'); return; }
            st.round++; st.phase = 'A1'; st.left = 0; paint(box);
          }
        }, 1000);
      });
    }
    var sv = box.querySelector('#spSave');
    if (sv && !sv.__w) {
      sv.__w = 1;
      sv.addEventListener('click', function () {
        var n = box.querySelector('#spNote');
        try { localStorage.setItem('pump_note_' + todayKey(), n ? n.value : ''); } catch (e) {}
        if (sv) { sv.textContent = T('اتحفظت ✓', 'Saved ✓'); setTimeout(function () { sv.textContent = T('احفظ الملاحظة', 'Save note'); }, 1600); }
      });
    }
  }

  function mount() {
    css();
    var v7 = document.getElementById('v7');
    if (!v7) return;
    var host = document.querySelector('#v7 #lwbtn');
    host = host && host.parentNode ? host.parentNode : v7;
    var ref = document.getElementById('pmpBF');
    if (!ref || ref.parentNode !== host) ref = document.getElementById('pmpRec');
    if (!ref || ref.parentNode !== host) ref = document.querySelector('#v7 #lwbtn');
    var box = document.getElementById('pxSup');
    if (!box) {
      box = card();
      host.insertBefore(box, ref ? ref.nextSibling : null);
    }
    wire(box);
  }

  function boot() {
    mount();
    var n = 0;
    var iv = setInterval(function () { n++; mount(); if (n > 240) clearInterval(iv); }, 500);
    document.addEventListener('click', function () { setTimeout(mount, 350); }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
