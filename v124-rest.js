/* v124-rest.js — مؤقّت الراحة بين المجموعات (global rest timer)
   بيبدأ لوحده بعد ما تحفظ أي مجموعة، ويفضل شغال وانت بتتنقل بين الصفحات، ولو الشاشة
   طفت أو التطبيق اتصفّح من جديد بيرجع من نفس اللحظة لأن الحساب كله على الساعة.
   شريط رفيع فوق الشريط السفلي — مش نافذة ومش بيقفل حاجة، والشاشة الكبيرة بس لما تدوس عليه.
   صوت + اهتزاز لما الوقت يخلص، وإشعار لو الشاشة مقفولة ومسموح بالإشعارات.
   إضافة بس: مفيش حاجة قديمة اتغيرت. */
(function () {
  'use strict';
  if (window.__pumpRest124) return; window.__pumpRest124 = 1;

  var K = 'pump_rt';            /* {end, dur, ex, set, started} */
  var KL = 'pump_rt_last';      /* آخر مدة اختارها */
  var MAXD = 900;
  var tick = null, AC = null, wake = null, lastBeep = -1, fired = false;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function L(a, e) { return EN() ? e : a; }
  function now() { return Date.now(); }
  function load() { try { var s = JSON.parse(localStorage.getItem(K) || 'null'); return (s && s.end) ? s : null; } catch (e) { return null; } }
  function save(s) { try { s ? localStorage.setItem(K, JSON.stringify(s)) : localStorage.removeItem(K); } catch (e) {} }
  function leftSec(s) { return s ? Math.max(0, Math.round((s.end - now()) / 1000)) : 0; }
  function fmt(t) { var m = Math.floor(t / 60), r = t % 60; return m + ':' + ('0' + r).slice(-2); }

  /* ---------- صوت + اهتزاز ---------- */
  function beep(freq, dur, when, vol) {
    try {
      if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === 'suspended') AC.resume();
      var o = AC.createOscillator(), g = AC.createGain();
      o.type = 'sine'; o.frequency.value = freq;
      var t0 = AC.currentTime + (when || 0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol || 0.22, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(AC.destination);
      o.start(t0); o.stop(t0 + dur + 0.05);
    } catch (e) {}
  }
  function doneSound() {
    beep(880, 0.12, 0); beep(1180, 0.16, 0.16); beep(1480, 0.24, 0.34);
    try { if (navigator.vibrate) navigator.vibrate([180, 90, 180, 90, 260]); } catch (e) {}
  }
  function unlockAudio() { try { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) {} }
  document.addEventListener('pointerdown', unlockAudio, { once: true, passive: true });

  /* ---------- الشاشة تفضل صاحية وقت الراحة ---------- */
  function wakeOn(on) {
    try {
      if (on && !wake && navigator.wakeLock) {
        navigator.wakeLock.request('screen').then(function (l) {
          wake = l;
          l.addEventListener && l.addEventListener('release', function () { wake = null; });
        }).catch(function () {});
      } else if (!on && wake) { try { wake.release(); } catch (e) {} wake = null; }
    } catch (e) {}
  }
  document.addEventListener('visibilitychange', function () {
    var s = load();
    if (!document.hidden && s && leftSec(s) > 0) wakeOn(true);
  });

  /* ---------- CSS ---------- */
  var CSS = ''
    /* الشريط الرفيع فوق الناف بار */
    + '#rtp{position:fixed;left:0;right:0;bottom:calc(72px + env(safe-area-inset-bottom,0px));z-index:120;display:none;'
    + 'align-items:center;gap:10px;height:46px;padding:0 14px;background:rgba(13,18,15,.97);'
    + 'border-top:1px solid rgba(233,197,101,.34);box-shadow:0 -6px 18px rgba(0,0,0,.35);'
    + 'font:inherit;color:#f4f2e8;overflow:hidden;backdrop-filter:blur(8px)}'
    + '#rtp.on{display:flex}'
    + '#rtp .fill{position:absolute;left:0;bottom:0;height:3px;background:linear-gradient(90deg,#e9c565,#f6e0a2);transition:width .4s linear;opacity:.9}'
    + '#rtp .lbl{display:flex;align-items:center;gap:7px;flex:1 1 auto;min-width:0}'
    + '#rtp .dot{width:8px;height:8px;border-radius:50%;background:#e9c565;box-shadow:0 0 0 4px rgba(233,197,101,.16);flex:0 0 8px}'
    + '#rtp .lbl small{font-size:11.5px;color:#a9b6ae;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '#rtp .time{font-size:19px;font-weight:800;font-variant-numeric:tabular-nums;letter-spacing:.3px;flex:0 0 auto;margin:0 2px}'
    + '#rtp .mini{background:rgba(233,197,101,.14);border:1px solid rgba(233,197,101,.4);color:#f0d492;border-radius:999px;'
    + 'padding:5px 10px;font:800 12px inherit;font-family:inherit;cursor:pointer;flex:0 0 auto}'
    + '#rtp .x{background:transparent;border:0;color:#93a097;font-size:18px;line-height:1;padding:4px 2px;cursor:pointer;flex:0 0 auto}'
    + '#rtp.done{background:rgba(12,26,18,.98);border-top-color:rgba(126,224,166,.5)}'
    + '#rtp.done .dot{background:#7ee0a6;box-shadow:0 0 0 4px rgba(126,224,166,.18)}'
    + '#rtp.done .time{color:#9df0bd}'
    + '#rtp.done .fill{background:linear-gradient(90deg,#7ee0a6,#b8f5d0);width:100%!important}'
    + 'html[data-theme="light"] #rtp{background:rgba(255,255,255,.98);color:#13241d;border-top-color:rgba(163,120,32,.4);box-shadow:0 -6px 18px rgba(0,0,0,.10)}'
    + 'html[data-theme="light"] #rtp .lbl small{color:#586a62}'
    + 'html[data-theme="light"] #rtp .mini{background:rgba(163,120,32,.10);border-color:rgba(163,120,32,.35);color:#6b4c08}'
    /* الشاشة الكبيرة */
    + '#rts{position:fixed;inset:0;z-index:960;display:none;background:rgba(4,7,5,.72);backdrop-filter:blur(6px)}'
    + '#rts.on{display:flex;align-items:flex-end;justify-content:center}'
    + '#rts .sh{width:100%;max-width:520px;background:var(--card);border:1px solid var(--line);border-radius:22px 22px 0 0;'
    + 'padding:18px 18px calc(22px + env(safe-area-inset-bottom,0px));text-align:center}'
    + '#rts .hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:4px}'
    + '#rts .hd b{font-size:15px}'
    + '#rts .hd button{background:var(--soft);border:1px solid var(--line);color:var(--ink);border-radius:10px;padding:5px 12px;font:inherit;cursor:pointer}'
    + '#rts .big{font-size:64px;font-weight:800;line-height:1;font-variant-numeric:tabular-nums;color:var(--ink);margin:8px 0 2px}'
    + '#rts .sub{color:var(--mute);font-size:12.5px;margin-bottom:12px;min-height:17px}'
    + '#rts .chips{display:flex;flex-wrap:wrap;gap:7px;justify-content:center;margin:6px 0 12px}'
    + '#rts .chips button{background:var(--soft);border:1px solid var(--line);color:var(--ink);border-radius:999px;padding:7px 13px;font:inherit;font-size:12.5px;cursor:pointer}'
    + '#rts .chips button.on{background:var(--acc);color:var(--accfg);border-color:var(--acc);font-weight:800}'
    + '#rts .row{display:flex;gap:8px;margin-top:6px}'
    + '#rts .row button{flex:1;border-radius:13px;padding:12px 6px;font:inherit;font-weight:800;cursor:pointer;border:1px solid var(--line);background:var(--soft);color:var(--ink)}'
    + '#rts .row .go{background:linear-gradient(180deg,#e2c37d,#c9a455);color:#0b1020;border-color:transparent}'
    + '#rts .note{color:var(--mute);font-size:11.5px;margin-top:10px;line-height:1.7}';

  function css() {
    if (document.getElementById('rt124css')) return;
    var s = document.createElement('style'); s.id = 'rt124css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  var pill = null, sheet = null;

  function build() {
    css();
    if (!document.getElementById('rtp')) {
      pill = document.createElement('div');
      pill.id = 'rtp';
      pill.setAttribute('role', 'status');
      pill.setAttribute('aria-live', 'polite');
      pill.innerHTML = '<span class="fill" id="rtfill" style="width:0"></span>'
        + '<span class="lbl"><span class="dot"></span><small id="rtps">' + L('راحة', 'REST') + '</small></span>'
        + '<span class="time" id="rtpt">0:00</span>'
        + '<button type="button" class="mini" id="rtpa" onclick="rtAdd(30);event.stopPropagation()">+30</button>'
        + '<button type="button" class="x" id="rtpx" aria-label="' + L('اقفل المؤقّت', 'Stop timer') + '" onclick="rtSkip();event.stopPropagation()">✕</button>';
      pill.addEventListener('click', function (ev) {
        if (ev.target && (ev.target.id === 'rtpa' || ev.target.id === 'rtpx')) return;
        rtOpen();
      });
      document.body.appendChild(pill);
    } else pill = document.getElementById('rtp');

    if (!document.getElementById('rts')) {
      sheet = document.createElement('div');
      sheet.id = 'rts';
      sheet.innerHTML = '<div class="sh" role="dialog" aria-modal="true" aria-label="' + L('مؤقّت الراحة', 'Rest timer') + '">'
        + '<div class="hd"><b>' + L('مؤقّت الراحة', 'Rest timer') + '</b><button type="button" onclick="rtClose()">' + L('اقفل', 'Close') + '</button></div>'
        + '<div class="big" id="rtsBig">0:00</div>'
        + '<div class="sub" id="rtsSub"></div>'
        + '<div class="chips" id="rtsChips"></div>'
        + '<div class="row">'
        + '<button type="button" onclick="rtAdd(-15)">−15 ' + L('ث', 's') + '</button>'
        + '<button type="button" class="go" id="rtsGo" onclick="rtToggle()">' + L('ابدأ', 'Start') + '</button>'
        + '<button type="button" onclick="rtAdd(30)">+30 ' + L('ث', 's') + '</button>'
        + '</div>'
        + '<div class="row" style="margin-top:8px"><button type="button" onclick="rtSkip()">' + L('خلصت الراحة — كمّل', 'Done resting') + '</button></div>'
        + '<div class="note">' + L('المؤقّت بيحسب بالساعة، فلو الشاشة طفت أو روحت لصفحة تانية هيلاقي وقته صح. لو قفلت الشاشة وسمحت بالإشعارات هيوصلك إشعار لما تخلص.', 'The timer counts from the clock, so it stays right if the screen sleeps or you change page. With notifications allowed you also get an alert when it ends.') + '</div>'
        + '</div>';
      sheet.addEventListener('click', function (e) { if (e.target === sheet) rtClose(); });
      document.body.appendChild(sheet);
    } else sheet = document.getElementById('rts');

    chips(); render();
  }

  var PRESETS = [30, 45, 60, 90, 120, 150, 180];
  function chips() {
    var box = document.getElementById('rtsChips');
    if (!box) return;
    var s = load(), cur = s ? Math.round(s.dur) : 0;
    box.innerHTML = PRESETS.map(function (v) {
      return '<button type="button" class="' + (Math.abs(cur - v) < 2 ? 'on' : '') + '" onclick="rtStart(' + v + ')">' + v + ' ' + L('ث', 's') + '</button>';
    }).join('');
  }

  function render() {
    var s = load();
    if (!pill) return;
    if (!s) { pill.classList.remove('on', 'done'); document.body.classList.remove('rt-on'); return; }
    var left = leftSec(s), pct = s.dur ? Math.max(0, Math.min(1, left / s.dur)) : 0;
    var fill = document.getElementById('rtfill');
    if (fill) fill.style.width = (pct * 100).toFixed(1) + '%';
    var t = document.getElementById('rtpt'); if (t) t.textContent = left > 0 ? fmt(left) : L('خلصت', 'DONE');
    var sm = document.getElementById('rtps');
    if (sm) {
      if (left <= 0) sm.textContent = L('الراحة خلصت', 'Rest done');
      else sm.textContent = s.ex ? (s.ex + (s.set ? ' · ' + L('مجموعة ', 'set ') + s.set : '')) : L('راحة', 'REST');
    }
    pill.classList.add('on');
    pill.classList.toggle('done', left <= 0);
    document.body.classList.add('rt-on');
    var big = document.getElementById('rtsBig'); if (big) big.textContent = left > 0 ? fmt(left) : '0:00';
    var sub = document.getElementById('rtsSub');
    if (sub) sub.textContent = left > 0
      ? (s.ex ? s.ex + (s.set ? ' · ' + L('بعد المجموعة ', 'after set ') + s.set : '') + ' · ' + s.dur + L(' ث', 's') : L('باقي ', 'Left ') + left + L(' ث', 's'))
      : L('الراحة خلصت — يلا المجموعة اللي جاية 💪', 'Rest is over — next set 💪');
    var go = document.getElementById('rtsGo');
    if (go) go.textContent = left > 0 ? L('وقف', 'Stop') : L('ابدأ', 'Start');
  }

  function loop() {
    var s = load();
    if (!s) { if (tick) { clearInterval(tick); tick = null; } render(); return; }
    var left = leftSec(s);
    if (left > 0 && left <= 3 && left !== lastBeep) { lastBeep = left; beep(620, 0.05, 0, 0.12); }
    if (left <= 0 && !fired) { fired = true; doneSound(); notify(s); wakeOn(false); }
    render();
  }

  function notify(s) {
    try {
      if (!document.hidden) return;
      if (!('Notification' in window) || Notification.permission !== 'granted') return;
      var n = new Notification(L('الراحة خلصت', 'Rest done'), {
        body: s && s.ex ? L('يلا المجموعة اللي جاية في ', 'Next set in ') + s.ex : L('يلا المجموعة اللي جاية 💪', 'Time for your next set 💪'),
        icon: 'icon-192.png', badge: 'icon-192.png', tag: 'pump-rest', dir: EN() ? 'ltr' : 'rtl', lang: EN() ? 'en' : 'ar'
      });
      setTimeout(function () { try { n.close(); } catch (e) {} }, 12000);
    } catch (e) {}
  }

  /* ---------- API ---------- */
  window.rtStart = function (sec, exName, setNo) {
    sec = Math.max(5, Math.min(MAXD, Math.round(+sec || 90)));
    var s = { end: now() + sec * 1000, dur: sec, ex: exName || '', set: setNo || 0, started: now() };
    save(s); fired = false; lastBeep = -1;
    wakeOn(true);
    try { localStorage.setItem(KL, String(sec)); } catch (e) {}
    if (!tick) tick = setInterval(loop, 500);
    render(); chips();
    return s;
  };
  window.rtAdd = function (d) {
    var s = load();
    if (!s) { if (d > 0) rtStart(d); return; }
    s.end = Math.max(now() + 1000, s.end + (+d || 0) * 1000);
    s.dur = Math.max(5, Math.round((s.end - s.started) / 1000));
    save(s); fired = false; lastBeep = -1; render();
    if (leftSec(s) > 0) wakeOn(true);
  };
  window.rtSkip = function () { window.rtStop(); window.rtClose(); };
  window.rtStop = function () { save(null); fired = false; wakeOn(false); if (tick) { clearInterval(tick); tick = null; } render(); };
  window.rtToggle = function () { var s = load(); if (s && leftSec(s) > 0) { window.rtStop(); return; } window.rtStart(load() ? load().dur : 90); };
  window.rtOpen = function () { build(); sheet.classList.add('on'); chips(); render(); };
  window.rtClose = function () { if (sheet) sheet.classList.remove('on'); };
  window.rtState = function () { return load(); };

  /* ---------- اقتراح مدة الراحة ---------- */
  function suggest(tag) {
    var big = String(tag || '').indexOf('+') >= 0;
    var last = 0; try { last = +localStorage.getItem(KL) || 0; } catch (e) {}
    if (big) return last && last >= 90 ? last : 120;
    return last && last <= 90 ? last : 75;
  }
  window.rtSuggest = suggest;

  /* ---------- ربط تلقائي ---------- */
  function exNameOfCard(card) {
    try { var h = card.querySelector('.meal-h h2'); return h ? h.firstChild.textContent.trim() : ''; } catch (e) { return ''; }
  }
  function tagOfCard(card) {
    try { var mt = card.querySelector('.mt'); return mt ? mt.textContent : ''; } catch (e) { return ''; }
  }
  function wrapSave() {
    if (typeof window.wSave !== 'function' || window.wSave.__rt124) return;
    var orig = window.wSave;
    var w = function () {
      var out = orig.apply(this, arguments);
      try {
        var btn = (window.event && window.event.target) || null;
        var card = btn && btn.closest ? btn.closest('.card') : null;
        var name = card ? exNameOfCard(card) : '';
        var tag = card ? tagOfCard(card) : '';
        var n = 1;
        if (card) { n = (parseInt(card.getAttribute('data-rtsets'), 10) || 0) + 1; card.setAttribute('data-rtsets', String(n)); }
        rtStart(suggest(tag), name, n);
      } catch (e) {}
      return out;
    };
    w.__rt124 = 1;
    window.wSave = w;
  }
  function wrapLive() {
    if (typeof window.lwSetDone !== 'function' || window.lwSetDone.__rt124) return;
    var orig = window.lwSetDone;
    var w = function () {
      var out = orig.apply(this, arguments);
      try {
        var st = window.lwState && window.lwState();
        if (st && st.rest) return out;
        var ex = st && st.exs && st.exs[st.xi];
        rtStart(suggest(''), ex ? ex.name : '', ex && ex.done ? ex.done.length : 0);
      } catch (e) {}
      return out;
    };
    w.__rt124 = 1;
    window.lwSetDone = w;
  }

  function boot() {
    build(); wrapSave(); wrapLive();
    var s = load();
    if (s) {
      if (leftSec(s) > 0) { if (!tick) tick = setInterval(loop, 500); wakeOn(true); }
      else fired = true;
      render();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('load', function () { setTimeout(boot, 1200); });
  if (typeof window.tab === 'function') {
    var _tab = window.tab;
    window.tab = function () { var r = _tab.apply(this, arguments); setTimeout(function () { wrapSave(); render(); }, 400); return r; };
  }
})();
