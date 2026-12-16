/* v158-breathe.js — جلسة تنفّس ٤-٧-٨ (فجوة رقم ٦ في قايمة المقارنة مع FitOn وTechnogym)
   كارت في تاب «تمريني»: دايرة بتكبر مع الشهيق وتصغر مع الزفير، عدّاد للراوندات.
   مفيش صوت (المتصفح بيمنعه من غير لمس)، ومفيش أي كلام طبي. إضافة بس. */
(function () {
  'use strict';
  if (window.__pumpBreathe) return; window.__pumpBreathe = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }

  var PH = [
    { k: 'in', s: 4, ar: 'شهيق', en: 'Breathe in' },
    { k: 'hold', s: 7, ar: 'احبس', en: 'Hold' },
    { k: 'out', s: 8, ar: 'زفير', en: 'Breathe out' }
  ];
  var CYCLES = 4;

  var CSS = ''
    + '#pxBr{margin:12px 0 0!important;padding:14px!important;text-align:center}'
    + '#pxBr .brH{font-size:15px;font-weight:900;color:#f0ead9;margin:0 0 4px;text-align:start}'
    + '#pxBr .brNote{font-size:11.5px;color:#8d8d8d;margin:0 0 10px;line-height:1.6;text-align:start}'
    + '#pxBr .brStage{height:150px;display:flex;align-items:center;justify-content:center;margin:4px 0 0}'
    + '#pxBr .brCircle{width:76px;height:76px;border-radius:50%;background:radial-gradient(circle at 35% 30%, rgba(226,178,78,.55), rgba(226,178,78,.12));'
    + 'border:1px solid rgba(226,178,78,.5);transition:transform 1s ease-in-out,opacity 1s ease-in-out;transform:scale(1)}'
    + '#pxBr .brLbl{font-size:14px;font-weight:800;color:#e2b24e;margin:8px 0 0;min-height:22px}'
    + '#pxBr .brCount{font-size:11.5px;color:#8d8d8d;margin:4px 0 0}'
    + '#pxBr .brBtn{width:100%;margin:12px 0 0;padding:13px;border-radius:13px;border:0;font:inherit;font-weight:900;background:#e2b24e;color:#141414}'
    + '#pxBr .brBtn.stop{background:rgba(255,255,255,.08);color:#e8e3d5;border:1px solid rgba(255,255,255,.16)}';

  function css() {
    if (document.getElementById('pxBrCss')) return;
    var s = document.createElement('style'); s.id = 'pxBrCss'; s.textContent = CSS; document.head.appendChild(s);
  }

  var st = { on: false, ph: 0, left: 0, cycle: 1, iv: null };

  function stop(box) {
    if (st.iv) { clearInterval(st.iv); st.iv = null; }
    st.on = false; st.ph = 0; st.left = 0;
    var c = box.querySelector('.brCircle'), l = box.querySelector('.brLbl'), n = box.querySelector('.brCount'), b = box.querySelector('.brBtn');
    if (c) { c.style.transform = 'scale(1)'; c.style.opacity = '1'; }
    if (l) l.textContent = '';
    if (n) n.textContent = T('٤ راوندات: شهيق ٤ ثواني، احبس ٧، زفير ٨.', 'Four rounds: in 4 seconds, hold 7, out 8.');
    if (b) { b.textContent = T('ابدأ جلسة تنفّس', 'Start a breathing session'); b.classList.remove('stop'); }
  }

  function step(box) {
    var c = box.querySelector('.brCircle'), l = box.querySelector('.brLbl'), n = box.querySelector('.brCount');
    var p = PH[st.ph];
    if (st.left === 0) st.left = p.s;
    if (l) l.textContent = T(p.ar, p.en) + ' · ' + st.left;
    if (c) {
      if (p.k === 'in') { c.style.transition = 'transform ' + p.s + 's ease-in-out'; c.style.transform = 'scale(1.55)'; }
      if (p.k === 'out') { c.style.transition = 'transform ' + p.s + 's ease-in-out'; c.style.transform = 'scale(0.78)'; }
    }
    if (n) n.textContent = T('راوند ' + st.cycle + ' من ' + CYCLES, 'Round ' + st.cycle + ' of ' + CYCLES);
    st.left--;
    if (st.left <= 0) {
      st.ph++;
      if (st.ph >= PH.length) {
        st.ph = 0; st.cycle++;
        if (st.cycle > CYCLES) { stop(box); if (l) l.textContent = T('خلصت ✓', 'Done ✓'); return; }
      }
      st.left = PH[st.ph].s;
    }
  }

  function card() {
    var d = document.createElement('div');
    d.id = 'pxBr'; d.className = 'card'; d.setAttribute('data-pmp', '1');
    d.innerHTML = '<div class="brH">' + T('تنفّس ٤-٧-٨', '4-7-8 breathing') + '</div>'
      + '<p class="brNote">' + T('أربع راوندات: شهيق ٤ ثواني، احبس ٧، وزفير ٨. بتستخدمها قبل النوم أو بين المجموعات لما تكون مشدود.', 'Four rounds: in for 4 seconds, hold 7, out for 8. Good before sleep or between sets when you feel tense.') + '</p>'
      + '<div class="brStage"><div class="brCircle"></div></div>'
      + '<div class="brLbl"></div>'
      + '<div class="brCount">' + T('٤ راوندات: شهيق ٤ ثواني، احبس ٧، زفير ٨.', 'Four rounds: in 4 seconds, hold 7, out 8.') + '</div>'
      + '<button class="brBtn" type="button">' + T('ابدأ جلسة تنفّس', 'Start a breathing session') + '</button>';
    var btn = d.querySelector('.brBtn');
    btn.addEventListener('click', function () {
      if (st.on) { stop(d); return; }
      st.on = true; st.ph = 0; st.left = PH[0].s; st.cycle = 1;
      btn.textContent = T('وقف', 'Stop'); btn.classList.add('stop');
      step(d);
      if (st.iv) clearInterval(st.iv);
      st.iv = setInterval(function () {
        if (!document.getElementById('pxBr')) { if (st.iv) { clearInterval(st.iv); st.iv = null; } st.on = false; return; }
        step(d);
      }, 1000);
    });
    return d;
  }

  function mount() {
    css();
    var v7 = document.getElementById('v7');
    if (!v7) return;
    if (document.getElementById('pxBr')) return;
    var sup = document.getElementById('pxSup');
    var ref = sup || document.getElementById('pmpBF') || document.getElementById('pmpRec') || v7.lastElementChild;
    var box = card();
    if (ref && ref.parentNode) ref.parentNode.insertBefore(box, ref.nextSibling);
    else v7.appendChild(box);
  }

  function boot() {
    mount();
    var n = 0;
    var iv = setInterval(function () { n++; mount(); if (n > 240) clearInterval(iv); }, 600);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
