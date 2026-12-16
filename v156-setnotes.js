/* v156-setnotes.js — ملاحظة على كل مجموعة (فجوة رقم ٢ في قايمة المقارنة مع JEFIT)
   تحت كل تمرين في تاب «تمريني» بيضيف خانة ملاحظة صغيرة: بتتحفظ مربوطة بالمجموعة اللي
   سجلتها (رقمها من سجل نفس اليوم) وبتبان في ليستة تحت التمرين. إضافة بس: مش بتلمس wSave
   ولا شكل الكارت الأصلي ولا بيانات السجل. */
(function () {
  'use strict';
  if (window.__pumpSetNotes) return; window.__pumpSetNotes = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function todayKey() {
    try { if (typeof window.today === 'function') return String(window.today()); } catch (e) {}
    var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function all() {
    try { var o = JSON.parse(localStorage.getItem('pump_setnotes') || '{}'); return (o && typeof o === 'object') ? o : {}; } catch (e) { return {}; }
  }
  function put(o) { try { localStorage.setItem('pump_setnotes', JSON.stringify(o)); } catch (e) {} }

  function setCount(exId) {
    try {
      var h = JSON.parse(localStorage.getItem('gymawi_h') || '{}') || {};
      var arr = h[exId] || [];
      var t = todayKey(), n = 0;
      for (var i = 0; i < arr.length; i++) if (arr[i] && arr[i].d === t) n++;
      return n;
    } catch (e) { return 0; }
  }

  var CSS = ''
    + '.snWrap{margin:10px 0 0;border-top:1px dashed rgba(255,255,255,.10);padding-top:9px}'
    + '.snRow{display:flex;gap:7px;align-items:center}'
    + '.snRow input{flex:1 1 auto;min-width:0;padding:9px 10px;border-radius:11px;background:rgba(255,255,255,.05);'
    + 'border:1px solid rgba(255,255,255,.12);color:#f0ead9;font:inherit;font-size:12.5px}'
    + '.snRow button{flex:0 0 auto;padding:9px 13px;border-radius:11px;border:0;font:inherit;font-size:12.5px;font-weight:900;'
    + 'background:rgba(226,178,78,.16);color:#e2b24e;border:1px solid rgba(226,178,78,.4)}'
    + '.snList{margin:8px 0 0;font-size:12px;color:#b9b2a4;line-height:1.9}'
    + '.snList span{display:block}'
    + '.snList b{color:#e2b24e;font-weight:800}'
    + '.snUT{display:block;width:100%;box-sizing:border-box;margin:2px 0 0;padding:0!important;border:0!important;background:transparent!important;box-shadow:none!important;color:#cfc8ba!important;font:inherit!important;font-size:12px!important;line-height:1.8;text-align:start!important;direction:inherit;text-overflow:ellipsis;height:auto!important;min-height:0!important;border-radius:0!important}';

  function css() {
    if (document.getElementById('snCss')) return;
    var s = document.createElement('style'); s.id = 'snCss'; s.textContent = CSS; document.head.appendChild(s);
  }

  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  /* النص اللي كتبه المستخدم بيتعرض جوه textarea للقراءة فقط:
     كل فلاتر الترجمة في التطبيق بتتخطى TEXTAREA، فالكلام بيفضل زي ما هو. */
  /* <input value="..."> مش نص جوّه العنصر، ففلاتر الترجمة اللي بتمشي على نصوص الصفحة مش بتوصله */
  function userText(t) {
    var s = esc(String(t || ''));
    return '<input readonly class="snUT" value="' + s + '" title="' + s + '">';
  }
  function listHtml(exId) {
    var db = all(), k = todayKey() + '|' + exId, arr = db[k] || [];
    if (!arr.length) return '';
    return arr.map(function (x) {
      return '<span><b>' + T('مجموعة ' + x.n, 'Set ' + x.n) + ':</b>' + userText(x.t) + '</span>';
    }).join('');
  }

  function attach(card, exId) {
    if (!card || card.querySelector('.snWrap')) return;
    var w = document.createElement('div');
    w.className = 'snWrap';
    w.innerHTML = '<div class="snRow"><input type="text" maxlength="120" placeholder="' + T('ملاحظة على المجموعة (اختياري)', 'Note on the set (optional)') + '">'
      + '<button type="button">' + T('احفظ', 'Save') + '</button></div>'
      + '<div class="snList">' + listHtml(exId) + '</div>';
    var inp = w.querySelector('input'), btn = w.querySelector('button'), lst = w.querySelector('.snList');
    btn.addEventListener('click', function () {
      var v = (inp.value || '').trim();
      if (!v) return;
      var db = all(), k = todayKey() + '|' + exId, arr = db[k] || [];
      var n = setCount(exId) || (arr.length ? arr[arr.length - 1].n : 1);
      arr.push({ n: n, t: v });
      db[k] = arr.slice(-12);
      put(db);
      lst.innerHTML = listHtml(exId);
      inp.value = '';
      btn.textContent = T('اتحفظت ✓', 'Saved ✓');
      setTimeout(function () { btn.textContent = T('احفظ', 'Save'); }, 1500);
    });
    card.appendChild(w);
  }

  function mount() {
    css();
    var v7 = document.getElementById('v7');
    if (!v7) return;
    var ins = v7.querySelectorAll('input[id^="w_"]');
    for (var i = 0; i < ins.length; i++) {
      var id = (ins[i].id || '').slice(2);
      if (!id) continue;
      var card = ins[i].closest ? ins[i].closest('.card') : null;
      if (!card) continue;
      attach(card, id);
      /* النص اللي كتبه المستخدم لازم يفضل زي ما هو، حتى لو فلتر الترجمة لمسه */
      var lst = card.querySelector('.snWrap .snList');
      if (lst) { var want = listHtml(id); if (lst.innerHTML !== want) lst.innerHTML = want; }
    }
  }

  function boot() {
    mount();
    var n = 0;
    var iv = setInterval(function () { n++; mount(); if (n > 240) clearInterval(iv); }, 600);
    document.addEventListener('click', function () { setTimeout(mount, 400); }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
