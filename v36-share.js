/* جيماوي — كروت المشاركة (branded share cards) v36
   Renders 1080x1920 story cards on canvas (logo, stats, URL), shares via
   Web Share API with a PNG-download fallback. Entry points: workout log,
   PR detection, challenge streak, weight milestone. PRO-only buttons.
*/
var SCPR = null; /* {n, kg, reps} PR detected after last log */

function scT(ar, en) { return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar; }

function scFont(px, w) { return (w || 800) + ' ' + px + 'px Tajawal, Tahoma, Arial, sans-serif'; }

function scDumbbell(x, cx, cy, s, col) {
    x.fillStyle = col;
    /* bar */
    x.fillRect(cx - 95 * s, cy - 9 * s, 190 * s, 18 * s);
    /* plates each side */
    [-1, 1].forEach(function(d) {
        x.beginPath(); x.arc(cx + d * 100 * s, cy, 26 * s, 0, 7); x.fill();
        x.beginPath(); x.arc(cx + d * 132 * s, cy, 18 * s, 0, 7); x.fill();
    });
}

/* generic branded card; o={title, big, bigLabel, name, stats:[[v,l],[v,l],[v,l]], foot} */
function scRender(o) {
    var cv = document.createElement('canvas');
    cv.width = 1080; cv.height = 1920;
    var x = cv.getContext('2d');
    /* bg */
    var g = x.createLinearGradient(0, 0, 0, 1920);
    g.addColorStop(0, '#0d1411'); g.addColorStop(1, '#1a2620');
    x.fillStyle = g; x.fillRect(0, 0, 1080, 1920);
    /* deco circles */
    x.strokeStyle = 'rgba(217,164,65,.28)'; x.lineWidth = 3;
    [210, 330, 460].forEach(function(r) { x.beginPath(); x.arc(880, 240, r, 0, 7); x.stroke(); });
    x.strokeStyle = 'rgba(217,164,65,.12)';
    x.beginPath(); x.arc(120, 1700, 300, 0, 7); x.stroke();
    /* brand */
    scDumbbell(x, 540, 220, 1.1, '#d9a441');
    x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.direction = 'inherit';
    x.fillStyle = '#d9a441'; x.font = scFont(96);
    x.fillText('Pump', 540, 400);
    x.fillStyle = '#97a39c'; x.font = scFont(30, 500);
    x.fillText('T R A I N · E A T · P L A N', 540, 450);
    /* title */
    x.fillStyle = '#ecebe4'; x.font = scFont(62);
    x.fillText(o.title, 540, 640);
    /* name line (exercise etc.) */
    if (o.name) {
        x.fillStyle = '#d9a441'; x.font = scFont(54);
        x.fillText(o.name, 540, 740);
    }
    /* big number */
    var bigY = o.name ? 980 : 940;
    x.fillStyle = '#d9a441'; x.font = scFont(230, 800);
    x.fillText(String(o.big), 540, bigY);
    x.fillStyle = '#97a39c'; x.font = scFont(44, 500);
    x.fillText(o.bigLabel, 540, bigY + 70);
    /* stats row */
    if (o.stats && o.stats.length) {
        var sy = bigY + 260, cw = 1080 / o.stats.length;
        o.stats.forEach(function(st, i) {
            var cx = cw * i + cw / 2;
            x.fillStyle = '#ecebe4'; x.font = scFont(58);
            x.fillText(String(st[0]), cx, sy);
            x.fillStyle = '#97a39c'; x.font = scFont(30, 500);
            x.fillText(st[1], cx, sy + 52);
        });
    }
    /* footer */
    x.strokeStyle = 'rgba(217,164,65,.35)'; x.lineWidth = 2;
    x.beginPath(); x.moveTo(340, 1700); x.lineTo(740, 1700); x.stroke();
    x.fillStyle = '#97a39c'; x.font = scFont(34, 500);
    x.fillText(scT('حمّل تطبيق Pump وابدأ رحلتك', 'Get the Pump app and start your journey'), 540, 1770);
    x.fillStyle = '#d9a441'; x.font = scFont(36);
    x.fillText('mahallahome.github.io/pump', 540, 1830);
    return cv;
}

function scData(kind, extra) {
    extra = extra || {};
    if (kind === 'workout') {
        var d = wlLoad(), day = ckDay(), arr = d[day] || [];
        return {
            title: scT('تمرين النهارده', "Today's workout"),
            big: wlDayVol(arr).toLocaleString('en'),
            bigLabel: scT('كجم مرفوعة', 'kg lifted'),
            stats: [
                [arr.length, scT('تمرين', 'exercises')],
                [arr.reduce(function(n, ex) { return n + ex.sets.length; }, 0), scT('مجموعة', 'sets')],
                [wlStreak(), scT('أيام متتالية', 'day streak')]
            ]
        };
    }
    if (kind === 'week') {
        var prc = (typeof wrPRcount === 'function') ? wrPRcount() : 0;
        return {
            title: scT('\u062a\u0642\u0631\u064a\u0631 \u0627\u0644\u0623\u0633\u0628\u0648\u0639', 'Weekly report'),
            big: wlWeekVol(0).toLocaleString('en'),
            bigLabel: scT('\u0643\u062c\u0645 \u0645\u0631\u0641\u0648\u0639\u0629', 'kg lifted'),
            stats: [
                [wlWeekSessions(), scT('\u062d\u0635\u0629 \u062a\u0645\u0631\u064a\u0646', 'sessions')],
                [wlStreak(), scT('\u0623\u064a\u0627\u0645 \u0645\u062a\u062a\u0627\u0644\u064a\u0629', 'day streak')],
                [prc, scT('\u0631\u0642\u0645 \u0642\u064a\u0627\u0633\u064a', 'PRs')]
            ]
        };
    }
    if (kind === 'pr') {
        return {
            title: scT('رقم قياسي جديد', 'New personal record'),
            name: extra.n || '',
            big: extra.kg,
            bigLabel: scT('كجم × ', 'kg × ') + extra.reps + scT(' عدة', ' reps'),
            stats: [[wlPR(extra.n, ckDay()) || '-', scT('الرقم السابق', 'previous best')]]
        };
    }
    if (kind === 'streak') {
        var c = (typeof chCache === 'function' ? chCache() : null) || {};
        var st = (c.me && c.me.streak) || wlStreak();
        return {
            title: scT('لسه مكمل', 'Still going'),
            big: st,
            bigLabel: scT('يوم متتالي في التحدي', 'days in a row'),
            stats: [[(c.me && c.me.total_days) || '-', scT('من ٣٠ يوم', 'of 30 days')]]
        };
    }
    if (kind === 'weight') {
        var w = pgLoad().weight || [];
        var diff = w.length > 1 ? Math.round((w[w.length - 1].kg - w[0].kg) * 10) / 10 : 0;
        var down = diff < 0;
        return {
            title: down ? scT('نزلت من وزني', 'Weight down') : scT('وزني بيتظبط', 'Weight on track'),
            big: Math.abs(diff),
            bigLabel: scT('كجم ', 'kg ') + (down ? scT('نقص', 'lost') : scT('فرق', 'change')),
            stats: [
                [w.length ? w[0].kg : '-', scT('البداية', 'start')],
                [w.length ? w[w.length - 1].kg : '-', scT('دلوقتي', 'now')],
                [w.length, scT('تسجيلة', 'entries')]
            ]
        };
    }
    return null;
}

function scShare(kind, extra) {
    var data = scData(kind, extra);
    if (!data) return;
    var note = function(msg) {
        var el = $('scnote');
        if (el) el.textContent = msg;
    };
    note(scT('بنجهز الكارت…', 'Preparing your card…'));
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function() {
        var cv = scRender(data);
        cv.toBlob(function(blob) {
            if (!blob) { note(''); return; }
            var file = new File([blob], 'pump-' + kind + '.png', { type: 'image/png' });
            if (navigator.canShare && navigator.canShare({ files: [file] })) {
                navigator.share({
                    files: [file],
                    title: 'Pump',
                    text: scT('تمريني النهارده على Pump 💪', 'My workout on Pump 💪')
                }).then(function() { note(''); }).catch(function() { note(''); });
            } else {
                var a = document.createElement('a');
                a.href = URL.createObjectURL(blob);
                a.download = 'pump-' + kind + '.png';
                document.body.appendChild(a); a.click(); a.remove();
                note(scT('الكارت اتنزل ✅ ارفعه ستوري وعلّم على Gymawy', 'Card downloaded ✅ post it and tag Gymawy'));
            }
        }, 'image/png');
    });
}

function scBtn(kind, label, extra) {
    return '<button class="btn out" style="margin-top:10px" onclick=\'scShare(' + JSON.stringify(kind) + ',' + JSON.stringify(extra || null) + ')\'>📤 ' + label + '</button>';
}

/* Detect PRs among today's entries: top weight above all previous days */
function scDetectPR() {
    var d = wlLoad(), day = ckDay(), arr = d[day] || [], best = null;
    arr.forEach(function(ex) {
        var top = 0, reps = 0;
        ex.sets.forEach(function(s) { if (+s[0] > top) { top = +s[0]; reps = +s[1]; } });
        var prev = wlPR(ex.n, day) || 0;
        if (prev > 0 && top > prev) {
            if (!best || top > best.kg) best = { n: ex.n, kg: top, reps: reps };
        }
    });
    SCPR = best;
    return best;
}

/* post-process injectors (buttons appended after each module draws) */
function scInjectLog() {
    var box = $('wlbox');
    if (!box || !PRO) return;
    if ($('scwbtn')) return;
    var d = wlLoad(), arr = d[ckDay()] || [];
    var holder = box.querySelector('.note#wlmsg');
    if (!holder) return;
    var wrap = document.createElement('div');
    wrap.id = 'scwbtn';
    var html = '';
    if (SCPR) html += scBtn('pr', scT('🏆 رقم قياسي في ', '🏆 New PR in ') + SCPR.n + ' — ' + scT('شاركه!', 'share it!'), SCPR);
    if (arr.length) html += scBtn('workout', scT('شارك تمرين النهارده', 'Share today\'s workout'));
    wrap.innerHTML = html;
    holder.parentNode.insertBefore(wrap, holder.nextSibling);
    var n = document.createElement('div');
    n.className = 'note'; n.id = 'scnote'; n.style.textAlign = 'center';
    wrap.appendChild(n);
}

function scInjectChallenge() {
    var box = $('cbox');
    if (!box || !PRO) return;
    if ($('sccbtn')) return;
    var c = (typeof chCache === 'function' ? chCache() : null) || {};
    if (!c.me) return;
    var note = box.querySelector('.note:last-of-type');
    var wrap = document.createElement('div');
    wrap.id = 'sccbtn';
    wrap.innerHTML = scBtn('streak', scT('شارك سلسلتك', 'Share your streak'));
    if (note && note.parentNode === box) box.insertBefore(wrap, note);
    else box.appendChild(wrap);
}

function scInjectProgress() {
    var box = $('pgbox');
    if (!box || !PRO) return;
    if ($('scpbtn')) return;
    var w = pgLoad().weight || [];
    if (w.length < 2) return;
    var note = box.querySelector('.note:last-of-type');
    var wrap = document.createElement('div');
    wrap.id = 'scpbtn';
    wrap.innerHTML = scBtn('weight', scT('شارك إنجاز وزنك', 'Share your weight win'));
    if (note && note.parentNode === box) box.insertBefore(wrap, note);
    else box.appendChild(wrap);
}

(function() {
    var _wlDraw = wlDraw;
    wlDraw = function() {
        _wlDraw.apply(this, arguments);
        scInjectLog();
    };
    var _wlLog = wlLog;
    wlLog = function() {
        _wlLog.apply(this, arguments);
        scDetectPR();
        setTimeout(scInjectLog, 50);
    };
    var _chDraw = chDraw;
    chDraw = function() {
        _chDraw.apply(this, arguments);
        scInjectChallenge();
    };
    var _chCheckin = chCheckin;
    chCheckin = function() {
        _chCheckin.apply(this, arguments);
        setTimeout(scInjectChallenge, 1500);
    };
    var _pgDraw = pgDraw;
    pgDraw = function() {
        _pgDraw.apply(this, arguments);
        scInjectProgress();
    };
    var _wipe = wipe;
    wipe = function() {
        _wipe.apply(this, arguments);
        SCPR = null;
    };
})();
