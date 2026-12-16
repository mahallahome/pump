/* v104-coach.js — "مساعد التمرين" becomes a real chat with a model (was: canned rules in the browser).
   The screen keeps its weight-log card; only the "اسأل مساعد التمرين" card is replaced.
   The phone sends the message (and, once per plan change, a profile snapshot the server clamps
   and stores); the answer streams from the training assistant Edge Function, which reads the profile from
   the database itself and keeps the conversation memory.
   If the server is down the member sees a clear "مش قادر أوصل" line — never a made-up answer. */
(function () {
  'use strict';
  if (window.__pumpCoach) return;
  window.__pumpCoach = 1;
  /* v301: الشات القديم (input#cq + #chat) بيتخفي — شات واحد بس هو كارت المساعد ده */
  try {
    var st = document.createElement('style');
    st.id = 'pumpHideLegacyChat';
    st.textContent = '#cq,#chat{display:none!important}#cq+button{display:none!important}';
    (document.head || document.documentElement).appendChild(st);
    var kill = function () {
      try {
        var cq = document.getElementById('cq');
        if (cq) { var row = cq.parentElement; if (row && row.parentElement) row.parentElement.removeChild(row); else if (row) row.removeChild(cq); }
        var ch = document.getElementById('chat');
        if (ch && ch.parentElement) ch.parentElement.removeChild(ch);
      } catch (e) {}
    };
    kill();
    document.addEventListener('DOMContentLoaded', kill);
    window.addEventListener('load', kill);
    setTimeout(kill, 1500);
  } catch (e) {}

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function fmt(s) {
    /* v305: حرف عربي ملزوق برقم بيتفصل بمسافة */
    s = String(s == null ? '' : s)
      .replace(/([\u0621-\u064A])(\d)/g, '$1 $2')
      .replace(/(\d)([\u0621-\u064A])/g, '$1 $2');
    var h = esc(s);
    h = h.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    h = h.replace(/\n/g, '<br>');
    return h;
  }

  var MSG = {
    hi: T('أهلاً، أنا مساعد التمرين في التمرين والأكل — شات حقيقي مش ردود جاهزة. اسألني وأنا معاك خطوة بخطوة.',
      'Hi, I am your training and food coach — a real chat, not canned answers. Ask me and I will take it step by step.'),
    ph: T('اكتب سؤالك…', 'Type your question…'),
    send: T('ابعت', 'Send'),

    login: T('سجّل دخولك الأول عشان مساعد التمرين يشتغل.', 'Please log in first so the training assistant can work.'),
    locked: T('شات مساعد التمرين جاي مع برو، ومتاح كمان في التجربة المجانية. فعّل برو من تاب المزيد.', 'The training assistant chat comes with PRO, and is also available in the free trial. Activate PRO from the More tab.'),
    busy: T('مساعد التمرين مشغول دلوقتي، جرّب تاني بعد شوية.', 'The training assistant is busy right now. Try again shortly.'),
    limit: T('خلصت رسايل النهاردة (الاستخدام عادل). نكمل بكرة إن شاء الله', 'You have used today\'s messages (fair use). Let\'s continue tomorrow'),
    hour: T('بعّد شوية بين الرسايل وسيبني أرد عليك صح', 'Give it a moment between messages and let me answer properly'),
    off: T('مش قادر أوصل للسيرفر دلوقتي. اتأكد من النت وجرب تاني.', 'Cannot reach the server right now. Check your connection and try again.'),
    newChat: T('محادثة جديدة', 'New chat'),
    del: T('امسح محادثاتي', 'Delete my chats'),
    delOk: T('اتمسحت محادثاتك من السيرفر.', 'Your chats are deleted from the server.'),
    delFail: T('مش قادر أمسح المحادثة من السيرفر دلوقتي — محادثاتك لسه محفوظة ومحصلش حذف. جرّب تاني بعد شوية.',
      'Could not delete your chats from the server right now — nothing was deleted. Try again shortly.'),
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
  var UID = '';
  var threadId = '';
  var busy = false;

  function loadLog() { try { return JSON.parse(localStorage.getItem(KEY_LOG + '_' + UID) || '[]') || []; } catch (e) { return []; } }
  function saveLog(a) { try { localStorage.setItem(KEY_LOG + '_' + UID, JSON.stringify(a.slice(-40))); } catch (e) {} }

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
    if ($('ckWrap')) return;
    /* v331: kill() (v301) بيشيل #chat من الصفحة قبل ما نوصل هنا، فالكارت كان بيتمسح
       والشات الحر مابيتولدش أصلًا — العضو كان بيشوف كروت الإجابات السريعة بس.
       بنمسك الكارت من #chips لو #chat مش موجود. */
    var old = $('chat');
    var card = old ? old.closest('.card') : null;
    if (!card) { var ch = $('chips'); if (ch && ch.closest) card = ch.closest('.card'); }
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
      '<div id="ckLog" data-pump-verbatim translate="no" class="chat" style="min-height:120px;max-height:52vh;overflow-y:auto"></div>' +
      '<div id="ckTyping" class="note" style="display:none;margin:6px 0 0">' + esc(MSG.typing) + '</div>' +
      '<div class="row" style="margin-top:8px;gap:8px">' +
      '<input id="ckIn" placeholder="' + esc(MSG.ph) + '" autocomplete="off">' +
      '<button class="btn sm" id="ckSend" style="flex:0 0 auto;height:44px">' + esc(MSG.send) + '</button>' +
      '</div>' +
      '<button class="btn sm" id="ckNew" style="margin-top:8px;background:transparent;border:1px solid var(--line);color:var(--mute);height:36px;font-size:12px">' + esc(MSG.newChat) + '</button>' +
      '<button class="btn sm" id="ckDel" style="margin-top:8px;margin-inline-start:8px;background:transparent;border:1px solid var(--line);color:var(--mute);height:36px;font-size:12px">' + esc(MSG.del) + '</button>';
    card.appendChild(wrap);

    /* v332: الكارت ده كان جوه <div class="pro"> اللي بيتخفي بـ.pro-off (عضو مش PRO)،
       فالشات الحر كان مختفي عن كل حد مش PRO. بنطلّع الكارت بره الحاوية المقفولة
       ونسيبه في نفس الشاشة، والبوابة تبقى على الإرسال (رسالة تسجيل الدخول / رسالة PRO). */
    try {
      var box = card.parentElement;
      if (box && box.classList && box.classList.contains('pro') && box.parentElement) {
        box.parentElement.appendChild(card);
      }
    } catch (e) {}

    logEl = $('ckLog');
    inEl = $('ckIn');
    typingEl = $('ckTyping');

    inEl.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); send(); } });
    $('ckSend').addEventListener('click', function () { send(); });
    $('ckNew').addEventListener('click', function () {
      threadId = '';
      try { localStorage.removeItem(KEY_THREAD + '_' + UID); } catch (e) {}
      saveLog([]);
      render();
    });

    /* the conversation is stored on the server, so the member needs a way to remove it.
       The delete policy in 20261212_coach_privacy.sql allows exactly their own rows, and
       the messages go with the thread through the cascade. */
    $('ckDel').addEventListener('click', function () {
      var c = cfg();
      Promise.resolve(tok()).then(function (v) {
        if (!c || !v) { bubble('c', MSG.login); return; }
        /* Only clear the member's chat when the server actually deleted it. A refused delete
           used to look like success and left the rows on the server. */
        fetch(c.url + '/rest/v1/coach_threads?user_id=eq.' + encodeURIComponent(UID), {
          method: 'DELETE',
          headers: { apikey: c.anon || '', Authorization: 'Bearer ' + v, Prefer: 'return=minimal' }
        }).then(function (r) {
          if (!r || !r.ok) throw new Error('del_failed_' + (r ? r.status : 0));
          threadId = '';
          try { localStorage.removeItem(KEY_THREAD + '_' + UID); } catch (e) {}
          saveLog([]);
          render();
          bubble('c', MSG.delOk);
        }).catch(function () { bubble('c', MSG.delFail); });
      }).catch(function () { bubble('c', MSG.delFail); });
    });

    render();
  }

  function typing(on) { if (typingEl) typingEl.style.display = on ? '' : 'none'; }

  function push(r, t) {
    var log = loadLog();
    log.push({ r: r, t: t });
    saveLog(log);
  }

  // Only built-in exercise IDs, an optional fixed injury region, and numeric summaries leave the device.
  var CONTEXT_GAPS = T('في مجموعات قديمة بأسماء مش واضحة، فمقدرناش نربطها بتمرين محدد. سجلك الأصلي زي ما هو.', 'Some older sets could not be matched to a specific exercise. Your original log is unchanged.');
  var LEGACY = {dead:['Deadlift','ديد ليفت بالبار'],goblet:['Goblet squat'],dbrow:['One-arm dumbbell row'],lraise:['Dumbbell lateral raise'],lunge:['Dumbbell lunges'],crunch:['Weighted Crunch'],pullo:['Dumbbell Pullover (Flat)'],tri:['فرنش بريس نايم بالدامبل']};
  var CTX_SPLITS = ['A','B','push','pull','legs','up','low'];
  function ctxNumber(x, min, max) {
    if (typeof x === 'string' && /^\d+(?:\.\d+)?$/.test(x.trim())) x = Number(x);
    return typeof x === 'number' && isFinite(x) && x >= min && x <= max ? x : undefined;
  }
  function buildCtx() {
    try {
      var g = JSON.parse(localStorage.getItem('gymawi') || '{}') || {};
      var p = g.p || {}, t = g.T || {};
      var date = typeof window.today === 'function' ? window.today() : '';
      var d = date && window.DL && window.DL[date];
      var water = JSON.parse(localStorage.getItem('gymawi_water') || 'null');
      var daySelector = document.getElementById('pdays'), dayIndex = document.getElementById('pday');
      var program = daySelector && /^([2-6]|custom)$/.test(daySelector.value) && window.PRG && window.PRG[daySelector.value];
      var day = program && dayIndex && program[Number(dayIndex.value)];
      var split = day && CTX_SPLITS.indexOf(day[1]) >= 0 ? day[1] : undefined;
      var gymLog = typeof window.wlLoad === 'function' ? window.wlLoad() : {};
      var days = Object.keys(gymLog).filter(function (key) {return /^\d{4}-\d{2}-\d{2}$/.test(key) && key <= date;}).sort().reverse();
      var ids = day && window.DAYS && window.DAYS[day[1]];
      var defs = window.PUMP_WORKOUT;
      function norm(s) { return typeof s==='string' ? s.normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase() : ''; }
      function resolve(entry) {
        if (!defs || !entry) return '';
        if (entry.id && defs.owns(entry.id)) return entry.id;
        var label = norm(entry.n);
        if (!label) return '';
        var hits = Object.keys(defs.rows).filter(function(k){return defs.rows[k].slice(0,2).concat(LEGACY[k] || []).some(function(x){return norm(x)===label;});});
        return hits.length === 1 ? hits[0] : '';
      }
      var gaps = days.some(function(key){return Array.isArray(gymLog[key]) && gymLog[key].some(function(row){return row && Array.isArray(row.sets) && row.sets.length && !resolve(row);});});
      function latest(id) {
        var latestDate = '', result = {};
        var history = window.HIST && window.HIST[id];
        if (Array.isArray(history)) history.forEach(function (e) {
          if (e && typeof e.d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(e.d) && e.d <= date && e.d >= latestDate && ctxNumber(e.w,0,500) !== undefined && ctxNumber(e.r,1,100) !== undefined) {
            latestDate=e.d; result={ w:e.w, r:e.r };
          }
        });
        days.some(function (key) {
          if (key < latestDate) return true;
          var row = Array.isArray(gymLog[key]) && gymLog[key].find(function (x) {
            return resolve(x) === id;
          });
          if (!row || !Array.isArray(row.sets)) return false;
          for (var i=row.sets.length-1;i>=0;i--) {
            var set=row.sets[i];
            if (Array.isArray(set) && ctxNumber(set[0],0,500) !== undefined && ctxNumber(set[1],1,100) !== undefined) { result={w:set[0],r:set[1]}; return true; }
          }
          return false;
        });
        return result;
      }
      var items = Array.isArray(ids) ? ids.filter(function(id){return defs && defs.owns(id);}).slice(0,8).map(function(id){ var m=latest(id); return {id:id,w:ctxNumber(m.w,0,500),r:ctxNumber(m.r,1,100)}; }) : [];
      var ready = ctxNumber(t.cal,800,6000) !== undefined && ctxNumber(t.pro,0,400) !== undefined &&
        ctxNumber(p.age,14,80) !== undefined && ctxNumber(p.w,35,200) !== undefined && ctxNumber(p.h,130,220) !== undefined;
      var zones = ['shoulder','back','knee','hip','elbow','wrist','ankle','neck'];
      return {
        goal: ready && ['cut','keep','bulk'].indexOf(p.goal)>=0 ? p.goal : undefined,
        age: ready ? ctxNumber(p.age,14,80) : undefined,
        height_cm: ready ? ctxNumber(p.h,130,220) : undefined,
        weight_kg: ready ? ctxNumber(p.w,35,200) : undefined,
        days: program ? ctxNumber(program.length,1,7) : undefined,
        t: ready ? {cal:ctxNumber(t.cal,800,6000),pro:ctxNumber(t.pro,0,400)} : undefined,
        today: date ? {cal:ctxNumber(d ? d[0] : 0,0,8000),pro:ctxNumber(d ? d[1] : 0,0,500),water:water && water.d===date ? ctxNumber(water.n,0,30) : 0} : undefined,
        session: items.length ? {split:split,items:items} : undefined,
        history_incomplete: gaps || undefined,
        injury_region: zones.indexOf(g.injury_region) >= 0 ? g.injury_region : undefined
      };
    } catch (e) { return null; }
  }

  function send(q0) {
    if (busy) return;
    if (!q0 && !inEl) return;
    var q = String((typeof q0 === 'string' ? q0 : '') || (inEl && inEl.value) || '').trim();
    if (!q) return;
    if (q.length > 800) q = q.slice(0, 800);

    /* the same danger lists the doctor screen uses, checked here first so a danger message
       never leaves the device; the server screens the same text again. */
    var screened = '';
    try {
      if (window.__redHit && window.__redHit(q)) screened = window.__redText(q, true);
      else if (window.__redSoft && window.__redSoft(q)) screened = window.__redText(q, false);
    } catch (e) {}
    if (screened) {
      inEl.value = '';
      bubble('u', q); push('u', q);
      bubble('c', screened); push('c', screened);
      return;
    }

    if (inEl) inEl.value = '';
    bubble('u', q);
    push('u', q);

    var c = cfg();
    busy = true;
    typing(true);
    Promise.resolve(tok()).then(function (t) {
    if (!c || !t) { busy = false; typing(false); bubble('c', MSG.login); push('c', MSG.login); return; }
    var node = null;
    var acc = '';

    var context = null; /* v303: مفيش قراءة بروفايل ولا تاريخ للعرض */
    /* v339: أي فشل عابر (شبكة/5xx/رد فاضي) بيتعمل له retry مرتين قبل ما العضو يشوف رسالة */
    function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
    function attempt(n) {
      return fetch(c.url + '/functions/v1/coach', {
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
        if (res.status === 429) {
          return res.json().catch(function () { return {}; }).then(function (j) {
            typing(false);
            var m = j && j.error === 'hour' ? MSG.hour : (j && j.error === 'busy' ? MSG.busy : MSG.limit);
            bubble('c', m); push('c', m);
          });
        }
        if (res.status >= 500) {
          if (n < 2) { return wait(700 * (n + 1)).then(function () { return attempt(n + 1); }); }
          typing(false); bubble('c', MSG.off); push('c', MSG.off); return;
        }
        if (!res.ok) { typing(false); bubble('c', MSG.off); push('c', MSG.off); return; }
        if (!res.body || !res.body.getReader) {
          return res.text().then(function (txt) {
            var out = (txt || '').indexOf('__ERR_BUSY__') === 0 ? MSG.busy : (txt || '');
            if (!out || out === MSG.busy) {
              if (n < 2) { return wait(700 * (n + 1)).then(function () { return attempt(n + 1); }); }
              typing(false); bubble('c', MSG.off); push('c', MSG.off); return;
            }
            typing(false); bubble('c', out); push('c', out);
          });
        }
        acc = '';
        node = bubble('c', '');
        var reader = res.body.getReader();
        var dec = new TextDecoder();
        return (function pump() {
          return reader.read().then(function (r) {
            if (r.done) {
              typing(false);
              if (acc.indexOf('__ERR_BUSY__') === 0) acc = '';
              if (!acc.trim()) {
                try { if (node) node.remove(); } catch (e) {}
                if (n < 2) { return wait(700 * (n + 1)).then(function () { return attempt(n + 1); }); }
                bubble('c', MSG.off); push('c', MSG.off); return;
              }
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
        if (n < 2) { return wait(700 * (n + 1)).then(function () { return attempt(n + 1); }); }
        typing(false);
        bubble('c', MSG.off); push('c', MSG.off);
      });
    }
    return attempt(0).then(function () { busy = false; typing(false); });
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
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  /* the training assistant screen can be redrawn by the app; put our card back if it disappears */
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
  window.coachSend = send;
})();
