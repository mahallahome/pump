/* v88-weekly.js — التحدي الأسبوعي (weekly challenge + activity leaderboard)
   Server: public.challenge_week + cw_join(text) / cw_log(int) / cw_board() / cw_me().
   Every row is keyed by the week it belongs to, so the challenge renews itself on Monday
   with no cron and no reset job. Ranking is by activity, computed on the server. */
(function () {
  'use strict';
  var K = 'gymawi_cw';
  function T(ar, en) { return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar; }
  function cache() { try { return JSON.parse(localStorage.getItem(K) || 'null'); } catch (e) { return null; } }
  function setCache(c) { try { if (c) localStorage.setItem(K, JSON.stringify(c)); else localStorage.removeItem(K); } catch (e) {} }
  var ICON = {
    trophy: '<path d="M8 4h8v3.5a4 4 0 0 1-8 0V4z"/><path d="M8 5.5H5V7a3 3 0 0 0 3 3"/><path d="M16 5.5h3V7a3 3 0 0 1-3 3"/><path d="M12 11.5V16"/><path d="M9 20h6"/><path d="M10.5 20a2.5 2.5 0 0 1 3 0"/>',
    bolt: '<path d="M13 2 4.5 13.5H11l-1 8.5 8.5-11.5H12l1-8.5z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/>',
    flame: '<path d="M12 3s5 4.5 5 9a5 5 0 0 1-10 0c0-1.6.7-3 1.5-4"/><path d="M12 21a3 3 0 0 1-3-3c0-2 3-4 3-4s3 2 3 4a3 3 0 0 1-3 3z"/>'
  };
  function ic(kind, size, color) {
    var d = ICON[kind] || '';
    var px = size || 16;
    return '<svg viewBox="0 0 24 24" fill="none" stroke="' + (color || 'currentColor') + '" stroke-width="2" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ' +
      'style="width:' + px + 'px;height:' + px + 'px;vertical-align:-' + Math.round(px / 4) + 'px;margin-inline-end:4px">' + d + '</svg>';
  }
  function rankBadge(i) {
    var bg = ['#d4a017', '#b9c0c8', '#cd7f32'][i] || 'var(--soft)';
    var fg = i < 3 ? '#14110c' : 'inherit';
    return '<span style="display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;' +
      'border-radius:50%;font-size:12px;font-weight:800;background:' + bg + ';color:' + fg + ';margin-inline-end:6px">' + (i + 1) + '</span>';
  }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  var MSG = '', BUSY = false, NAME = '', DEMO = false;

  /* ---- week maths (Cairo) ---- */
  function cairoNow() { return new Date(new Date().toLocaleString('en-US', { timeZone: 'Africa/Cairo' })); }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function weekStart(d) { var x = new Date(d.getTime()); var w = (x.getDay() + 6) % 7; x.setDate(x.getDate() - w); return x; }
  function fmtDay(d) {
    var en = (typeof LANG !== 'undefined' && LANG === 'en');
    return d.toLocaleDateString(en ? 'en-GB' : 'ar-EG', { day: 'numeric', month: 'long' });
  }
  function weekLabel() {
    var s = weekStart(cairoNow()), e = new Date(s.getTime() + 6 * 864e5);
    return fmtDay(s) + ' – ' + fmtDay(e);
  }

  /* ---- names: first name only, never an email or a number ---- */
  function firstWord(n) {
    n = String(n || '').trim().split(/\s+/)[0] || '';
    n = n.replace(/@.*$/, '').replace(/[0-9+_\-.]+/g, '');
    return n.slice(0, 20);
  }
  function fallbackName() {
    var uid = '';
    try { uid = (typeof chUid === 'function' && pwTok.cached) ? '' : ''; } catch (e) {}
    var n = 0, t = '';
    try { t = (typeof pwSess === 'function') ? (pwSess() || {}) : {}; } catch (e) {}
    var id = (t && (t.user_id || t.uid || '')) || '';
    for (var i = 0; i < id.length; i++) n = (n * 31 + id.charCodeAt(i)) % 900;
    return T('لاعب ', 'Player ') + (100 + n);
  }
  function profileName() {
    return tok().then(function (t) {
      try {
        var p = JSON.parse(atob(t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
        var u = p.user_metadata || {};
        var n = firstWord(u.name || u.full_name || u.display_name || u.given_name || '');
        return n || fallbackName();
      } catch (e) { return fallbackName(); }
    }).catch(function () { return fallbackName(); });
  }

  /* ---- server ---- */
  function tok() { return (typeof pwTok === 'function') ? pwTok() : Promise.resolve(null); }
  function signedIn() { if (DEMO) return true; try { return !!(typeof pwSess === 'function' && pwSess()); } catch (e) { return false; } }
  function rpc(fn, body) {
    return tok().then(function (t) {
      if (!t) throw new Error('noauth');
      return fetch(GCFG.url + '/rest/v1/rpc/' + fn, {
        method: 'POST', headers: pwHeaders(t), body: JSON.stringify(body || {})
      }).then(function (r) { if (!r.ok) throw new Error('http' + r.status); return r.json(); });
    });
  }

  function load(silent) {
    if (!signedIn()) { draw(); return; }
    if (!silent) { MSG = T('بنحمّل لوحة الأسبوع…', 'Loading this week…'); draw(); }
    Promise.all([
      rpc('cw_me', {}).catch(function () { return null; }),
      rpc('cw_board', {}).catch(function () { return []; })
    ]).then(function (res) {
      var me = res[0], board = res[1];
      if (Array.isArray(me)) me = me[0] || null;
      if (me && me.display_name) NAME = me.display_name;
      setCache({ me: me, board: Array.isArray(board) ? board : [], at: new Date().toISOString(), week: iso(weekStart(cairoNow())) });
      MSG = '';
      draw();
    }).catch(function () {
      MSG = T('مشكلة في الاتصال — جرّب تحديث تاني.', 'Connection problem — try refresh.');
      draw();
    });
  }

  function join() {
    if (BUSY) return;
    var inp = document.getElementById('cwname');
    var name = firstWord(inp ? inp.value : NAME) || fallbackName();
    BUSY = true; MSG = T('بنحجزلك مكان في الأسبوع…', 'Saving your spot…'); draw();
    rpc('cw_join', { p_name: name }).then(function () {
      BUSY = false; MSG = T('تمام — انت في تحدي الأسبوع.', 'Done — you are in this week.');
      load(true);
    }).catch(function () { BUSY = false; MSG = T('مشكلة في الاتصال — جرّب تاني.', 'Connection problem — try again.'); draw(); });
  }

  function logDay() {
    if (BUSY) return;
    BUSY = true; MSG = T('بنسجل يومك…', 'Logging your day…'); draw();
    var act = activityToday();
    rpc('cw_log', { p_activity: act }).then(function (row) {
      BUSY = false;
      if (Array.isArray(row)) row = row[0] || null;
      MSG = row && row.days >= 7
        ? T('أسبوع كامل — سجّلت ٧ أيام من ٧!', 'A full week — 7 out of 7 days!')
        : T('اتسجل — النشاط زاد ' + act + '.', 'Logged — activity +' + act + '.');
      load(true);
    }).catch(function () { BUSY = false; MSG = T('مشكلة في الاتصال — جرّب تاني.', 'Connection problem — try again.'); draw(); });
  }

  /* what the device contributes to today's activity: sessions and meals logged today */
  function activityToday() {
    var n = 0;
    try { if (typeof wlDays === 'function') { var k = iso(cairoNow()); var d = wlDays(); n += (d && d[k] && d[k].length) ? 3 * d[k].length : 0; } } catch (e) {}
    try { if (typeof wmToday === 'function') { var m = wmToday(); n += Array.isArray(m) ? m.length : 0; } } catch (e) {}
    return Math.max(0, Math.min(40, n));
  }

  function score(b) {
    var act = (b.activity || 0), days = (b.days || 0);
    var left = T(days === 1 ? 'يوم واحد' : days + ' أيام', days + 'd');
    return '<span style="display:inline-flex;align-items:center;gap:2px">' + left + ' · ' + act + ic('bolt', 13) + '</span>';
  }

  function draw() {
    var box = document.getElementById('cbox');
    if (!box) return;
    var c = cache() || {}, me = c.me || null, board = c.board || [];
    var week = iso(weekStart(cairoNow()));
    if (c.week && c.week !== week) { me = null; board = []; }   /* new week: start clean */
    var html = '';

    html += '<div class="card"><h2>' + T('تحدي الأسبوع', 'This week’s challenge') + ic('trophy', 18) + '</h2>' +
      '<p class="sub">' + esc(weekLabel()) + ' · ' + T('بيتجدد لوحده كل يوم اثنين ١٢ بالليل.', 'Renews by itself every Monday at midnight.') + '</p></div>';

    if (!signedIn()) {
      html += '<div class="card"><p class="sub">' + T('التحدي بيحتاج حساب عشان اسمك يظهر في المتصدرين — سجّل من تبويب أسبوعي (في المزيد) وبعدين ارجع هنا.', 'The challenge needs an account so your name shows on the board — sign in from the Weekly tab (in More), then come back.') + '</p></div>';
    } else if (!me) {
      if (!NAME) profileName().then(function (n) { NAME = n; var i = document.getElementById('cwname'); if (i && !i.value) i.value = n; });
      html += '<div class="card"><h2>' + T('ادخل تحدي الأسبوع', 'Join this week') + '</h2>' +
        '<label>' + T('اسمك في المتصدرين', 'Your leaderboard name') + '</label>' +
        '<input id="cwname" maxlength="30" value="' + esc(NAME) + '" placeholder="' + T('مثال: قاهر الحديد', 'e.g. Iron Slayer') + '">' +
        '<button class="btn" onclick="cwJoin()">' + T('ابدأ الأسبوع', 'Start this week') + ic('bolt') + '</button>' +
        '<p class="sub" style="margin-top:8px">' + T('الاسم ده اللي هيظهر للمتدربين التانيين.', 'This is the name other trainees see.') + '</p></div>';
    } else {
      var days = me.days || 0, act = me.activity || 0, rank = me.rank || 0, total = board.length;
      var doneToday = (me.last_day === iso(cairoNow()));
      var pct = Math.round(days / 7 * 100);
      html += '<div class="card" style="text-align:center">' +
        '<div style="font-size:42px;font-weight:800;line-height:1.1">' + act + '</div>' +
        '<div class="sub">' + T('نشاط الأسبوع', 'activity this week') +
        (rank ? ' · ' + T('المركز ', 'rank ') + rank + (total ? T(' من ' + total, ' of ' + total) : '') : '') + '</div>' +
        '<div style="background:var(--soft);border-radius:9px;height:10px;margin:12px 0;overflow:hidden"><div style="width:' + pct + '%;height:100%;background:var(--acc)"></div></div>' +
        '<div class="sub" style="margin-bottom:10px">' + T(days + ' أيام من ٧', days + ' of 7 days') +
        (me.streak > 1 ? ' · ' + T('سلسلة ' + me.streak + ' يوم', me.streak + '-day streak') + ic('flame', 14) : '') + '</div>' +
        (doneToday
          ? '<button class="btn out" disabled>' + T('متسجل النهارده', 'Logged today') + ic('check') + '</button>'
          : '<button class="btn" onclick="cwLog()">' + T('سجّل النهارده', 'Log today') + ic('check') + '</button>') +
        '</div>';

      html += '<div class="card"><h2>' + T('المتصدرين', 'Leaderboard') + ic('trophy', 18) + '</h2>';
      if (!board.length) {
        html += '<p class="sub">' + T('لسه مفيش حد غيرك — كون أول واحد في الأسبوع ده!', 'Nobody else yet — be the first this week!') + '</p>';
      } else {
        if (board.length < 3) {
          html += '<p class="sub" style="margin-bottom:8px">' + T('الأسبوع ده لسه فيه ' + board.length + (board.length === 1 ? ' لاعب' : ' لاعبين') + ' — المتصدرين بيبقوا تحدي من ٣ لاعبين وطالع.', 'Only ' + board.length + ' player' + (board.length === 1 ? '' : 's') + ' this week — the board gets competitive from 3.') + '</p>';
        }
        board.slice(0, 10).forEach(function (b, i) {
          var mine = me && b.user_id === me.user_id;
          html += '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 4px;border-bottom:1px solid var(--line);' + (mine ? 'background:var(--soft);border-radius:8px;font-weight:800' : '') + '">' +
            '<span>' + rankBadge(i) + esc(b.display_name) + (mine ? ' ' + T('(انت)', '(you)') : '') + '</span>' +
            '<span style="white-space:nowrap">' + score(b) + '</span></div>';
        });
      }
      html += '<p class="sub" style="margin-top:8px">' + (c.at ? T('آخر تحديث: ', 'Updated: ') + c.at.slice(0, 16).replace('T', ' ') : '') + '</p>' +
        '<button class="btn out" onclick="cwLoad()">' + T('حدّث', 'Refresh') + ic('refresh') + '</button></div>';
    }

    html += '<div class="card"><h2>' + T('إزاي بيتحسب؟', 'How it is scored') + '</h2>' +
      '<p class="sub">' + T('النشاط = كل يوم تسجله + ٣ لكل تمرين تكتبه + ١ لكل وجبة تسجلها. الحساب والترتيب على السيرفر — مفيش تزوير.', 'Activity = each day you log + 3 per workout you record + 1 per meal you log. Scoring and ranking happen on the server — no cheating.') + '</p></div>';

    html += '<div class="note" style="text-align:center">' + esc(MSG) + '</div>';
    box.innerHTML = html;
  }

  /* local mockup seam: cwDemo({me,board}) paints the screen with sample data */
  window.cwDemo = function (d) { if (d) setCache(d); DEMO = true; draw(); };

  window.cwJoin = join; window.cwLog = logDay; window.cwLoad = function () { load(false); };
  window.cwDraw = draw;
  /* v35 owns tab 14 and calls the global chDraw(): hand the tab over to the weekly screen */
  window.chDraw = draw;
  window.addEventListener('load', function () { draw(); });
})();
