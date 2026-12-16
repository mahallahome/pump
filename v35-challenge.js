/* جيماوي — التحدي (30-day challenge + leaderboard) v35
   Local cache: localStorage 'gymawi_chl' = {me:{...}, board:[...], boardAt}
   Server: public.challenge_entries + join_challenge(text) + challenge_checkin() RPCs.
   Streak math is server-side, so scores cannot be edited from the device.
*/
var CHKEY = 'gymawi_chl';
var CHMSG = '';
var CHBUSY = false;

function chT(ar, en) { return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar; }

function chCache() {
    try { return JSON.parse(localStorage.getItem(CHKEY) || 'null'); } catch (e) { return null; }
}

function chSetCache(c) {
    try {
        if (c) localStorage.setItem(CHKEY, JSON.stringify(c));
        else localStorage.removeItem(CHKEY);
    } catch (e) {}
}

function chUid(tok) {
    try {
        var p = JSON.parse(atob(tok.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
        return p.sub || null;
    } catch (e) { return null; }
}

/* Pull own entry + top 50 leaderboard; cache and redraw */
function chLoad(silent) {
    if (!GCFG.url) return;
    if (!silent) { CHMSG = chT('بنحمّل المتصدرين…', 'Loading the leaderboard…'); chDraw(); }
    pwTok().then(function(tok) {
        if (!tok) { if (!silent) { CHMSG = chT('سجّل دخولك الأول.', 'Sign in first.'); chDraw(); } return; }
        var uid = chUid(tok);
        var h = pwHeaders(tok);
        var meP = fetch(GCFG.url + '/rest/v1/challenge_entries?user_id=eq.' + uid + '&select=*', { headers: h })
            .then(function(r) { return r.json(); }).catch(function() { return []; });
        var boardP = fetch(GCFG.url + '/rest/v1/challenge_entries?select=user_id,display_name,streak,total_days&order=streak.desc,total_days.desc&limit=50', { headers: h })
            .then(function(r) { return r.json(); }).catch(function() { return []; });
        Promise.all([meP, boardP]).then(function(res) {
            var me = (res[0] && res[0][0]) || null;
            var board = Array.isArray(res[1]) ? res[1] : [];
            chSetCache({ me: me, board: board, boardAt: new Date().toISOString(), uid: uid });
            CHMSG = '';
            chDraw();
        });
    });
}

function chJoin() {
    if (CHBUSY) return;
    var inp = $('chname'), name = inp ? inp.value.trim() : '';
    CHBUSY = true;
    CHMSG = chT('بنحجزلك مكان في التحدي…', 'Reserving your spot…');
    chDraw();
    pwTok().then(function(tok) {
        CHBUSY = false;
        if (!tok) { CHMSG = chT('سجّل حسابك الأول من تبويب أسبوعي وبعدين ارجع هنا.', 'Sign in from the Weekly tab first, then come back.'); chDraw(); return; }
        fetch(GCFG.url + '/rest/v1/rpc/join_challenge', {
            method: 'POST',
            headers: pwHeaders(tok),
            body: JSON.stringify({ p_name: name })
        }).then(function(r) {
            if (!r.ok) throw 0;
            return r.json();
        }).then(function(row) {
            CHMSG = chT('تمام ✅ انت في التحدي. أول يوم مستنيك!', 'Done ✅ you are in. Day one is waiting!');
            chLoad(true);
        }).catch(function() {
            CHMSG = chT('مشكلة في الاتصال — جرب تاني.', 'Connection problem — try again.');
            chDraw();
        });
    });
}

function chCheckin() {
    if (CHBUSY) return;
    CHBUSY = true;
    CHMSG = chT('بنسجل يومك…', 'Logging your day…');
    chDraw();
    pwTok().then(function(tok) {
        CHBUSY = false;
        if (!tok) { CHMSG = chT('سجّل دخولك الأول.', 'Sign in first.'); chDraw(); return; }
        var before = (chCache() || {}).me;
        fetch(GCFG.url + '/rest/v1/rpc/challenge_checkin', {
            method: 'POST',
            headers: pwHeaders(tok),
            body: '{}'
        }).then(function(r) {
            if (!r.ok) throw 0;
            return r.json();
        }).then(function(row) {
            if (row && before && row.streak === before.streak && row.total_days === before.total_days) {
                CHMSG = chT('يومك متسجل بالفعل ✅ نفسك بكرة!', 'Today is already logged ✅ see you tomorrow!');
            } else if (row && row.streak > 1) {
                CHMSG = chT('سلسلة ', 'Streak ') + row.streak + chT(' يوم متتاليين 🔥 كمل!', ' days in a row 🔥 keep going!');
            } else {
                CHMSG = chT('اتسجل ✅ أول يوم في السلسلة — بكرة نكملها!', 'Logged ✅ first day of the streak — keep it alive tomorrow!');
            }
            chLoad(true);
        }).catch(function() {
            CHMSG = chT('مشكلة في الاتصال — جرب تاني.', 'Connection problem — try again.');
            chDraw();
        });
    });
}

function chDraw() {
    var box = $('cbox');
    if (!box) return;
    var c = chCache() || {};
    var me = c.me || null;
    var sess = pwSess();
    var html = '';
    html += '<div class="card"><h2>' + chT('تحدي الـ30 يوم 🏆', 'The 30-day challenge 🏆') + '</h2>' +
        '<p class="sub">' + chT('سجّل كل يوم بتزام فيه مع خطتك، كوّن أطول سلسلة، ونافس باقي المتدربين على المتصدرين. السلسلة بتحسب من السيرفر — مفيش تزوير 💪', 'Log every day you stick to your plan, build the longest streak, and compete on the leaderboard. Streaks are counted server-side — no cheating 💪') + '</p></div>';

    if (!GCFG.url || !sess) {
        html += '<div class="card"><p class="sub">' + chT('التحدي بيحتاج حساب عشان اسمك يظهر في المتصدرين — سجّل من تبويب أسبوعي (في المزيد) وبعدين ارجع هنا.', 'The challenge needs an account so your name appears on the leaderboard — sign in from the Weekly tab (in More), then come back here.') + '</p></div>';
    } else if (!me) {
        html += '<div class="card"><h2>' + chT('ادخل التحدي', 'Join the challenge') + '</h2>' +
            '<label>' + chT('اسمك في المتصدرين', 'Your leaderboard name') + '</label>' +
            '<input id="chname" maxlength="30" placeholder="' + chT('مثال: قاهر الحديد', 'e.g. Iron Slayer') + '">' +
            '<button class="btn" onclick="chJoin()">' + chT('ابدأ التحدي 🔥', 'Start the challenge 🔥') + '</button>' +
            '<p class="sub" style="margin-top:8px">' + chT('الاسم ده اللي هيظهر للمتدربين التانيين.', 'This name is what other trainees will see.') + '</p></div>';
    } else {
        var done = me.last_checkin === ckDay();
        var pct = Math.min(100, Math.round((me.total_days || 0) / 30 * 100));
        html += '<div class="card" style="text-align:center">' +
            '<div style="font-size:44px;font-weight:800;line-height:1.1">' + (me.streak || 0) + ' 🔥</div>' +
            '<div class="sub">' + chT('يوم متتالي', 'day streak') + ' · ' + chT('المجموع: ', 'total: ') + (me.total_days || 0) + ' / 30</div>' +
            '<div style="background:var(--soft);border-radius:9px;height:10px;margin:12px 0;overflow:hidden"><div style="width:' + pct + '%;height:100%;background:var(--acc)"></div></div>' +
            (done ?
                '<button class="btn out" disabled>' + chT('يومك متسجل ✅', 'Today logged ✅') + '</button>' :
                '<button class="btn" onclick="chCheckin()">' + chT('أنجزت النهارده ✅', 'I did it today ✅') + '</button>') +
            '</div>';
        /* leaderboard */
        var board = c.board || [];
        html += '<div class="card"><h2>' + chT('المتصدرين 🥇', 'Leaderboard 🥇') + '</h2>';
        if (!board.length) {
            html += '<p class="sub">' + chT('لسه مفيش حد غيرك — كون أول واحد يتصدر!', 'No one else here yet — be the first on top!') + '</p>';
        } else {
            var medals = ['🥇', '🥈', '🥉'];
            board.forEach(function(b, i) {
                var mine = c.uid && b.user_id === c.uid;
                html += '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 4px;border-bottom:1px solid var(--line);' + (mine ? 'background:var(--soft);border-radius:8px;font-weight:800' : '') + '">' +
                    '<span>' + (medals[i] || (i + 1) + '.') + ' ' + pgEsc(b.display_name) + (mine ? ' ' + chT('(انت)', '(you)') : '') + '</span>' +
                    '<span style="white-space:nowrap">' + (b.streak || 0) + ' 🔥 · ' + (b.total_days || 0) + chT(' يوم', 'd') + '</span></div>';
            });
        }
        html += '<p class="sub" style="margin-top:8px">' + (c.boardAt ? chT('آخر تحديث: ', 'Updated: ') + c.boardAt.slice(0, 16).replace('T', ' ') : '') + '</p>' +
            '<button class="btn out" onclick="chLoad()">' + chT('حدّث المتصدرين 🔄', 'Refresh 🔄') + '</button></div>';
    }
    html += '<div class="note" style="text-align:center">' + CHMSG + '</div>';
    box.innerHTML = html;
}

/* integration: tab(), wipe(), boot */
(function() {
    var _tab = tab;
    tab = function(n) {
        _tab(n);
        var v14 = $('v14');
        if (v14) v14.className = n === 14 ? '' : 'hide';
        var bm = $('bm');
        if (n === 14 && bm) bm.className = 'on';
        if (n === 14) {
            chDraw();
            if (GCFG.url && pwSess()) chLoad(true);
        }
    };
    var _wipe = wipe;
    wipe = function() {
        _wipe.apply(this, arguments);
        chSetCache(null);
        chDraw();
    };
    window.addEventListener('load', function() { chDraw(); });
})();
