/* جيماوي — سجل التمرين (Workout Log) v30
   Storage: localStorage 'gymawi_log' = { 'YYYY-MM-DD': [ {n:'اسم التمرين', sets:[[kg,reps],...] } ] }
*/
var WLKEY = 'gymawi_log';

function wlT(ar, en) { return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar; }

function wlLoad() {
    try {
        var d = JSON.parse(localStorage.getItem(WLKEY) || 'null');
        if (d && typeof d === 'object' && !Array.isArray(d)) return d;
    } catch (e) {}
    return {};
}

function wlSave(d) {
    try { localStorage.setItem(WLKEY, JSON.stringify(d)); } catch (e) {}
}

/* Flat exercise list from the app library (LIB) + animated list (EX) */
function wlExList() {
    var out = [], seen = {};
    function add(n, muscle) {
        n = (n || '').trim();
        if (!n || seen[n]) return;
        seen[n] = 1;
        out.push({ n: n, m: muscle || '' });
    }
    try {
        if (typeof LIB !== 'undefined') LIB.forEach(function(muscle) {
            muscle[1].forEach(function(eq) {
                eq[1].forEach(function(ex) { add(ex[0], muscle[0]); });
            });
        });
    } catch (e) {}
    try {
        if (typeof EX !== 'undefined') EX.forEach(function(ex) { add(ex[0], ''); });
    } catch (e) {}
    return out;
}

/* ---- stats helpers ---- */
function wlDayVol(arr) {
    var v = 0;
    (arr || []).forEach(function(ex) {
        ex.sets.forEach(function(s) { v += (+s[0] || 0) * (+s[1] || 0); });
    });
    return Math.round(v);
}

function wlDays() {
    var d = wlLoad();
    return Object.keys(d).filter(function(k) { return d[k] && d[k].length; }).sort();
}

function wlStreak() {
    var days = wlDays(), set = {};
    days.forEach(function(k) { set[k] = 1; });
    var streak = 0, cur = new Date();
    if (!set[ckDay(cur)]) cur = new Date(cur.getTime() - 864e5); /* allow today to be pending */
    while (set[ckDay(cur)]) { streak++; cur = new Date(cur.getTime() - 864e5); }
    return streak;
}

function wlWeekVol(weeksAgo) {
    var now = new Date(), start = new Date(now.getTime() - (now.getDay() + weeksAgo * 7) * 864e5);
    start = new Date(start.getFullYear(), start.getMonth(), start.getDate());
    var end = new Date(start.getTime() + 7 * 864e5), d = wlLoad(), v = 0;
    Object.keys(d).forEach(function(k) {
        var t = new Date(k + 'T12:00:00');
        if (t >= start && t < end) v += wlDayVol(d[k]);
    });
    return v;
}

function wlWeekSessions() {
    var now = new Date(), start = new Date(now.getTime() - now.getDay() * 864e5);
    start = new Date(start.getFullYear(), start.getMonth(), start.getDate());
    return wlDays().filter(function(k) { return new Date(k + 'T12:00:00') >= start; }).length;
}

/* per-exercise history: [{day, top, vol}] oldest first */
function wlExHist(name) {
    var d = wlLoad(), out = [];
    wlDays().forEach(function(k) {
        d[k].forEach(function(ex) {
            if (ex.n !== name) return;
            var top = 0;
            ex.sets.forEach(function(s) { if (+s[0] > top) top = +s[0]; });
            out.push({ day: k, top: top, vol: wlDayVol([ex]) });
        });
    });
    return out;
}

function wlPR(name, beforeDay) {
    var best = 0, h = wlExHist(name);
    for (var i = 0; i < h.length; i++) {
        if (beforeDay && h[i].day >= beforeDay) continue;
        if (h[i].top > best) best = h[i].top;
    }
    return best;
}

/* last session of this exercise (before today) for prefill */
function wlLastTime(name) {
    var h = wlExHist(name), t = ckDay();
    for (var i = h.length - 1; i >= 0; i--) if (h[i].day < t) {
        var d = wlLoad()[h[i].day];
        for (var j = 0; j < d.length; j++) if (d[j].n === name) return { day: h[i].day, sets: d[j].sets };
    }
    return null;
}

/* ---- entry form state ---- */
var WLFORM = { n: '', sets: [] };
var WLPICK = ''; /* exercise selected for progress chart */
var WLMSG = ''; /* last confirmation message, survives redraws */

function wlEsc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function wlNewSet(kg, reps) { return [kg > 0 ? kg : '', reps > 0 ? reps : '']; }

/* Custom exercise picker: native datalist arrows do nothing on Android Chrome,
   so the field itself opens a tappable list with live search. */
var WLHIDET = null;
function wlRenderDrop(q) {
    var d = $('wldrop');
    if (!d) return;
    q = (q || '').trim().toLowerCase();
    var items = wlExList().filter(function(e) { return !q || e.n.toLowerCase().indexOf(q) > -1; });
    var h = items.slice(0, 60).map(function(e) {
        return '<div class="wlopt" data-n="' + wlEsc(e.n) + '" onmousedown="wlPick(this.getAttribute(\'data-n\'))">' +
            wlEsc(e.n) + (e.m ? '<em>' + wlEsc(e.m) + '</em>' : '') + '</div>';
    }).join('');
    if (!h) h = '<div class="wlopt none">' + wlT('مفيش تمرين بالاسم ده — كمّل كتابة وسجّله زي ما هو', 'No exercise with that name — keep typing and log it as is') + '</div>';
    d.innerHTML = h;
    d.style.display = 'block';
}
function wlOpenList() {
    clearTimeout(WLHIDET);
    var inp = $('wlex');
    wlRenderDrop(inp ? inp.value : '');
}
function wlFilterList(q) { wlRenderDrop(q); }
function wlHideList() {
    clearTimeout(WLHIDET);
    WLHIDET = setTimeout(function() { var d = $('wldrop'); if (d) d.style.display = 'none'; }, 180);
}
function wlPick(name) {
    clearTimeout(WLHIDET);
    var d = $('wldrop');
    if (d) d.style.display = 'none';
    wlChoose(name);
}

function wlChoose(name) {
    WLMSG = '';
    WLFORM.n = name;
    var lt = wlLastTime(name);
    if (lt && lt.sets.length) {
        WLFORM.sets = lt.sets.map(function(s) { return [s[0], s[1]]; });
        WLFORM.sets.push(wlNewSet(lt.sets[lt.sets.length - 1][0], lt.sets[lt.sets.length - 1][1]));
    } else WLFORM.sets = [wlNewSet(0, 0), wlNewSet(0, 0), wlNewSet(0, 0)];
    wlDraw();
    var w = $('wlw0');
    if (w) w.focus();
}

function wlSetVal(i, k, v) {
    v = v.replace(/[^0-9.]/g, '');
    WLFORM.sets[i][k] = v;
}

function wlAddSet() {
    var last = WLFORM.sets[WLFORM.sets.length - 1];
    WLFORM.sets.push(last ? [last[0], last[1]] : wlNewSet(0, 0));
    wlDraw();
}

function wlDelSet(i) {
    WLFORM.sets.splice(i, 1);
    if (!WLFORM.sets.length) WLFORM.sets.push(wlNewSet(0, 0));
    wlDraw();
}

function wlLog() {
    var name = (WLFORM.n || '').trim();
    if (!name) {
        var inp = $('wlex');
        if (inp) inp.focus();
        return;
    }
    var sets = WLFORM.sets.map(function(s) { return [+s[0] || 0, +s[1] || 0]; })
        .filter(function(s) { return s[0] > 0 && s[1] > 0; });
    if (!sets.length) { $('wlmsg').textContent = wlT('اكتب الوزن والعدات لمجموعة واحدة على الأقل.', 'Enter weight and reps for at least one set.'); return; }
    var prevBest = wlPR(name);
    var d = wlLoad(), day = ckDay();
    if (!d[day]) d[day] = [];
    var ex = null;
    d[day].forEach(function(e) { if (e.n === name) ex = e; });
    if (ex) ex.sets = ex.sets.concat(sets);
    else d[day].push({ n: name, sets: sets });
    wlSave(d);
    var top = 0;
    sets.forEach(function(s) { if (s[0] > top) top = s[0]; });
    var msg = wlT('اتسجّل ✅', 'Logged ✅');
    if (top > 0 && prevBest > 0 && top > prevBest) msg = wlT('رقم قياسي جديد! 🏆 ', 'New personal record! 🏆 ') + top + wlT(' كجم (كان ', ' kg (was ') + prevBest + wlT(' كجم)', ' kg)');
    else if (top > 0 && !prevBest) msg = wlT('أول تسجيل للتمرين ده 💪', 'First log for this exercise 💪');
    WLFORM = { n: '', sets: [] };
    WLMSG = msg;
    wlDraw();
}

function wlDelEx(day, i) {
    var d = wlLoad();
    if (!d[day]) return;
    d[day].splice(i, 1);
    if (!d[day].length) delete d[day];
    wlSave(d);
    wlDraw();
}

function wlPickProg(name) { WLPICK = name; wlDraw(); }

/* ---- rendering ---- */
function wlChartBars() {
    var vals = [], labels = [], max = 1;
    for (var w = 7; w >= 0; w--) {
        var v = wlWeekVol(w);
        vals.push(v);
        if (v > max) max = v;
    }
    var now = new Date();
    for (var w2 = 7; w2 >= 0; w2--) {
        var st = new Date(now.getTime() - (now.getDay() + w2 * 7) * 864e5);
        labels.push(w2 === 0 ? wlT('ده', 'now') : (st.getDate() + '/' + (st.getMonth() + 1)));
    }
    var W = 320, H = 110, bw = 26, gap = (W - 20 - 8 * bw) / 7, out = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;display:block">';
    vals.forEach(function(v, i) {
        var h = Math.max(2, Math.round(v / max * (H - 34)));
        var x = 10 + i * (bw + gap), y = H - 22 - h;
        out += '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + h + '" rx="5" fill="' + (i === 7 ? 'var(--acc)' : 'var(--soft)') + '" stroke="var(--line)"/>';
        if (v > 0) out += '<text x="' + (x + bw / 2) + '" y="' + (y - 4) + '" text-anchor="middle" class="tx" style="font-size:9px">' + (v >= 1000 ? (v / 1000).toFixed(1) + 'k' : v) + '</text>';
        out += '<text x="' + (x + bw / 2) + '" y="' + (H - 8) + '" text-anchor="middle" class="tx">' + labels[i] + '</text>';
    });
    return out + '</svg>';
}

function wlChartLine(hist) {
    var pts = hist.slice(-12);
    if (pts.length < 2) return '<div class="note">' + wlT('سجّل التمرين ده يومين على الأقل عشان يظهر خط التقدم.', 'Log this exercise on at least two days to see the progress line.') + '</div>';
    var W = 320, H = 110, max = 1, min = 1e9;
    pts.forEach(function(p) { if (p.top > max) max = p.top; if (p.top < min) min = p.top; });
    if (min === max) { min = max - 1; }
    var path = '', dots = '';
    pts.forEach(function(p, i) {
        var x = 16 + i * ((W - 32) / (pts.length - 1));
        var y = H - 24 - (p.top - min) / (max - min) * (H - 44);
        path += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
        dots += '<circle class="wp" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3"><title>' + p.day + ': ' + p.top + ' kg</title></circle>';
    });
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;display:block"><path class="wl" d="' + path + '"/>' + dots +
        '<text x="16" y="14" class="tx">' + max + wlT(' كجم', ' kg') + '</text><text x="' + (W - 16) + '" y="' + (H - 6) + '" text-anchor="end" class="tx">' + pts[pts.length - 1].top + wlT(' كجم', ' kg') + '</text></svg>';
}

function wlDraw() {
    var box = $('wlbox');
    if (!box) return;
    var d = wlLoad(), day = ckDay(), todayArr = d[day] || [];
    var html = '';

    /* header + stats */
    html += '<div class="card"><h2>' + wlT('سجل تماريني 🏋️', 'My workout log 🏋️') + '</h2>' +
        '<p class="sub">' + wlT('سجّل أوزانك وعداتك كل يوم وشوف تقدمك.', 'Log your weights and reps every day and watch your progress.') + '</p>' +
        '<div class="stats" style="grid-template-columns:repeat(3,1fr)">' +
        '<div class="p"><b>' + wlStreak() + '</b><span>' + wlT('أيام متتالية', 'day streak') + '</span></div>' +
        '<div><b>' + wlWeekSessions() + '</b><span>' + wlT('تمرينة الأسبوع ده', 'sessions this week') + '</span></div>' +
        '<div><b>' + wlWeekVol(0).toLocaleString('en') + '</b><span>' + wlT('كجم مرفوعة الأسبوع ده', 'kg lifted this week') + '</span></div>' +
        '</div></div>';

    /* entry form */
    html += '<div class="card"><h2>' + wlT('سجّل تمرين', 'Log an exercise') + '</h2>';
    html += '<label>' + wlT('التمرين', 'Exercise') + '</label>' +
        '<div class="wlcombo"><input id="wlex" autocomplete="off" placeholder="' + wlT('دوس واختار التمرين أو اكتب اسمه…', 'Tap to pick an exercise or type its name…') + '" value="' + wlEsc(WLFORM.n) + '" onfocus="wlOpenList()" oninput="wlFilterList(this.value)" onblur="wlHideList()" onchange="wlChoose(this.value.trim())">' +
        '<div id="wldrop" class="wldrop" style="display:none"></div></div>';
    if (WLFORM.n) {
        var lt = wlLastTime(WLFORM.n);
        if (lt) html += '<div class="note" style="margin-top:6px">' + wlT('آخر مرة (', 'Last time (') + lt.day + '): ' +
            lt.sets.map(function(s) { return s[0] + '×' + s[1]; }).join(' · ') + wlT(' كجم', ' kg') + '</div>';
        html += '<div style="margin-top:10px">';
        html += '<div class="row" style="font-size:13px;color:var(--mute);margin-bottom:2px"><span>' + wlT('المجموعة', 'Set') + '</span><span>' + wlT('الوزن (كجم)', 'Weight (kg)') + '</span><span>' + wlT('العدات', 'Reps') + '</span><span style="flex:0 0 30px"></span></div>';
        WLFORM.sets.forEach(function(s, i) {
            html += '<div class="row" style="margin-bottom:6px;align-items:center">' +
                '<span style="flex:0 0 30px;color:var(--mute)">' + (i + 1) + '</span>' +
                '<input id="wlw' + i + '" inputmode="decimal" placeholder="0" value="' + s[0] + '" oninput="wlSetVal(' + i + ',0,this.value)">' +
                '<input inputmode="numeric" placeholder="0" value="' + s[1] + '" oninput="wlSetVal(' + i + ',1,this.value)">' +
                '<button class="x" style="flex:0 0 30px" onclick="wlDelSet(' + i + ')">×</button></div>';
        });
        html += '<button class="btn sm" onclick="wlAddSet()">+ ' + wlT('مجموعة', 'set') + '</button>';
        html += '<button class="btn" onclick="wlLog()">' + wlT('سجّل التمرين ✅', 'Log it ✅') + '</button>';
        html += '</div>';
    }
    html += '<div class="note" id="wlmsg" style="margin-top:8px">' + WLMSG + '</div></div>';

    /* today's session */
    if (todayArr.length) {
        html += '<div class="card"><div class="dh"><h2>' + wlT('تمرين النهارده', "Today's session") + '</h2><span class="note">' + wlDayVol(todayArr).toLocaleString('en') + wlT(' كجم', ' kg') + '</span></div>';
        todayArr.forEach(function(ex, i) {
            html += '<div class="it"><div><b>' + wlEsc(ex.n) + '</b><br><em>' +
                ex.sets.map(function(s) { return s[0] + '×' + s[1]; }).join(' · ') + '</em></div>' +
                '<div class="r">' + wlDayVol([ex]).toLocaleString('en') + wlT(' كجم', ' kg') + ' <button class="x" onclick="wlDelEx(\'' + day + '\',' + i + ')">×</button></div></div>';
        });
        html += '</div>';
    }

    /* weekly volume chart */
    if (wlDays().length) {
        html += '<div class="card"><h2>' + wlT('حجم التمرين آخر ٨ أسابيع', 'Training volume, last 8 weeks') + '</h2>' + wlChartBars() + '</div>';
    }

    /* per-exercise progress */
    var names = {}, progNames = [];
    wlDays().forEach(function(k) { wlLoad()[k].forEach(function(ex) { if (!names[ex.n]) { names[ex.n] = 1; progNames.push(ex.n); } }); });
    if (progNames.length) {
        html += '<div class="card"><h2>' + wlT('تقدمك في تمرين', 'Progress per exercise') + '</h2>' +
            '<label>' + wlT('اختار التمرين', 'Pick an exercise') + '</label>' +
            '<select onchange="wlPickProg(this.value)"><option value="">' + wlT('— اختار —', '— choose —') + '</option>' +
            progNames.map(function(n) { return '<option value="' + wlEsc(n) + '"' + (n === WLPICK ? ' selected' : '') + '>' + wlEsc(n) + '</option>'; }).join('') + '</select>';
        if (WLPICK && names[WLPICK]) {
            var h = wlExHist(WLPICK), best = 0;
            h.forEach(function(p) { if (p.top > best) best = p.top; });
            html += '<div class="note" style="margin:8px 0">' + wlT('أعلى وزن: ', 'Best: ') + best + wlT(' كجم · ', ' kg · ') + h.length + wlT(' جلسة', ' sessions') + '</div>' + wlChartLine(h);
        }
        html += '</div>';
    }

    /* history */
    var days = wlDays().slice(-14).reverse();
    if (days.length) {
        html += '<div class="card"><h2>' + wlT('السجل', 'History') + '</h2>';
        var wd = wlT(['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'], ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']);
        days.forEach(function(k) {
            var wdName = wd[new Date(k + 'T12:00:00').getDay()];
            html += '<details class="sub-d"' + (k === day ? ' open' : '') + '><summary>' + wdName + ' ' + k + ' · <span style="color:var(--mute);font-weight:400">' + wlDayVol(d[k]).toLocaleString('en') + wlT(' كجم', ' kg') + '</span></summary>';
            d[k].forEach(function(ex, i) {
                var bestBefore = wlPR(ex.n, k);
                var top = 0;
                ex.sets.forEach(function(s) { if (+s[0] > top) top = +s[0]; });
                var pr = top > 0 && top > bestBefore;
                html += '<div class="it"><div><b>' + wlEsc(ex.n) + '</b>' + (pr ? ' <span class="tag" style="background:var(--acc);color:var(--accfg)">🏆 PR</span>' : '') +
                    '<br><em>' + ex.sets.map(function(s) { return s[0] + '×' + s[1]; }).join(' · ') + '</em></div>' +
                    '<div class="r"><button class="x" onclick="wlDelEx(\'' + k + '\',' + i + ')">×</button></div></div>';
            });
            html += '</details>';
        });
        html += '</div>';
    }

    if (!wlDays().length && !WLFORM.n) {
        html += '<div class="note" style="text-align:center">' + wlT('ابدأ بتسجيل أول تمرين فوق — بياناتك بتتحفظ على جهازك بس.', 'Start by logging your first exercise above — your data stays on your device only.') + '</div>';
    }

    box.innerHTML = html;
}

/* ---- integration: tab(), wipe(), boot ---- */
(function() {
    var _tab = tab;
    tab = function(n) {
        _tab(n);
        var v9 = $('v9');
        if (v9) v9.className = n === 9 ? '' : 'hide';
        var b9 = $('b9'), bm = $('bm');
        if (b9) b9.className = n === 9 ? 'on' : '';
        if (n === 9 && bm) bm.className = '';
        if (n === 9) wlDraw();
    };
    var _wipe = wipe;
    wipe = function() {
        _wipe.apply(this, arguments);
        try { localStorage.removeItem(WLKEY); } catch (e) {}
        WLFORM = { n: '', sets: [] };
        WLPICK = '';
        wlDraw();
    };
    window.addEventListener('load', function() { wlDraw(); });
})();
