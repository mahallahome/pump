/* Pump: reminders that reach the phone with the app closed.
   Browser push through the free ntfy.sh relay. No account, no server of ours.
   The phone schedules its own next reminders each time the app opens (relay limit: under 3 days ahead).
   Topic = random secret kept only in this phone's localStorage. Reminder text is generic. */
(function () {
  if (window.__pumpPush) return; window.__pumpPush = 1;
  var RELAY = 'https://ntfy.sh', VAPID = 'BEMjM0sNxh41x0a6Lz3YaqkJ7AUhZefxsOQgw-at69i0fM1CybVBcj7-QQXf4N_tPCgFnOXdRbQ5jrSrr9Yg9Lc';
  /* Our own sender (Cloudflare Worker). Empty = not set up yet: the app falls back to the ntfy relay path below. */
  var PUSH_API = 'https://pump-push.mohamedelmasry129129.workers.dev';
  var TK = 'gymawi_ptopic', SK = 'gymawi_psubbed', RK = 'gymawi_remind';
  function L(a, e) { return (typeof LANG !== 'undefined' && LANG === 'en') ? e : a; }
  function supported() { return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window; }
  function prefs() { try { return JSON.parse(localStorage.getItem(RK) || '{}') || {}; } catch (e) { return {}; } }
  function topic() {
    var t = null; try { t = localStorage.getItem(TK); } catch (e) {}
    if (t) return t;
    var a = new Uint8Array(20); crypto.getRandomValues(a);
    t = 'pump-' + Array.prototype.map.call(a, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
    try { localStorage.setItem(TK, t); } catch (e) {}
    return t;
  }
  function b64(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); var r = atob(s + '==='.slice((s.length + 3) % 4)), u = new Uint8Array(r.length); for (var i = 0; i < r.length; i++) u[i] = r.charCodeAt(i); return u; }
  function ensureSub() {
    return navigator.serviceWorker.ready.then(function (reg) {
      return reg.pushManager.getSubscription().then(function (s) { return s || reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(VAPID) }); });
    }).then(function (sub) {
      var j = sub.toJSON(), key = j.endpoint.slice(-24) + '|' + topic(), done = null;
      try { done = localStorage.getItem(SK); } catch (e) {}
      if (done === key) return sub;
      return fetch(RELAY + '/v1/webpush', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ endpoint: j.endpoint, auth: j.keys.auth, p256dh: j.keys.p256dh, topics: [topic()] }) })
        .then(function (r) { if (!r.ok) throw new Error('relay ' + r.status); try { localStorage.setItem(SK, key); } catch (e) {} return sub; });
    });
  }
  function retry(fn, n) {
    return fn().catch(function (e) {
      if (n <= 0) throw e;
      return new Promise(function (r) { setTimeout(r, (4 - n) * 2500); }).then(function () { return retry(fn, n - 1); });
    });
  }
  function setState(ok, extra) {
    try { localStorage.setItem('gymawi_pstate', JSON.stringify({ ok: ok, at: Date.now(), n: extra || 0 })); } catch (e) {}
  }
  function stateText() {
    var st = null; try { st = JSON.parse(localStorage.getItem('gymawi_pstate') || 'null'); } catch (e) {}
    if (!st) return '';
    if (!st.ok) return L('آخر محاولة فشلت. هنحاول تاني أول ما تفتح التطبيق. التنبيهات لسه بتشتغل لما التطبيق يبقى مفتوح.', 'Last attempt failed. We will retry the next time you open the app. Reminders still work while the app is open.');
    return L('متجدولة ' + st.n + ' تنبيه، آخر تحديث ' + new Date(st.at).toLocaleString('ar-EG') + '. افتح التطبيق كل كام يوم عشان تفضل شغالة.', st.n + ' reminders scheduled, last updated ' + new Date(st.at).toLocaleString() + '. Open the app every few days to keep them going.');
  }

  /* ---- our own server path ---- */
  function keyBytes(sub) { try { return new Uint8Array(sub.options.applicationServerKey); } catch (e) { return null; } }
  function sameKey(a, b) { if (!a || a.length !== b.length) return false; for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false; return true; }
  function srvSub() {
    return fetch(PUSH_API + '/v1/key').then(function (r) { if (!r.ok) throw new Error('key ' + r.status); return r.json(); }).then(function (k) {
      var want = b64(k.key);
      return navigator.serviceWorker.ready.then(function (reg) {
        return reg.pushManager.getSubscription().then(function (cur) {
          if (cur && !sameKey(keyBytes(cur), want)) return cur.unsubscribe().then(function () { return null; });
          return cur;
        }).then(function (cur) { return cur || reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: want }); });
      });
    });
  }
  function srvPost(path, body) {
    return fetch(PUSH_API + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { if (!r.ok) throw new Error('server ' + r.status); return r.json(); });
  }
  function srvBody(sub, p) {
    return { sub: sub.toJSON(), tz: (Intl.DateTimeFormat().resolvedOptions().timeZone || 'Africa/Cairo'), lang: (typeof LANG !== 'undefined' && LANG === 'en') ? 'en' : 'ar',
      rules: { workout: { on: !!p.workout, time: p.workoutTime || '18:00' }, weigh: { on: !!p.weigh, day: typeof p.weighDay === 'number' ? p.weighDay : 5, time: p.weighTime || '08:00' } }, trained: trainedToday() };
  }
  function srvSync() {
    var p = prefs(), on = !!(p.workout || p.weigh);
    return navigator.serviceWorker.ready.then(function (reg) { return reg.pushManager.getSubscription(); }).then(function (cur) {
      if (!on) { return cur ? srvPost('/v1/off', { sub: cur.toJSON() }).then(function () { window.__pumpPushOn = false; return 'off'; }) : 'off'; }
      if (Notification.permission !== 'granted') return 'noperm';
      return retry(function () { return srvSub().then(function (sub) { return srvPost('/v1/sync', srvBody(sub, p)); }); }, 3)
        .then(function () { setState(true, (p.workout ? 1 : 0) + (p.weigh ? 1 : 0)); window.__pumpPushOn = true; return 'ok'; },
              function (e) { window.__pumpPushOn = false; setState(false); throw e; });
    });
  }
  function ymd(d) { return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); }
  function slots() {
    var p = prefs(), out = [], now = Date.now(), max = now + 71 * 36e5;
    for (var i = 0; i < 4; i++) {
      var d = new Date(); d.setDate(d.getDate() + i);
      function at(t) { var a = (t || '').split(':'); var x = new Date(d.getTime()); x.setHours(+a[0] || 0, +a[1] || 0, 0, 0); return x; }
      if (p.workout && p.workoutTime) { var w = at(p.workoutTime); out.push({ id: 'w' + ymd(d), t: w.getTime(), title: L('وقت التمرين يا بطل 💪', 'Workout time, champ 💪'), body: L('يلا نكسر الدنيا!', 'Let’s go!') }); }
      if (p.weigh && typeof p.weighDay === 'number' && d.getDay() === p.weighDay) { var g = at(p.weighTime || '08:00'); out.push({ id: 'g' + ymd(d), t: g.getTime(), title: L('يوم الوزن ⚖️', 'Weigh-in day ⚖️'), body: L('سجّل وزنك النهارده عشان نتابع تقدمك.', 'Log your weight today.') }); }
    }
    return out.filter(function (s) { return s.t > now + 15000 && s.t < max; });
  }
  function post(o) {
    o.topic = topic();
    return fetch(RELAY, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(o) })
      .then(function (r) { if (!r.ok) throw new Error('relay ' + r.status); return r; });
  }
  function put(s) { return post({ sequence_id: s.id, title: s.title, message: s.body, delay: String(Math.floor(s.t / 1000)) }); }
  function del(id) { return fetch(RELAY + '/' + topic() + '/' + id, { method: 'DELETE' }); }
  function allIds() {
    var ids = [];
    for (var i = 0; i < 4; i++) { var d = new Date(); d.setDate(d.getDate() + i); ids.push('w' + ymd(d), 'g' + ymd(d)); }
    return ids;
  }
  function trainedToday() { try { var d = wlLoad(), k = new Date().toISOString().slice(0, 10); return !!(d[k] && d[k].length); } catch (e) { return false; } }
  function sync() {
    if (PUSH_API) return srvSync();
    var p = prefs(), on = !!(p.workout || p.weigh);
    if (!on && !localStorage.getItem(SK)) return Promise.resolve('off');
    if (Notification.permission !== 'granted') return Promise.resolve('noperm');
    return retry(ensureSub, 3).then(function () {
      var want = slots(), keep = {}; want.forEach(function (s) { keep[s.id] = 1; });
      var skipToday = trainedToday() ? 'w' + ymd(new Date()) : null;
      var prev = []; try { prev = JSON.parse(localStorage.getItem('gymawi_psched') || '[]'); } catch (e) {}
      var now = [], sk = skipToday;
      var jobs = prev.filter(function (id) { return !keep[id] || id === sk; }).map(function (id) { return del(id).catch(function () {}); });
      return Promise.all(jobs).then(function () {
        var go = want.filter(function (s) { return s.id !== sk; });
        go.forEach(function (s) { now.push(s.id); });
        return Promise.all(go.map(function (x) { return retry(function () { return put(x); }, 3); })).then(function () { setState(true, go.length); try { localStorage.setItem('gymawi_psched', JSON.stringify(now)); } catch (e) {} });
      });
    }).then(function () { window.__pumpPushOn = on; return 'ok'; }, function (e) { window.__pumpPushOn = false; setState(false); throw e; });
  }

  /* keep the server's schedule in step with this phone: on every open, and when the app
     comes back to the foreground, so a closed app still gets its reminders */
  function autoSync() {
    try {
      var p = prefs();
      if (!(p.workout || p.weigh)) return;
      if (!('Notification' in window) || Notification.permission !== 'granted') return;
      if (!navigator.onLine) return;
      sync().catch(function () {});
    } catch (e) {}
  }
  try {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(autoSync, 4000); });
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') setTimeout(autoSync, 2500); });
    window.addEventListener('online', function () { setTimeout(autoSync, 2000); });
  } catch (e) {}
  function status(msg) { var e = document.getElementById('pushNote'); if (e) e.textContent = msg; }
  /* reminders save: schedule for real */
  if (typeof window.remSave === 'function') {
    var rs = window.remSave;
    window.remSave = function () {
      rs.apply(this, arguments);
      if (!supported()) return;
      var n = 0, iv = setInterval(function () {
        n++; if (Notification.permission === 'denied' || n > 40) clearInterval(iv);
        if (Notification.permission === 'granted') { clearInterval(iv); sync().then(function (r) { status(r === 'ok' ? L('الحجز تم: التنبيهات هتوصلك حتى لو التطبيق مقفول.', 'Scheduled: reminders will reach you even with the app closed.') : ''); }).catch(function () { status(L('معرفناش نظبط تنبيهات والتطبيق مقفول دلوقتي، هتشتغل لما تفتح التطبيق.', 'Could not set up closed-app reminders now. They still work when you open the app.')); }); }
      }, 400);
    };
  }
  /* real test: relay -> browser push service -> this phone */
  if (typeof window.remTest === 'function') {
    var rt = window.remTest;
    window.remTest = function () {
      if (!supported()) return rt.apply(this, arguments);
      Notification.requestPermission().then(function (r) {
        if (r !== 'granted') return rt();
        if (PUSH_API) return srvSub().then(function (sub) { var b = srvBody(sub, prefs()); return srvPost('/v1/test', b); }).then(function (r) { if (!r.ok) throw new Error('push ' + r.status); status(L('اتبعت تنبيه تجريبي، هيوصلك خلال ثواني.', 'Test sent. It should arrive within seconds.')); }).catch(function () { status(L('التنبيه التجريبي ماوصلش. جرّب تاني بعد شوية.', 'The test did not go through. Try again in a minute.')); });
        return ensureSub().then(function () {
          return post({ title: L('تنبيه تجريبي 🔔', 'Test notification 🔔'), message: L('التنبيهات شغالة حتى والتطبيق مقفول.', 'Notifications work even with the app closed.') });
        }).then(function () { status(L('اتبعت تنبيه تجريبي، هيوصلك خلال ثواني.', 'Test sent. It should arrive within seconds.')); })
          .catch(function () { rt(); });
      });
    };
  }
  /* card note: say plainly what this does and its limit */
  if (typeof window.remDraw === 'function') {
    var rd = window.remDraw;
    window.remDraw = function () {
      rd.apply(this, arguments);
      var box = document.getElementById('rembox'); if (!box) return;
      var ps = box.querySelectorAll('p.mute'), old = ps[ps.length - 1];
      if (old && /مفتوح|open/.test(old.textContent)) {
        old.textContent = L('التنبيهات بتوصلك حتى لو التطبيق مقفول، لحد ٣ أيام من آخر مرة فتحت فيها التطبيق. افتحه مرة كل كام يوم عشان تفضل شغالة. على iPhone لازم تضيف التطبيق للشاشة الرئيسية الأول.',
          'Reminders reach you with the app closed, for up to 3 days after you last opened it. Open the app every few days to keep them going. On iPhone, add the app to your Home Screen first.');
        var n = document.createElement('p'); n.id = 'pushNote'; n.className = 'mute'; n.style.cssText = 'font-size:12px;margin-top:6px'; n.textContent = stateText(); old.parentNode.appendChild(n);
      }
    };
  }
  /* each time the app opens: refresh the next 3 days, and tell the old on-open check to stand down */
  function boot() { if (!supported()) return; sync().catch(function () {}); }
  if (document.readyState === 'complete') setTimeout(boot, 4000); else window.addEventListener('load', function () { setTimeout(boot, 4000); });
})();
