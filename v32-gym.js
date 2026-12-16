/* جيماوي — جيمي (My Gym: join with code + sync to coach) v32
   Local flag: localStorage 'gymawi_gym' = {name, joined}
   Sync: upserts into public.member_logs (workout log + weight + measurements; photos stay local).
*/
var GMKEY = 'gymawi_gym';
var GMMSG = '';
var GMSYNCING = false;

function gmT(ar, en) { return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar; }

function gmFlag() {
    try { return JSON.parse(localStorage.getItem(GMKEY) || 'null'); } catch (e) { return null; }
}

function gmSetFlag(f) {
    try {
        if (f) localStorage.setItem(GMKEY, JSON.stringify(f));
        else localStorage.removeItem(GMKEY);
    } catch (e) {}
}

function gmUid(tok) {
    try {
        var p = JSON.parse(atob(tok.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
        return p.sub || null;
    } catch (e) { return null; }
}

function gmJoin() {
    var inp = $('gmcode'), code = inp ? inp.value.trim().toUpperCase() : '';
    if (!/^[A-Z0-9]{3}-[A-Z0-9]{4}$/.test(code)) {
        GMMSG = gmT('اكتب كود الجيم اللي مساعد التمرين ادّاهولك.', 'Enter the gym code your training assistant gave you.');
        gmDraw();
        return;
    }
    GMMSG = gmT('بنشيك على الكود…', 'Checking the code…');
    gmDraw();
    pwTok().then(function(tok) {
        if (!tok) {
            GMMSG = gmT('سجّل حسابك الأول من تبويب أسبوعي وبعدين ارجع هنا.', 'Sign in from the Weekly tab first, then come back.');
            gmDraw();
            return;
        }
        fetch(GCFG.url + '/rest/v1/rpc/join_gym', {
            method: 'POST',
            headers: pwHeaders(tok),
            body: JSON.stringify({ p_code: code })
        }).then(function(r) { return r.json(); }).then(function(name) {
            if (typeof name === 'string' && name) {
                gmSetFlag({ name: name, joined: ckDay() });
                GMMSG = gmT('تمام ✅ انت دلوقتي في ', 'Done ✅ you joined ') + name;
                gmSync();
            } else {
                GMMSG = gmT('الكود ده مش صح — اتأكد منه مع مساعد التمرين.', 'This code is not valid — check it with your training assistant.');
            }
            gmDraw();
        }).catch(function() {
            GMMSG = gmT('مشكلة في الاتصال — جرب تاني.', 'Connection problem — try again.');
            gmDraw();
        });
    });
}

/* Build merged per-day rows from local log + weight */
function gmRows(uid) {
    var rows = {};
    try {
        var log = wlLoad ? wlLoad() : {};
        Object.keys(log).forEach(function(day) {
            if (log[day] && log[day].length) rows[day] = { user_id: uid, day: day, log: log[day], prog: null };
        });
    } catch (e) {}
    try {
        var prog = pgLoad ? pgLoad() : { weight: [], meas: {} };
        (prog.weight || []).forEach(function(w) {
            if (!rows[w.d]) rows[w.d] = { user_id: uid, day: w.d, log: null, prog: null };
            rows[w.d].prog = rows[w.d].prog || {};
            rows[w.d].prog.kg = w.kg;
        });
        var latest = {}, anyM = false;
        Object.keys(prog.meas || {}).forEach(function(k) {
            var arr = prog.meas[k] || [];
            if (arr.length) { latest[k] = arr[arr.length - 1].v; anyM = true; }
        });
        if (anyM) {
            var today = ckDay();
            if (!rows[today]) rows[today] = { user_id: uid, day: today, log: null, prog: null };
            rows[today].prog = rows[today].prog || {};
            rows[today].prog.meas = latest;
        }
    } catch (e) {}
    /* keep last 90 days only */
    var cut = ckDay(new Date(Date.now() - 90 * 864e5));
    return Object.keys(rows).filter(function(d) { return d >= cut; }).map(function(d) { return rows[d]; });
}

function gmSync(silent) {
    var f = gmFlag();
    if (!f || GMSYNCING) return;
    GMSYNCING = true;
    if (!silent) { GMMSG = gmT('بنزامن بياناتك مع مساعد التمرين…', 'Syncing with your training assistant…'); gmDraw(); }
    pwTok().then(function(tok) {
        if (!tok) { GMSYNCING = false; if (!silent) { GMMSG = gmT('سجّل دخولك الأول.', 'Sign in first.'); gmDraw(); } return; }
        var uid = gmUid(tok);
        var rows = uid ? gmRows(uid) : [];
        if (!rows.length) { GMSYNCING = false; if (!silent) { GMMSG = gmT('لسه مفيش بيانات تتزامن — سجّل تمرين أو وزن الأول.', 'Nothing to sync yet — log a workout or your weight first.'); gmDraw(); } return; }
        fetch(GCFG.url + '/rest/v1/member_logs', {
            method: 'POST',
            headers: Object.assign(pwHeaders(tok), { 'Prefer': 'resolution=merge-duplicates' }),
            body: JSON.stringify(rows)
        }).then(function(r) {
            GMSYNCING = false;
            if (r.ok || r.status === 201) {
                f.last = new Date().toISOString();
                gmSetFlag(f);
                GMMSG = gmT('اتزامنت ✅ مساعد التمرين يقدر يشوف تقدمك دلوقتي.', 'Synced ✅ your training assistant can see your progress now.');
            } else {
                GMMSG = gmT('المزامنة ما تمتش — ممكن تحتاج اشتراك برو شغال.', 'Sync failed — an active Pro subscription may be required.');
            }
            gmDraw();
        }).catch(function() {
            GMSYNCING = false;
            GMMSG = gmT('مشكلة في الاتصال — هنحاول تاني.', 'Connection problem — will retry.');
            gmDraw();
        });
    });
}

function gmLeave() {
    gmSetFlag(null);
    GMMSG = gmT('اتشال الجيم من جهازك. بياناتك اللي اتزامنت قبل كده بتفضل عند مساعد التمرين.', 'Gym removed from this device. Data already synced stays with the training assistant.');
    gmDraw();
}

function gmDraw() {
    var box = $('gmbox');
    if (!box) return;
    var f = gmFlag();
    var sess = pwSess();
    var html = '';
    html += '<div class="card"><h2>' + gmT('جيمي 🏟️', 'My gym 🏟️') + '</h2>' +
        '<p class="sub">' + gmT('ادخل بكود الجيم ومساعد التمرين يتابع تمارينك ووزنك ومقاساتك. صورك بتفضل على جهازك بس.', 'Join with a gym code and your training assistant follows your workouts, weight and measurements. Your photos stay on your device.') + '</p></div>';

    if (!sess) {
        html += '<div class="card"><p class="sub">' + gmT('محتاج حساب الأول — سجّل من تبويب أسبوعي (في المزيد) وبعدين ارجع هنا.', 'You need an account first — sign in from the Weekly tab (in More), then come back here.') + '</p></div>';
    } else if (!f) {
        html += '<div class="card"><h2>' + gmT('ادخل جيمك', 'Join your gym') + '</h2>' +
            '<label>' + gmT('كود الجيم', 'Gym code') + '</label>' +
            '<input id="gmcode" placeholder="ABC-1234" maxlength="8" style="text-transform:uppercase;direction:ltr;text-align:center;font-weight:700;letter-spacing:2px">' +
            '<button class="btn" onclick="gmJoin()">' + gmT('ادخل ✅', 'Join ✅') + '</button></div>';
    } else {
        html += '<div class="card"><h2>' + gmT('انت في: ', 'Member of: ') + pgEsc(f.name) + '</h2>' +
            '<p class="sub">' + gmT('من يوم ', 'Since ') + (f.joined || '') + (f.last ? ' · ' + gmT('آخر مزامنة: ', 'Last sync: ') + f.last.slice(0, 16).replace('T', ' ') : '') + '</p>' +
            '<button class="btn" onclick="gmSync()">' + gmT('زامن دلوقتي 🔄', 'Sync now 🔄') + '</button>' +
            '<p class="sub" style="margin-top:8px">' + gmT('المزامنة بتبعت سجل تمارينك ووزنك ومقاساتك بس — من غير صور.', 'Sync sends your workout log, weight and measurements only — never photos.') + '</p>' +
            '<button class="btn out" onclick="gmLeave()">' + gmT('سيب الجيم', 'Leave gym') + '</button></div>';
    }
    html += '<div class="note" style="text-align:center">' + GMMSG + '</div>';
    box.innerHTML = html;
}

/* integration: tab(), wipe(), boot */
(function() {
    var _tab = tab;
    tab = function(n) {
        _tab(n);
        var v11 = $('v11');
        if (v11) v11.className = n === 11 ? '' : 'hide';
        var bm = $('bm');
        if (n === 11 && bm) bm.className = 'on';
        if (n === 11) {
            gmDraw();
            if (gmFlag()) gmSync(true);
        }
    };
    var _wipe = wipe;
    wipe = function() {
        _wipe.apply(this, arguments);
        gmSetFlag(null);
        gmDraw();
    };
    /* auto-sync after logging a workout or weight */
    if (typeof wlLog === 'function') {
        var _wlLog = wlLog;
        wlLog = function() {
            _wlLog.apply(this, arguments);
            if (gmFlag()) setTimeout(function() { gmSync(true); }, 1500);
        };
    }
    if (typeof pgAddWeight === 'function') {
        var _pgAddWeight = pgAddWeight;
        pgAddWeight = function() {
            _pgAddWeight.apply(this, arguments);
            if (gmFlag()) setTimeout(function() { gmSync(true); }, 1500);
        };
    }
    window.addEventListener('load', function() { gmDraw(); });
})();
