/* v104-coach.js — "مدربي" becomes a real chat with a model (was: canned rules in the browser).
   The screen keeps its weight-log card; only the "اسأل مدربك" card is replaced.
   The phone sends the message (and, once per plan change, a profile snapshot the server clamps
   and stores); the answer streams from the coach Edge Function, which reads the profile from
   the database itself and keeps the conversation memory.
   If the server is down the member sees a clear "مش قادر أوصل" line — never a made-up answer. */
(function () {
  'use strict';
  if (window.__pumpCoach) return;
  window.__pumpCoach = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function fmt(s) {
    var h = esc(s);
    h = h.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    h = h.replace(/\n/g, '<br>');
    return h;
  }

  var MSG = {
    hi: T('أهلاً 👋 اسألني في التمرين أو الأكل، وأنا معاك خطوة بخطوة.',
      'Hi 👋 Ask me about training or food, and I will take it step by step.'),
    ph: T('اكتب سؤالك…', 'Type your question…'),
    send: T('ابعت', 'Send'),
    note: T('مدرب بمب بيرد بذكاء اصطناعي على تمرينك وأكلك، ومش بديل لدكتور. لو عندك أعراض خطرة كلم دكتور.',
      'Pump coach answers with AI about your training and food, and is not a doctor. If you have serious symptoms, see a doctor.'),
    login: T('سجّل دخولك الأول عشان المدرب يشتغل.', 'Please log in first so the coach can work.'),
    locked: T('المدرب متاح في التجربة المجانية ومع PRO. فعّل PRO من تاب المزيد.', 'The coach is available in the free trial and with PRO. Activate PRO from the More tab.'),
    busy: T('المدرب مشغول دلوقتي، جرّب تاني بعد شوية.', 'The coach is busy right now. Try again shortly.'),
    limit: T('وصلت لحد رسايل النهارده. نكمل بكرة إن شاء الله 💪', 'You reached today\'s message limit. Let\'s continue tomorrow 💪'),
    hour: T('بعّد شوية بين الرسايل وسيبني أرد عليك صح 🙏', 'Give it a moment between messages and let me answer properly 🙏'),
    off: T('مش قادر أوصل للسيرفر دلوقتي. اتأكد من النت وجرب تاني.', 'Cannot reach the server right now. Check your connection and try again.'),
    newChat: T('محادثة جديدة', 'New chat'),
    typing: T('بيكتب…', 'typing…'),
  };

  function cfg() { try { return (typeof GCFG !== 'undefined' && GCFG && GCFG.url) ? GCFG : null; } catch (e) { return null; } }
  function tok() { try { return (typeof pwTok === 'function') ? pwTok() : null; } catch (e) { return null; } }
  function uidOf(t) {
    try {
      var p = String(t).split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      while (p.length % 4) p += '=';
      return JSON.parse(atob(p)).sub || '';
    } catch (e) { return ''; }
  }

  var KEY_LOG = 'pump_coach_log';
  var KEY_THREAD = 'pump_coach_thread';
  var KEY_SYNC = 'pump_coach_sync';
  var UID = '';
  var threadId = '';
  var busy = false;

  function loadLog() { try { return JSON.parse(localStorage.getItem(KEY_LOG + '_' + UID) || '[]') || []; } catch (e) { return []; } }
  function saveLog(a) { try { localStorage.setItem(KEY_LOG + '_' + UID, JSON.stringify(a.slice(-40))); } catch (e) {} }

  /* ---------- profile: read the plan the app already has on the phone, send once ---------- */
  function plan() { try { return JSON.parse(localStorage.getItem('gymawi') || 'null'); } catch (e) { return null; } }
  function val(id) { var el = $(id); return el ? el.value : ''; }
  /* the weight log is its own key (gymawi_w), not part of the plan blob */
  function weightLog() {
    var raw = null;
    try { raw = JSON.parse(localStorage.getItem('gymawi_w') || 'null'); } catch (e) { return []; }
    var out = [];
    (function walk(v, d) {
      if (!v || d > 4) return;
      if (Object.prototype.toString.call(v) === '[object Array]') {
        if (v.length >= 2 && typeof v[1] !== 'object' && isFinite(Number(v[1]))) { out.push([String(v[0] || '').slice(0, 10), Number(v[1])]); return; }
        for (var i = 0; i < v.length; i++) walk(v[i], d + 1);
        return;
      }
      if (typeof v === 'object') {
        var w = (v.w !== undefined ? v.w : (v.kg !== undefined ? v.kg : v.weight));
        if (w !== undefined && isFinite(Number(w))) out.push([String(v.d || v.date || v.day || '').slice(0, 10), Number(w)]);
        else for (var k in v) if (Object.prototype.hasOwnProperty.call(v, k)) walk(v[k], d + 1);
      }
    })(raw, 0);
    return out.slice(-10);
  }

  function readProfile() {
    var g = plan() || {};
    var W = weightLog();
    var lastW = W.length ? W[W.length - 1][1] : null;
    var p = {
      sex: g.sex || val('sex') || null,
      age: g.age || val('age') || null,
      height_cm: g.h || g.ht || val('h') || null,
      weight_kg: lastW || g.w || g.wt || val('w') || null,
      goal: g.goal || val('goal') || null,
      activity: g.act || val('act') || null,
      days: g.days || null,
      injuries: g.inj || null,
      targets: g.T || null,
      weights: W
    };
    var any = p.sex || p.age || p.height_cm || p.weight_kg || p.goal;
    return any ? p : null;
  }
  function syncProfile(t) {
    var p = readProfile();
    if (!p) return;
    var stamp = JSON.stringify(p);
    try { if (localStorage.getItem(KEY_SYNC + '_' + UID) === stamp) return; } catch (e) {}
    fetch(cfg().url + '/functions/v1/coach', {
      method: 'POST',
      headers: { apikey: cfg().anon || '', Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' },
      body: JSON.stringify({ profile: p })
    }).then(function (r) {
      if (r.ok) { try { localStorage.setItem(KEY_SYNC + '_' + UID, stamp); } catch (e) {} }
    }).catch(function () {});
  }

  /* ---------- ui ---------- */
  var logEl = null, inEl = null, typingEl = null;

  function bubble(role, text) {
    var d = document.createElement('div');
    d.className = 'b ' + (role === 'u' ? 'bu' : 'bc');
    d.innerHTML = fmt(text);
    if (logEl) logEl.appendChild(d);
    scroll();
    return d;
  }
  function scroll() { if (logEl) logEl.scrollTop = logEl.scrollHeight; }

  function render() {
    if (!logEl) return;
    logEl.innerHTML = '';
    var log = loadLog();
    if (!log.length) { bubble('c', MSG.hi); return; }
    log.forEach(function (m) { bubble(m.r === 'u' ? 'u' : 'c', m.t); });
  }

  function mount() {
    var old = $('chat');
    if (!old || $('ckWrap')) return;
    var card = old.closest('.card');
    if (!card) return;

    /* hide the rule-based chat and its copy */
    ['chips', 'chat'].forEach(function (id) { var e = $(id); if (e) e.style.display = 'none'; });
    var q = $('cq');
    if (q) {
      var row = q.closest('.row');
      if (row) row.style.display = 'none';
    }
    Array.prototype.forEach.call(card.querySelectorAll('p.note'), function (n) {
      if (/قواعد جاهزة|ready rules/i.test(n.textContent || '')) n.style.display = 'none';
    });

    var wrap = document.createElement('div');
    wrap.id = 'ckWrap';
    wrap.innerHTML =
      '<div id="ckLog" class="chat" style="min-height:120px;max-height:52vh;overflow-y:auto"></div>' +
      '<div id="ckTyping" class="note" style="display:none;margin:6px 0 0">' + esc(MSG.typing) + '</div>' +
      '<div class="row" style="margin-top:8px;gap:8px">' +
      '<input id="ckIn" placeholder="' + esc(MSG.ph) + '" autocomplete="off">' +
      '<button class="btn sm" id="ckSend" style="flex:0 0 auto;height:44px">' + esc(MSG.send) + '</button>' +
      '</div>' +
      '<p class="note" id="ckNote" style="margin-top:8px">' + esc(MSG.note) + '</p>' +
      '<button class="btn sm" id="ckNew" style="margin-top:8px;background:transparent;border:1px solid var(--line);color:var(--mute);height:36px;font-size:12px">' + esc(MSG.newChat) + '</button>';
    card.appendChild(wrap);

    logEl = $('ckLog');
    inEl = $('ckIn');
    typingEl = $('ckTyping');

    inEl.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); send(); } });
    $('ckSend').addEventListener('click', send);
    $('ckNew').addEventListener('click', function () {
      threadId = '';
      try { localStorage.removeItem(KEY_THREAD + '_' + UID); } catch (e) {}
      saveLog([]);
      render();
    });

    render();
  }

  function typing(on) { if (typingEl) typingEl.style.display = on ? '' : 'none'; }

  function push(r, t) {
    var log = loadLog();
    log.push({ r: r, t: t });
    saveLog(log);
  }

  function send() {
    if (busy || !inEl) return;
    var q = String(inEl.value || '').trim();
    if (!q) return;
    if (q.length > 800) q = q.slice(0, 800);
    inEl.value = '';
    bubble('u', q);
    push('u', q);

    var c = cfg();
    busy = true;
    typing(true);
    Promise.resolve(tok()).then(function (t) {
    if (!c || !t) { busy = false; typing(false); bubble('c', MSG.login); push('c', MSG.login); return; }
    var node = null;
    var acc = '';

    fetch(c.url + '/functions/v1/coach', {
      method: 'POST',
      headers: { apikey: c.anon || '', Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' },
      body: JSON.stringify({ q: q, thread: threadId || undefined })
    }).then(function (res) {
      var tid = res.headers.get('x-coach-thread');
      if (tid) { threadId = tid; try { localStorage.setItem(KEY_THREAD + '_' + UID, tid); } catch (e) {} }
      if (res.status === 401) { typing(false); bubble('c', MSG.login); push('c', MSG.login); return; }
      if (res.status === 402) {
        return res.json().catch(function () { return {}; }).then(function (j) {
          typing(false);
          var m = j && j.error === 'pro' ? MSG.locked : (j && j.error === 'hour' ? MSG.hour : (j && j.error === 'busy' ? MSG.busy : MSG.limit));
          bubble('c', m); push('c', m);
        });
      }
      if (!res.ok) { typing(false); bubble('c', MSG.off); push('c', MSG.off); return; }
      if (!res.body || !res.body.getReader) {
        return res.text().then(function (txt) {
          typing(false);
          var out = (txt || '').indexOf('__ERR_BUSY__') === 0 ? MSG.busy : (txt || MSG.off);
          bubble('c', out); push('c', out);
        });
      }
      node = bubble('c', '');
      var reader = res.body.getReader();
      var dec = new TextDecoder();
      return (function pump() {
        return reader.read().then(function (r) {
          if (r.done) {
            typing(false);
            if (acc.indexOf('__ERR_BUSY__') === 0) { acc = MSG.busy; }
            if (!acc) acc = MSG.off;
            if (node) node.innerHTML = fmt(acc);
            push('c', acc);
            return;
          }
          acc += dec.decode(r.value, { stream: true });
          if (node) { node.innerHTML = fmt(acc.replace('__ERR_BUSY__', MSG.busy)); scroll(); }
          return pump();
        });
      })();
    }).catch(function () {
      typing(false);
      bubble('c', MSG.off); push('c', MSG.off);
    }).then(function () { busy = false; typing(false); });
    });
  }

  /* ---------- boot ---------- */
  function boot() {
    var t = tok();
    if (t && typeof t.then === 'function') t.then(function (v) { UID = uidOf(v || '') || 'anon'; afterAuth(v); });
    else { UID = uidOf(t || '') || 'anon'; afterAuth(t); }
  }
  function afterAuth(t) {
    try { threadId = localStorage.getItem(KEY_THREAD + '_' + UID) || ''; } catch (e) {}
    mount();
    if (t && cfg()) syncProfile(t);
    // the member may log a new weight or change the goal while the app is open:
    // re-send the snapshot when it actually changed (syncProfile compares a stamp)
    setInterval(function () {
      if (!cfg()) return;
      Promise.resolve(tok()).then(function (v) { if (v) syncProfile(v); });
    }, 90000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  /* the coach screen can be redrawn by the app; put our card back if it disappears */
  var mo = null;
  function watch() {
    var sec = document.getElementById('v5');
    if (!sec || mo) return;
    mo = new MutationObserver(function () {
      if (!document.getElementById('ckWrap')) { logEl = null; inEl = null; typingEl = null; mount(); }
    });
    mo.observe(sec, { childList: true, subtree: true });
  }
  setTimeout(watch, 1200);
})();
