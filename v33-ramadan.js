/* جيماوي — وضع رمضان (Ramadan mode) v33
   Storage: localStorage 'gymawi_ramadan' =
     {on, iftar:'HH:MM', suhoor:'HH:MM', fasts:{'YYYY-MM-DD':1}, checks:{'YYYY-MM-DD':{k:1}}}
*/
var RMKEY = 'gymawi_ramadan';
var RMMSG = '';
var RMTIMER = null;

function rmT(ar, en) { return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar; }

function rmLoad() {
    try {
        var d = JSON.parse(localStorage.getItem(RMKEY) || 'null');
        if (d && typeof d === 'object') {
            if (!d.fasts) d.fasts = {};
            if (!d.checks) d.checks = {};
            return d;
        }
    } catch (e) {}
    return { on: false, iftar: '17:30', suhoor: '05:00', fasts: {}, checks: {} };
}

function rmSave(d) { try { localStorage.setItem(RMKEY, JSON.stringify(d)); } catch (e) {} }

function rmEsc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/* Hijri info via Intl islamic calendar */
function rmHijri() {
    try {
        var p = new Intl.DateTimeFormat('en-u-ca-islamic', { day: 'numeric', month: 'numeric', year: 'numeric' }).formatToParts(new Date());
        var o = {};
        p.forEach(function(x) { o[x.type] = x.value; });
        return { day: +o.day, month: +o.month, year: o.year };
    } catch (e) { return null; }
}

function rmHmToMin(s) {
    var m = /^(\d{1,2}):(\d{2})/.exec(s || '');
    return m ? (+m[1]) * 60 + (+m[2]) : null;
}

function rmFmtMin(m) {
    m = ((m % 1440) + 1440) % 1440;
    var h = Math.floor(m / 60), mm = m % 60, ap = h >= 12 ? rmT('م', 'PM') : rmT('ص', 'AM'), h12 = h % 12 || 12;
    return h12 + ':' + ('0' + mm).slice(-2) + ' ' + ap;
}

/* fasting window today: suhoor-end -> iftar */
function rmWindow() {
    var d = rmLoad();
    var s = rmHmToMin(d.suhoor), i = rmHmToMin(d.iftar);
    if (s == null) s = 300;
    if (i == null) i = 1050;
    var now = new Date(), cur = now.getHours() * 60 + now.getMinutes();
    return { s: s, i: i, cur: cur, fasting: cur >= s && cur < i };
}

function rmCountdown() {
    var w = rmWindow(), target, label;
    if (w.fasting) { target = w.i; label = rmT('على الإفطار', 'until iftar'); }
    else if (w.cur < w.s) { target = w.s; label = rmT('على آخر السحور', 'until suhoor ends'); }
    else { target = w.s + 1440; label = rmT('على آخر السحور', 'until suhoor ends'); }
    var diff = target - w.cur;
    if (diff <= 0) diff += 1440;
    var h = Math.floor(diff / 60), m = diff % 60;
    return { h: h, m: m, label: label, fasting: w.fasting };
}

function rmToggle() {
    var d = rmLoad();
    d.on = !d.on;
    rmSave(d);
    rmDraw();
}

function rmSetTime(k, v) {
    var d = rmLoad();
    d[k] = v;
    rmSave(d);
    rmDraw();
}

function rmFastToday() {
    var d = rmLoad(), day = ckDay();
    if (d.fasts[day]) delete d.fasts[day];
    else d.fasts[day] = 1;
    rmSave(d);
    rmDraw();
}

function rmFastStats() {
    var d = rmLoad(), days = Object.keys(d.fasts).sort(), set = {};
    days.forEach(function(k) { set[k] = 1; });
    var streak = 0, cur = new Date();
    if (!set[ckDay(cur)]) cur = new Date(cur.getTime() - 864e5);
    while (set[ckDay(cur)]) { streak++; cur = new Date(cur.getTime() - 864e5); }
    return { total: days.length, streak: streak };
}

var RMCHECKS = [
    ['suhoor', 'سحور صحي (كارب معقّد + بروتين)', 'Proper suhoor (complex carbs + protein)'],
    ['iftar2', 'إفطار على مرحلتين (تمر وشوربة الأول)', 'Two-stage iftar (dates and soup first)'],
    ['protein', 'بروتين كفاية في الليل', 'Enough protein at night'],
    ['water', '٨+ كوباية مية بين الإفطار والسحور', '8+ water cups between iftar and suhoor']
];

function rmCheck(k) {
    var d = rmLoad(), day = ckDay();
    if (!d.checks[day]) d.checks[day] = {};
    if (d.checks[day][k]) delete d.checks[day][k];
    else d.checks[day][k] = 1;
    rmSave(d);
    rmDraw();
}

function rmArc() {
    var w = rmWindow();
    var span = ((w.i - w.s) + 1440) % 1440 || 1;
    var done = w.fasting ? (w.cur - w.s) / span : (w.cur >= w.i ? 1 : 0);
    done = Math.max(0, Math.min(1, done));
    var W = 320, H = 90, x0 = 16, x1 = W - 16, y = 44;
    var fillW = (x1 - x0) * done;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;display:block">' +
        '<rect x="' + x0 + '" y="' + (y - 7) + '" width="' + (x1 - x0) + '" height="14" rx="7" fill="var(--soft)" stroke="var(--line)"/>' +
        (fillW > 2 ? '<rect x="' + x0 + '" y="' + (y - 7) + '" width="' + fillW + '" height="14" rx="7" fill="var(--acc)"/>' : '') +
        '<text x="' + x0 + '" y="' + (y + 32) + '" class="tx" style="direction:ltr">' + rmFmtMin(w.s) + ' ' + rmT('السحور', 'Suhoor') + '</text>' +
        '<text x="' + x1 + '" y="' + (y + 32) + '" text-anchor="end" class="tx" style="direction:ltr">' + rmT('الإفطار', 'Iftar') + ' ' + rmFmtMin(w.i) + '</text>' +
        '<text x="' + ((x0 + x1) / 2) + '" y="' + (y - 18) + '" text-anchor="middle" class="tx" style="font-size:13px;fill:var(--ink);font-weight:700">' + Math.round(done * 100) + '%</text></svg>';
}

function rmDraw() {
    var box = $('rmbox');
    if (!box) return;
    var d = rmLoad(), day = ckDay();
    var hj = rmHijri(), isRam = hj && hj.month === 9;
    var html = '';

    html += '<div class="card"><h2>' + rmT('وضع رمضان 🌙', 'Ramadan mode 🌙') + '</h2>' +
        (isRam ?
            '<p class="sub">' + rmT('رمضان كريم — النهارده ', 'Ramadan kareem — today is day ') + '<b>' + hj.day + '</b>' + rmT(' رمضان ', ' of Ramadan ') + hj.year + rmT('هـ.', ' AH.') + '</p>' :
            '<p class="sub">' + rmT('جهّز نفسك لرمضان أو فعّل الوضع في أي وقت صيام.', 'Get ready for Ramadan or turn the mode on for any fasting time.') + '</p>') +
        '<button class="btn" onclick="rmToggle()">' + (d.on ? rmT('الوضع شغال ✅ — دوس للإيقاف', 'Mode is ON ✅ — tap to stop') : rmT('فعّل وضع رمضان', 'Turn Ramadan mode on')) + '</button></div>';

    if (d.on) {
        var cd = rmCountdown();
        /* countdown card */
        html += '<div class="card" style="text-align:center">' +
            '<div class="note">' + cd.label + '</div>' +
            '<div style="font-size:44px;font-weight:800;color:var(--acc);direction:ltr">' + cd.h + ':' + ('0' + cd.m).slice(-2) + '</div>' +
            '<div class="note">' + (cd.fasting ? rmT('صايمن دلوقتي 💪', 'Fasting now 💪') : rmT('وقت الأكل — ركّز على البروتين والمية', 'Eating window — focus on protein and water')) + '</div>' +
            rmArc() + '</div>';

        /* times */
        html += '<div class="card"><h2>' + rmT('مواعيدك', 'Your times') + '</h2>' +
            '<label>' + rmT('آخر السحور (الفجر)', 'Suhoor end (Fajr)') + '</label>' +
            '<input type="time" value="' + rmEsc(d.suhoor) + '" onchange="rmSetTime(\'suhoor\',this.value)" style="direction:ltr">' +
            '<label>' + rmT('الإفطار (المغرب)', 'Iftar (Maghrib)') + '</label>' +
            '<input type="time" value="' + rmEsc(d.iftar) + '" onchange="rmSetTime(\'iftar\',this.value)" style="direction:ltr"></div>';

        /* fast tracker */
        var st = rmFastStats();
        html += '<div class="card"><h2>' + rmT('صيامك', 'Your fasts') + '</h2>' +
            '<div class="stats" style="grid-template-columns:repeat(2,1fr)">' +
            '<div class="p"><b>' + st.total + '</b><span>' + rmT('يوم صيام', 'days fasted') + '</span></div>' +
            '<div><b>' + st.streak + '</b><span>' + rmT('أيام متتالية', 'day streak') + '</span></div></div>' +
            '<button class="btn" onclick="rmFastToday()">' + (d.fasts[day] ? rmT('النهارده صايم ✅ — دوس للتراجع', 'Fasted today ✅ — tap to undo') : rmT('سجّل صيام النهارده', 'Mark today fasted')) + '</button></div>';

        /* checklist */
        var today = d.checks[day] || {};
        html += '<div class="card"><h2>' + rmT('قائمة اليوم', "Today's checklist") + '</h2>';
        RMCHECKS.forEach(function(c) {
            html += '<div class="it" style="cursor:pointer" onclick="rmCheck(\'' + c[0] + '\')"><div>' + rmT(c[1], c[2]) + '</div>' +
                '<div class="r">' + (today[c[0]] ? '<span class="tag" style="background:var(--acc);color:var(--accfg)">✅</span>' : '<span class="tag">◻️</span>') + '</div></div>';
        });
        html += '</div>';

        /* training tips */
        html += '<div class="card"><h2>' + rmT('التمرين في الصيام', 'Training while fasting') + '</h2>' +
            '<div class="it"><div>' + rmT('أفضل وقت: قبل الإفطار بساعة أو بعد التراويح', 'Best time: an hour before iftar or after taraweeh') + '</div></div>' +
            '<div class="it" style="border-color:#5a3a1a"><div><b>' + rmT('لو عندك سكري، ضغط، حمل، أو بتاخد أدوية يومية', 'If you have diabetes, blood pressure, are pregnant, or take daily medication') + '</b><br>' + rmT('متتمرنش قبل الإفطار، وتمرّن بعد الإفطار بساعتين على الأقل، واتأكد من دكتورك الأول إن الصيام والتمرين مناسبين لحالتك.', 'Do not train before iftar; train at least two hours after it, and check with your doctor first that fasting and training suit your condition.') + '</div></div>' +
            '<div class="it"><div>' + rmT('قلّل الحجم ٢٠-٣٠٪ وثبّت الأوزان', 'Cut volume 20-30%, keep the weights') + '</div></div>' +
            '<div class="it"><div>' + rmT('الكارديو الخفيف يبقى بعد الإفطار', 'Keep light cardio after iftar') + '</div></div>' +
            '<div class="it"><div>' + rmT('سجّل تمارينك عادي في تبويبة سجلي', 'Log your workouts as usual in the Log tab') + '</div></div></div>';
    }

    html += '<div class="note" style="text-align:center">' + RMMSG + '</div>';
    RMMSG = '';
    box.innerHTML = html;

    if (RMTIMER) clearInterval(RMTIMER);
    RMTIMER = null;
    if (d.on) RMTIMER = setInterval(function() {
        var b = $('rmbox');
        if (!b || $('v11') && $('v11').className === 'hide' && $('v12').className === 'hide') { clearInterval(RMTIMER); RMTIMER = null; return; }
        rmDraw();
    }, 60000);
}

/* integration: tab(), wipe(), boot */
(function() {
    var _tab = tab;
    tab = function(n) {
        _tab(n);
        var v12 = $('v12');
        if (v12) v12.className = n === 12 ? '' : 'hide';
        var bm = $('bm');
        if (n === 12 && bm) bm.className = 'on';
        if (n === 12) rmDraw();
    };
    var _wipe = wipe;
    wipe = function() {
        _wipe.apply(this, arguments);
        try { localStorage.removeItem(RMKEY); } catch (e) {}
        if (RMTIMER) { clearInterval(RMTIMER); RMTIMER = null; }
        rmDraw();
    };
    window.addEventListener('load', function() { rmDraw(); });
})();
