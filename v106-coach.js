/* v106-coach.js: Pump gym assistant chat (PRO / trial). Replaces v54-doctor.js in index.html.
   DATA BOUNDARY: this file sends ONLY the typed question and the last 4 chat turns. No profile,
   plan, weight, goal, name, email, phone or id. Talks to the coach proxy (/v1/coach), which
   rebuilds the body again before it reaches Supabase. Chat history stays on the device. */
(function () {
  'use strict';

  var HKEY = 'gymawi_ndchat';
  var MAXQ = 300;
  var built = false, busy = false, left = null;

  /* ---------- storage ---------- */
  function loadH() {
    try { var a = JSON.parse(localStorage.getItem(HKEY) || '[]'); return Array.isArray(a) ? a.slice(-24) : []; }
    catch (e) { return []; }
  }
  function saveH(h) { try { localStorage.setItem(HKEY, JSON.stringify(h.slice(-24))); } catch (e) {} }

  /* ---------- red flags: never answered by the model ---------- */
  var RED = [
    'ألم في الصدر', 'الم في الصدر', 'وجع في الصدر', 'ضيق نفس', 'ضيق في النفس', 'مش قادر أتنفس',
    'إغماء', 'اغماء', 'فقدت الوعي', 'تشنجات', 'دم في البراز', 'دم في البول', 'قيء مستمر',
    'ترجيع مستمر', 'جفاف شديد', 'سكر عالي', 'سكر منخفض', 'غيبوبة', 'أنسولين', 'انسولين',
    'حامل', 'حمل', 'كلى', 'كبد', 'فشل كلوي', 'قلب', 'جلطة', 'سرطان', 'كيميائي', 'غسيل كلوي',
    'عملية جراحية', 'جراحة', 'فقدان وزن غير مبرر', 'نحافة شديدة', 'أنوريكسيا', 'بوليميا',
    'ستيرويد', 'منشطات', 'هرمون نمو', 'حبوب تخسيس'
  ];

  // whole-word match so "كبدة" (liver dish), "تحمل", "حمل الأثقال" or "قلبت" are not red flags
  var AR = '\\u0600-\\u06FF';
  var SAFE = /حمل\s*(ال)?[أا]ثقال|حمل\s*ثقيل|أحمال|احمال/g;
  var RED_RX = null;
  function redRx() {
    if (RED_RX) return RED_RX;
    RED_RX = RED.map(function (k) {
      var e = k.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
      return /[\u0600-\u06FF]/.test(k)
        ? new RegExp('(^|[^' + AR + '])(?:ال|لل|و|ب|ل|ف)?' + e + '(?:ي|ه|ك|ها)?(?![' + AR + '])')
        : new RegExp('\\b' + e + '\\b');
    });
    return RED_RX;
  }
  function redHit(q) {
    var s = String(q || '').toLowerCase().replace(SAFE, ' ');
    var r = redRx();
    for (var i = 0; i < r.length; i++) if (r[i].test(s)) return RED[i];
    return null;
  }

  /* ---------- the member's sex, from the local profile ---------- */


  /* ---------- copy ---------- */
  function say() {
    var ar = {
      intro: 'أهلاً 👋 أنا مساعد الجيم في Pump، مساعد بالذكاء الاصطناعي. اسألني عن التمرين، الفورم، التغذية أو الاستشفاء. أنا مش شايف بياناتك، فاكتب اللي محتاجه في سؤالك.',
      ph: 'اكتب سؤالك هنا…',
      send: 'إرسال',
      clear: 'امسح الشات',
      note: 'إجابات عامة عن الجيم، مش تشخيص ولا بديل لدكتور. متكتبش اسمك أو تليفونك أو بيانات صحية خاصة. لو عندك ألم حاد أو أعراض شديدة، وقّف وروح لدكتور.',
      thinking: 'بيكتب…',
      red: 'السؤال ده محتاج دكتور مختص يشوف الحالة، وأنا مساعد جيم بس. لو في أعراض شديدة أو مستمرة، راجع أقرب مستشفى أو اتصل بالإسعاف.',
      login: 'لازم تسجّل دخول الأول عشان المساعد يشتغل.',
      limit: 'وصلت لحد رسايل النهاردة، والحد بيرجع تاني بكرة.',
      locked: 'المساعد متاح في فترة التجربة المجانية ومع اشتراك برو. فعّل برو من تاب المزيد.',
      off: 'المساعد مش متاح دلوقتي. جرّب تاني بعد شوية.',
      busy: 'الخدمة مشغولة، جرب تاني بعد دقيقة.',
      err: 'حصلت مشكلة في الاتصال. جرّب تاني.',
      left: 'فاضلك {n} النهاردة',
      cap: '',
      tooLong: 'السؤال طويل أوي، اختصره شوية.',
      chips: ['إزاي أظبط الفورم في السكوات؟', 'قد إيه أرتاح بين الأيام؟', 'أكل إيه بعد التمرين؟', 'الفرق بين التضخيم والتنشيف', 'إزاي أكسر ثبات الوزن؟']
    };
    
    var en = {
      intro: 'Hi. I am the Pump gym assistant, an AI assistant. Ask me about training, form, nutrition or recovery. I cannot see your data, so put what I need in your question.',
      ph: 'Type your question…',
      send: 'Send',
      clear: 'Clear chat',
      note: 'General gym information, not a diagnosis and not a substitute for a doctor. Do not write your name, phone or private health details. If you have sharp pain or severe symptoms, stop and see a doctor.',
      thinking: 'typing…',
      red: 'This one needs a specialist doctor to look at your case, and I am only a gym assistant. If the symptoms are severe or ongoing, go to the nearest hospital or call an ambulance.',
      login: 'Please log in first so the assistant can work.',
      limit: 'You reached the message limit for today. It resets tomorrow.',
      locked: 'The assistant is available during the free trial and with PRO. Activate PRO from the More tab.',
      off: 'The assistant is not available right now. Try again shortly.',
      busy: 'The service is busy, try again in a minute.',
      err: 'Connection problem. Try again.',
      left: '{n} messages left today',
      cap: '',
      tooLong: 'That question is too long. Shorten it a bit.',
      chips: ['How do I fix my squat form?', 'How much rest between days?', 'What to eat after training?', 'Bulking vs cutting', 'How do I break a plateau?']
    };
    return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar;
  }

  /* ---------- markup ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function md(s) {
    return esc(s).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\n{2,}/g, '<br><br>').replace(/\n/g, '<br>');
  }

  function shell() {
    var c = say();
    var chips = c.chips.map(function (q) {
      return '<button type="button" class="dc-chip" data-q="' + esc(q) + '">' + esc(q) + '</button>';
    }).join('');
    return '' +
      '<div class="dc-wrap">' +
        '<div class="dc-chips">' + chips + '</div>' +
        '<div class="dc-log" id="dcLog"></div>' +
        '<div class="dc-typing" id="dcTyping" hidden><i></i><i></i><i></i><span>' + esc(c.thinking) + '</span></div>' +
        '<div class="dc-comp">' +
          '<textarea id="dcQ" rows="1" maxlength="' + MAXQ + '" placeholder="' + esc(c.ph) + '" aria-label="' + esc(c.ph) + '"></textarea>' +
          '<button type="button" class="dc-send" id="dcSend" aria-label="' + esc(c.send) + '">' +
            '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12l16-8-6 16-3-6-7-2z"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="dc-meta"><span id="dcLeft"></span><button type="button" id="dcClear">' + esc(c.clear) + '</button></div>' +
        '<p class="dc-note">' + esc(c.note) + '</p>' +
      '</div>';
  }

  function log() { return document.getElementById('dcLog'); }
  function push(kind, text) {
    var l = log(); if (!l) return null;
    var d = document.createElement('div');
    d.className = 'dc-b dc-' + kind;
    d.innerHTML = '<div class="dc-t">' + md(text) + '</div>';
    l.appendChild(d);
    l.scrollTop = l.scrollHeight;
    updateClear();
    return d;
  }
  function updateClear() {
    var cl = document.getElementById('dcClear');
    if (cl) cl.style.visibility = loadH().length ? 'visible' : 'hidden';
  }
  function setLeft(n) {
    left = n;
    var el = document.getElementById('dcLeft');
    if (!el) return;
    var L = say();
    if (n == null || isNaN(n)) { el.textContent = L.cap; return; }
    var isAr = L.left.indexOf('{n}') > -1 && L.left.indexOf('فاضلك') === 0;
    var w = !isAr ? n + ' messages' : (n === 0 ? 'مفيش' : (n === 1 ? 'رسالة' : (n === 2 ? 'رسالتين' : n + ' رسايل')));
    el.textContent = isAr ? (n === 0 ? 'مفيش رسايل فاضلة النهاردة' : 'فاضلك ' + w + ' النهاردة') : L.left.replace('{n}', n);
  }
  function typing(on) {
    var t = document.getElementById('dcTyping');
    if (t) t.hidden = !on;
    busy = !!on;
    var b = document.getElementById('dcSend');
    if (b) b.disabled = !!on;
  }

  function render() {
    var l = log(); if (!l) return;
    var h = loadH();
    l.innerHTML = '';
    if (!h.length) push('doc', say().intro);
    else h.forEach(function (m) { push(m.r === 'u' ? 'me' : 'doc', m.t); });
    l.scrollTop = l.scrollHeight;
    setLeft(left);
    var q = document.getElementById('dcQ');
    if (q) q.placeholder = say().ph;
    updateClear();
  }

  /* ---------- sending ---------- */
  function tok() {
    try { if (typeof pwTok === 'function') return pwTok(); } catch (e) {}
    try {
      var s = JSON.parse(localStorage.getItem('gymawi_sb') || 'null');
      if (s && s.t) return Promise.resolve(s.t);
    } catch (e) {}
    return Promise.resolve(null);
  }

  var PROXY = 'https://pump-push.mohamedelmasry129129.workers.dev/v1/coach';
  function apiUrl() {
    /* our worker proxies the coach function server-to-server, so the browser never
       needs the function's CORS to allow this origin */
    try {
      var h = location.hostname;
      if (h === 'localhost' || h === '127.0.0.1') {
        if (typeof GCFG !== 'undefined' && GCFG && GCFG.url) return GCFG.url + '/functions/v1/coach';
        return '';
      }
    } catch (e) {}
    return PROXY;
  }

  function ask(text) {
    var q = String(text || '').trim();
    if (!q || busy) return;
    var c = say();
    if (q.length > MAXQ) { push('doc', c.tooLong); return; }

    var h = loadH();
    h.push({ r: 'u', t: q }); saveH(h);
    push('me', q);
    var input = document.getElementById('dcQ');
    if (input) { input.value = ''; input.style.height = 'auto'; }

    var hit = redHit(q);
    if (hit) {
      h.push({ r: 'd', t: c.red }); saveH(h);
      push('doc', c.red);
      return;
    }

    var url = apiUrl();
    if (!url) { push('doc', c.off); return; }

    typing(true);
    var body = {
      q: q,
      hist: h.slice(-5, -1).map(function (m) { return { role: m.r === 'u' ? 'user' : 'model', text: m.t }; })
    };

    tok().then(function (t) {
      if (!t) { typing(false); push('doc', c.login); return; }
      return fetch(url, {
        method: 'POST',
        headers: {
          'apikey': (typeof GCFG !== 'undefined' && GCFG.anon) ? GCFG.anon : '',
          'Authorization': 'Bearer ' + t,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      }).then(function (res) {
        var rem = res.headers.get('x-doc-remaining');
        if (rem != null && rem !== '') setLeft(parseInt(rem, 10));
        if (res.status === 401) { typing(false); push('doc', c.login); return; }
        if (res.status === 402 || res.status === 429) {
          return res.json().catch(function () { return {}; }).then(function (j) {
            typing(false);
            push('doc', j && j.error === 'pro' ? c.locked : (j && j.error === 'busy' ? c.busy : c.limit));
          });
        }
        if (!res.ok) { typing(false); push('doc', c.off); return; }

        var node = push('doc', '');
        var t0 = node ? node.querySelector('.dc-t') : null;
        var acc = '';
        if (!res.body || !res.body.getReader) {
          return res.text().then(function (txt) {
            typing(false);
            acc = txt || c.err;
            if (t0) t0.innerHTML = md(acc);
            var hh = loadH(); hh.push({ r: 'd', t: acc }); saveH(hh);
          });
        }
        var reader = res.body.getReader();
        var dec = new TextDecoder();
        return (function pump() {
          return reader.read().then(function (r) {
            if (r.done) {
              typing(false);
              if (!acc) acc = c.err;
              var hh = loadH(); hh.push({ r: 'd', t: acc }); saveH(hh);
              return;
            }
            acc += dec.decode(r.value, { stream: true });
            if (t0) { t0.innerHTML = md(acc); var l = log(); if (l) l.scrollTop = l.scrollHeight; }
            return pump();
          });
        })();
      });
    }).catch(function () { typing(false); push('doc', say().err); });
  }

  /* ---------- mount ---------- */
  /* chat belongs to the signed-in account: clear it on logout or when another account signs in */
  var OKEY = 'gymawi_ndchat_uid';
  function who() {
    return tok().then(function (t) {
      if (!t) return null;
      try {
        var b = t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
        return JSON.parse(decodeURIComponent(escape(atob(b + '==='.slice((b.length + 3) % 4))))).sub || null;
      } catch (e) { return null; }
    }).catch(function () { return null; });
  }
  function sync() {
    return who().then(function (uid) {
      var prev = '';
      try { prev = localStorage.getItem(OKEY) || ''; } catch (e) {}
      if (!uid) {
        if (prev || loadH().length) { saveH([]); left = null; }
        try { localStorage.removeItem(OKEY); } catch (e) {}
      } else if (prev !== uid) {
        saveH([]); left = null;
        try { localStorage.setItem(OKEY, uid); } catch (e) {}
      }
    });
  }
  function mount() { sync().then(mountNow, mountNow); }
  function mountNow() {
    var box = document.getElementById('ndbox');
    if (!box) return;
    if (!built || !box.querySelector('.dc-wrap')) {
      box.innerHTML = shell();
      built = true;
      render();
      var send = document.getElementById('dcSend');
      if (send) send.addEventListener('click', function () { var i = document.getElementById('dcQ'); ask(i ? i.value : ''); });
      var q = document.getElementById('dcQ');
      if (q) {
        q.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ask(q.value); }
        });
        q.addEventListener('input', function () {
          q.style.height = 'auto';
          q.style.height = Math.min(96, q.scrollHeight) + 'px';
        });
      }
      box.addEventListener('click', function (e) {
        var t = (e.target && e.target.closest) ? e.target.closest('.dc-chip') : null;
        if (t) { ask(t.getAttribute('data-q')); return; }
        if (e.target && e.target.id === 'dcClear') { saveH([]); left = null; render(); }
      });
    } else {
      render();
    }
  }

  function whenVisible() {
    try {
      var v8 = document.getElementById('v8');
      if (v8 && !v8.classList.contains('hide')) mount();
    } catch (e) {}
  }

  window.ndMount = mount;
  document.addEventListener('DOMContentLoaded', function () {
    whenVisible();
    try {
      var v8 = document.getElementById('v8');
      if (v8 && window.MutationObserver) new MutationObserver(whenVisible).observe(v8, { attributes: true, attributeFilter: ['class'] });
      if (window.MutationObserver) new MutationObserver(whenVisible).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
    } catch (e) {}
  });
  /* applyPro() runs after login and after the PRO check comes back */
  setTimeout(function () { try { whenVisible(); } catch (e) {} }, 1500);
})();
