/* v46-checkin.js — كارت المتابعة اليومية على الرئيسية (PRO)
   "اتمرنت النهارده؟" one-tap check-in + streak flame, injected at the top of home (v1)
   right under the dashboard rings. Trained state comes from the workout log (wlLoad);
   rest days are stored in gymawi_checkin and do not break the streak.
   Free users see the card locked with the usual PRO trial pitch. */
(function () {
  'use strict';
  function L(ar, en) { return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar; }
  var KEY = 'gymawi_checkin';

  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  function dayKey(off) { var d = new Date(); d.setDate(d.getDate() - off); return d.toISOString().slice(0, 10); }
  function loggedOn(k) {
    try { var d = (typeof wlLoad === 'function') ? wlLoad() : {}; return !!(d[k] && d[k].length); } catch (e) { return false; }
  }
  function trainedOn(k) { var m = load(); return loggedOn(k) || m[k] === 'trained'; }

  function streak() {
    var n = 0, i = trainedOn(dayKey(0)) ? 0 : 1;
    for (; i < 400; i++) {
      var k = dayKey(i);
      if (trainedOn(k)) { n++; continue; }
      if (load()[k] === 'rest') continue; // rest day: streak safe
      break;
    }
    return n;
  }

  function isPro() { return (typeof PRO !== 'undefined') && !!PRO; }

  function draw() {
    var host = document.getElementById('ckin');
    if (!host) return;
    var t = dayKey(0), marks = load();
    var trained = trainedOn(t), rest = !trained && marks[t] === 'rest';
    var s = streak();
    var h = '<div class="card"><div class="dh"><b>' + L('المتابعة اليومية', 'Daily check-in') + ' 🔥</b>' +
      '<span class="note">' + (s > 0
        ? L('سلسلتك: ', 'Your streak: ') + s + L(' يوم ورا بعض', '-day streak')
        : L('ابدأ سلسلتك النهارده', 'Start your streak today')) + '</span></div>';
    if (!isPro()) {
      h += '<p class="note" style="margin:6px 0 0">' +
        L('تابع التزامك يوم بيوم وخلي سلسلتك شغالة.', 'Track your consistency day by day and keep your streak alive.') + '</p>' +
        '<button class="btn" onclick="tab(18)"><i class="pb">PRO</i> ' +
        L('فعّل المتابعة اليومية <svg class="lk" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true" style="vertical-align:-2px;margin-inline-end:4px"><path d="M7 10V7a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="4.5" y="10" width="15" height="10" rx="2.5" fill="currentColor"/></svg> جرّب برو 3 أيام مجانًا', 'Enable daily check-in <svg class="lk" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true" style="vertical-align:-2px;margin-inline-end:4px"><path d="M7 10V7a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="4.5" y="10" width="15" height="10" rx="2.5" fill="currentColor"/></svg> Try Pro free for 3 days') + '</button>';
    } else if (trained) {
      h += '<p style="margin:6px 0 2px">' + L('بطل! تمرين النهارده متسجل ✅', 'Champ! Today\'s workout is in ✅') +
        (s > 1 ? ' — ' + s + ' 🔥' : '') + '</p>' +
        '<button class="btn out" onclick="tab(9)">' + L('افتح سجل التمارين', 'Open workout log') + '</button>';
    } else if (rest) {
      h += '<p style="margin:6px 0 2px">' + L('يوم راحة مسجل 😴 الراحة جزء من التمرين.', 'Rest day logged 😴 Rest is part of training.') + '</p>' +
        '<button class="btn out" onclick="ckinUndo()">' + L('تراجع', 'Undo') + '</button>';
    } else {
      h += '<p style="margin:6px 0 2px;font-weight:800">' + L('اتمرنت النهارده؟', 'Did you train today?') + '</p>' +
        '<button class="btn" onclick="ckinYes()">' + L('اتمرنت ✅', 'I trained ✅') + '</button>' +
        '<button class="btn out" onclick="ckinRest()">' + L('راحة النهارده 😴', 'Rest today 😴') + '</button>';
    }
    host.innerHTML = h + '</div>';
  }

  window.ckinYes = function () {
    var m = load(); m[dayKey(0)] = 'trained'; save(m); draw();
    if (typeof toast === 'function') toast(L('اتسجلت ✅ بالتوفيق في التمرين!', 'Logged ✅ crush it!'));
  };
  window.ckinRest = function () {
    var m = load(); m[dayKey(0)] = 'rest'; save(m); draw();
  };
  window.ckinUndo = function () {
    var m = load(); delete m[dayKey(0)]; save(m); draw();
  };

  function mount() {
    if (document.getElementById('ckin')) { draw(); return; }
    var dash = document.querySelector('#v1 .card.dash');
    if (!dash || !dash.parentNode) return;
    var div = document.createElement('div');
    div.id = 'ckin';
    dash.parentNode.insertBefore(div, dash.nextSibling);
    draw();
  }

  if (typeof window.tab === 'function') {
    var _tab = window.tab;
    window.tab = function (n) {
      var r = _tab.apply(this, arguments);
      if (+n === 1) mount();
      return r;
    };
  }
  if (typeof window.applyPro === 'function') {
    var _applyPro = window.applyPro;
    window.applyPro = function () {
      var r = _applyPro.apply(this, arguments);
      draw();
      return r;
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
