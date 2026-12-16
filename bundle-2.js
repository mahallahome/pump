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

;
/* جيماوي — كشف الثبات (plateau detection) v38
   Pure client-side: reads workout log (v30) + progress (v31) + goal from the form.
   Card injected at the top of the Progress tab (#pgbox), which is already
   inside the PRO-gated .pro area of v10 — gating comes for free.
   Weight plateau: cut/bulk goal + <14d avg movement vs prior 14d.
   Strength plateau: an exercise's best est. 1RM flat over its last sessions.
*/
function plT(ar, en) { return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar; }

function plDay(offset) {
    var d = new Date(Date.now() - offset * 86400000);
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
}

function plGoal() {
    try { var g = $('goal'); return g ? g.value : 'keep'; } catch (e) { return 'keep'; }
}

/* average of weight entries within [fromDay, toDay) */
function plAvgW(entries, fromDay, toDay) {
    var sum = 0, n = 0;
    entries.forEach(function(p) {
        if (p.d >= fromDay && p.d < toDay && p.kg > 0) { sum += p.kg; n++; }
    });
    return n ? { avg: sum / n, n: n } : null;
}

function plWeightCheck() {
    if (typeof pgLoad !== 'function') return null;
    var goal = plGoal();
    if (goal !== 'cut' && goal !== 'bulk') return null;
    var w = (pgLoad().weight || []);
    if (w.length < 4) return null;
    var last = w[w.length - 1];
    if (!last || last.d < plDay(10)) return { state: 'stale' };
    var recent = plAvgW(w, plDay(14), plDay(-1));
    var prior = plAvgW(w, plDay(28), plDay(14));
    if (!recent || !prior || recent.n < 2 || prior.n < 2) return null;
    var diff = recent.avg - prior.avg; /* kg over 2 weeks */
    if (goal === 'cut' && diff > -0.4) return { state: 'plateau', kind: 'cut', diff: diff };
    if (goal === 'bulk' && diff < 0.3) return { state: 'plateau', kind: 'bulk', diff: diff };
    return { state: 'ok', kind: goal, diff: diff };
}

/* best estimated 1RM per session per exercise */
function plStrengthCheck() {
    if (typeof wlLoad !== 'function') return null;
    var log = wlLoad();
    var byEx = {}; /* name -> [{d, best}] */
    var cutoff = plDay(42);
    Object.keys(log).forEach(function(day) {
        if (day < cutoff) return;
        (log[day] || []).forEach(function(e) {
            var best = 0;
            (e.sets || []).forEach(function(s) {
                var kg = +s[0], reps = +s[1];
                if (kg > 0 && reps > 0) {
                    var orm = kg * (1 + reps / 30);
                    if (orm > best) best = orm;
                }
            });
            if (best > 0) {
                if (!byEx[e.n]) byEx[e.n] = [];
                byEx[e.n].push({ d: day, best: best });
            }
        });
    });
    var worst = null;
    Object.keys(byEx).forEach(function(n) {
        var sess = byEx[n].sort(function(a, b) { return a.d < b.d ? -1 : 1; });
        if (sess.length < 4) return;
        var prevMax = Math.max(sess[sess.length - 4].best, sess[sess.length - 3].best);
        var lastMax = Math.max(sess[sess.length - 2].best, sess[sess.length - 1].best);
        if (lastMax <= prevMax * 1.005) {
            if (!worst || sess.length > worst.sessions) {
                worst = { name: n, sessions: sess.length, since: sess[sess.length - 4].d };
            }
        }
    });
    return worst ? { state: 'plateau', ex: worst } : (Object.keys(byEx).length ? { state: 'ok' } : null);
}

function plAdvice(wc, sc) {
    var out = [];
    if (wc && wc.state === 'plateau') {
        out.push(wc.kind === 'cut'
            ? plT('⚖️ وزنك ثابت من حوالي أسبوعين بالرغم من التنشيف. دي مجرد ملاحظة من سجلاتك، وأي تعديل في سعراتك أو أكلك الأفضل يكون بمراجعة أخصائي تغذية.', '⚖️ Your weight has been flat for about two weeks despite cutting. This is just an observation from your logs - check any diet or calorie changes with a nutrition professional.')
            : plT('⚖️ وزنك مش بيزيد من حوالي أسبوعين بالرغم من التضخيم. دي مجرد ملاحظة من سجلاتك، وأي تعديل في سعراتك أو أكلك الأفضل يكون بمراجعة أخصائي تغذية.', '⚖️ Your weight has not gone up in about two weeks despite bulking. This is just an observation from your logs - check any diet or calorie changes with a nutrition professional.'));
    }
    if (sc && sc.state === 'plateau') {
        out.push(plT('🏋️ «' + sc.ex.name + '» واقف من ' + sc.ex.sessions + ' جلسات. بدّل نطاق العدات، أو اعمل أسبوع دي-لود، أو غيّر زاوية التمرين.', '🏋️ "' + sc.ex.name + '" has been stuck for ' + sc.ex.sessions + ' sessions. Switch rep range, take a deload week, or change the exercise angle.'));
    }
    return out;
}

function plDraw() {
    var pg = $('pgbox');
    if (!pg) return;
    var old = $('plbox');
    if (old) old.remove();
    var box = document.createElement('div');
    box.id = 'plbox';
    box.className = 'card';
    var h = '<h2>' + plT('كشف الثبات 🧭', 'Plateau check 🧭') + '</h2>';
    var wc = plWeightCheck();
    var sc = plStrengthCheck();
    var tips = plAdvice(wc, sc);
    if (tips.length) {
        h += tips.map(function(t) { return '<p class="note">' + t + '</p>'; }).join('');
    } else if ((wc && wc.state === 'ok') || (sc && sc.state === 'ok')) {
        h += '<p class="note">' + plT('ماشي كويس 💪 وزنك وأوزانك في تحسن. كمّل على نفس الخطة.', 'Looking good 💪 your weight and lifts are improving. Keep the same plan.') + '</p>';
    } else if (wc && wc.state === 'stale') {
        h += '<p class="note">' + plT('سجّل وزنك الحالي عشان أقدر أتابع الثبات.', 'Log your current weight so I can track plateaus.') + '</p>';
    } else {
        h += '<p class="note">' + plT('سجّل وزنك وتمريناتك كام أسبوع، وهنا هقولك أول ما حسّيت بثبات.', 'Log your weight and workouts for a few weeks and I will flag any plateau here.') + '</p>';
    }
    box.innerHTML = h;
    pg.insertBefore(box, pg.firstChild);
}

/* redraw after every progress-tab render/add */
if (typeof pgDraw === 'function') {
    var plOrigDraw = pgDraw;
    pgDraw = function() {
        var r = plOrigDraw.apply(this, arguments);
        plDraw();
        return r;
    };
}

;
/* v39-exlib v2 — 13 new free-weight exercises using the site's native detailed figure engine.
   Extends EX/EXK/EXM with existing ZP poses (same engine as تمارين كل عضلة),
   keeps the original exDraw untouched, adds muscle filter chips. */
(function () {
  'use strict';
  if (!window.EX || !window.EXK || !window.EXM || !window.ZP) return;

  // Leg press pose (side view, machine seat). [torso, upperArm, forearm, thigh, shin, support=3 (fixed hip),
  // grip, heelLift, rearThigh, rearShin, bench, gripOff, hipX, equipOnShoulders]
  // Hip fixed at (62,124); A = sled lowered (knees bent), B = legs extended pushing the sled up the rails.
  window.ZP['legpress'] = {
    v: 's',
    A: [320, 135, 100, 5, 95, 3, 'h', 0, 11, 99, 0, 0, 62, 0],
    B: [320, 135, 100, 50, 50, 3, 'h', 0, 55, 53, 0, 0, 62, 0]
  };
  if (window.ZECC) window.ZECC['legpress'] = 1; // slow eccentric like squat
  if (window.ZN) window.ZN['ليج بريس'] = ['legpress', 'quads+glutes'];

  // [name, equipLabel, equipChar, ZP key, EXM muscle string, filter group, cue]
  var ADD = [
    ['ليج بريس', 'جهاز', 'm', 'legpress', 'quads+glutes', 'أرجل',
      'قاعد على الجهاز ورجليك على المنصة بعرض كتفك. نزّل الوزن بهدوء لحد ما ركبتك تقرب من صدرك، وارجع ادفع بكعبك من غير ما تفرد ركبتك للآخر.'],
    ['فلاي دمبل مسطح', 'دامبل', 'd', 'flye', 'chest', 'صدر',
      'نايم على البنش وصدرك مفتوح. افتح الدامبلز جنبك بدراع شبه مفرود وارجع ضمّهم فوق صدرك.'],
    ['بلوفر بالدمبل', 'دامبل', 'd', 'pullover', 'chest+back', 'صدر',
      'نايم على البنش والدامبل فوق صدرك. نزّله ورا راسك بدراع مفرود وارجع تاني.'],
    ['تجديف دمبل بذراع واحدة', 'دامبل', 'd', 'row1', 'back', 'ضهر',
      'إيد وركبة مسنودين على البنش وظهرك مستقيم. اسحب الدامبل ناحية خاصرتك من غير ما تلف جسمك.'],
    ['لانجز بالدمبل', 'دامبل', 'd', 'lunge', 'quads+glutes', 'أرجل',
      'اخطو قدم قدام وانزل لحد ما ركبتك الخلفية تقرب من الأرض. ادفع برجلك الأمامية وارجع.'],
    ['هيب ثراست بالبار', 'بار', 'b', 'thrust', 'glutes+quads', 'أرجل',
      'ظهرك مسنود على البنش والبار على حوضك. ارفع وسطك لفوق واعصر الجلوت ثانية فوق.'],
    ['جود مورنينج', 'بار', 'b', 'gm', 'back+ham', 'أرجل',
      'البار على كتفك. ادفع وسطك لورا بظهر مستقيم لحد ما تحس شد ورا الفخذ وارجع.'],
    ['جوبلت سكوات', 'دامبل', 'd', 'gob', 'quads+glutes', 'أرجل',
      'ماسك الدامبل قدام صدرك. انزل سكوات عميق وصدرك مرفوع وركبك في اتجاه صوابعك.'],
    ['بلغاري سبليت سكوات', 'دامبل', 'd', 'bulg', 'quads+glutes', 'أرجل',
      'رجلك الخلفية مرفوعة على البنش. انزل لحد ما الفخذ الأمامي يبقى أفقي وادفع لفوق.'],
    ['رفرفة جانبية', 'دامبل', 'd', 'lat', 'shoulder', 'أكتاف',
      'كوعك مثني شوية. ارفع الدامبلز جنبك لحد مستوى الكتف ونزّلهم بهدوء.'],
    ['رفرفة خلفية بالدمبل', 'دامبل', 'd', 'rear', 'shoulder+back', 'أكتاف',
      'مايل قدم بظهر مستقيم. ارفع الدامبلز جنبك لحد مستوى كتفك وانت بتضم لوح الكتف.'],
    ['كيك باك', 'دامبل', 'd', 'kick', 'triceps', 'تراي',
      'كوعك مرفوع وثابت جنبك. افرد دراعك لورا من غير ما تحرك الكوع وارجع بهدوء.'],
    ['كرانش بدمبل', 'دامبل', 'd', 'crunch', 'abs', 'بطن',
      'الدامبل على صدرك. ارفع كتفك عن الأرض واعصر بطنك من غير ما تشد رقبتك.'],
    ['روسيان تويست بدمبل', 'دامبل', 'd', 'russ', 'abs', 'بطن',
      'قاعد وجسمك مائل لورا ورجليك مرفوعة. لف الدامبل يمين وشمال بهدوء وتحكم.']
  ];

  // Fix: the lateral-raise pose was stored with only the first 3 of its 7 angles
  // ([8,0,0] / [85,0,0]), so P() read undefined angles, sin/cos returned NaN and the
  // figure + start/end chart drew nothing (console filled with "Expected number, NaN").
  // Complete it like the other standing dumbbell poses: [torso, upperArm, forearm,
  // thigh, shin, support, grip] — arms down at 8 deg, raised to shoulder level at 85.
  if (window.ZP['lat']) {
    window.ZP['lat'].A = [0, 8, 0, 180, 180, 0, 'h'];
    window.ZP['lat'].B = [0, 85, 0, 180, 180, 0, 'h'];
  }

  var G = ['الكل', 'صدر', 'ضهر', 'أرجل', 'أكتاف', 'باي', 'تراي', 'بطن'];
  // filter group for the site's original 9 entries (kept aligned with EX order)
  var OLDG = ['صدر', 'صدر', 'أرجل', 'ضهر', 'أرجل', 'ضهر', 'أكتاف', 'باي', 'تراي'];
  var groups = OLDG.slice(), cur = 'الكل', chipsBuilt = false;

  ADD.forEach(function (a) {
    for (var i = 0; i < window.EX.length; i++) {
      if (window.EX[i][0] === a[0]) { groups.push(a[5]); return; } // already added
    }
    var zp = window.ZP[a[3]];
    if (!zp || !zp.A || !zp.B) return;
    window.EX.push([a[0], a[1], a[2], zp.A, zp.B, a[6]]);
    window.EXK.push(a[3]);
    window.EXM.push(a[4]);
    groups.push(a[5]);
  });

  function injectChips() {
    if (chipsBuilt) return;
    var grid = document.getElementById('exg');
    if (!grid || !grid.parentNode) return;
    var st = document.createElement('style');
    st.textContent =
      '.v39chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}' +
      '.v39chips button{border:1px solid var(--line,#333);background:var(--card,#1c1c22);color:var(--ink,#eee);' +
      'border-radius:999px;padding:5px 12px;font-size:12.5px;cursor:pointer;font-family:inherit}' +
      '.v39chips button.on{background:var(--acc,#e0452f);border-color:var(--acc,#e0452f);color:#fff}';
    document.head.appendChild(st);
    var bar = document.createElement('div');
    bar.className = 'v39chips';
    G.forEach(function (g) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = g;
      b.setAttribute('data-g', g);
      if (g === cur) b.className = 'on';
      b.onclick = function () {
        cur = g;
        var bs = bar.querySelectorAll('button');
        for (var i = 0; i < bs.length; i++) bs[i].className = bs[i].getAttribute('data-g') === g ? 'on' : '';
        applyFilter();
      };
      bar.appendChild(b);
    });
    grid.parentNode.insertBefore(bar, grid);
    chipsBuilt = true;
  }

  function applyFilter() {
    var grid = document.getElementById('exg');
    if (!grid) return;
    var cards = grid.children;
    for (var i = 0; i < cards.length; i++) {
      cards[i].style.display = (cur === 'الكل' || groups[i] === cur) ? '' : 'none';
    }
  }

  // --- Leg-press sled/plate overlay: the pose engine has no foot-plate equipment,
  // so we draw the sled (rails + plate + weight plates) behind the figure on every
  // surface that renders the legpress pose.
  function legSled(p) {
    function d(a) { a *= Math.PI / 180; return [Math.sin(a), -Math.cos(a)]; }
    function ad(pt, v, l) { return [pt[0] + v[0] * l, pt[1] + v[1] * l]; }
    function n(x) { return Math.round(x * 10) / 10; }
    function plateC(pose) {
      var hip = [(pose[12] == null ? 88 : pose[12]), 124];
      var knee = ad(hip, d(pose[3]), 27), ank = ad(knee, d(pose[4]), 27);
      return { pc: ad(ank, d(pose[4]), 7), ank: ank };
    }
    var cur = plateC(p), pc = cur.pc;
    var pA = plateC(window.ZP['legpress'].A).pc, pB = plateC(window.ZP['legpress'].B).pc;
    var td = [pB[0] - pA[0], pB[1] - pA[1]], tl = Math.sqrt(td[0] * td[0] + td[1] * td[1]) || 1;
    td = [td[0] / tl, td[1] / tl];
    var pp = [-td[1], td[0]]; // perpendicular (down-hill side)
    if (pp[1] < 0) pp = [-pp[0], -pp[1]];
    var ra = ad(pA, td, -20), rb = ad(pB, td, 20);
    function o(pt, s) { return [pt[0] + pp[0] * s, pt[1] + pp[1] * s]; }
    var a1 = o(ra, -3.2), b1 = o(rb, -3.2), a2 = o(ra, 3.2), b2 = o(rb, 3.2);
    var w1 = ad(pc, pp, 10), w2 = ad(pc, pp, 16.5);
    var ang = Math.atan2(td[1], td[0]) * 180 / Math.PI;
    return '<g stroke-linecap="round">'
      + '<line x1="' + n(a1[0]) + '" y1="' + n(a1[1]) + '" x2="' + n(b1[0]) + '" y2="' + n(b1[1]) + '" stroke="#7b8793" stroke-width="3"/>'
      + '<line x1="' + n(a2[0]) + '" y1="' + n(a2[1]) + '" x2="' + n(b2[0]) + '" y2="' + n(b2[1]) + '" stroke="#7b8793" stroke-width="3"/>'
      + '<circle cx="' + n(w2[0]) + '" cy="' + n(w2[1]) + '" r="7.5" fill="#42505c" stroke="var(--ink)" stroke-width="1.4"/>'
      + '<circle cx="' + n(w1[0]) + '" cy="' + n(w1[1]) + '" r="6" fill="#42505c" stroke="var(--ink)" stroke-width="1.4"/>'
      + '<rect x="-10" y="-6.5" width="20" height="13" rx="2.5" transform="translate(' + n(pc[0]) + ' ' + n(pc[1]) + ') rotate(' + n(ang + 90) + ')" fill="#42505c" stroke="var(--ink)" stroke-width="1.4"/>'
      + '</g>';
  }
  function legLerp(t) {
    var A = window.ZP['legpress'].A, B = window.ZP['legpress'].B, out = [];
    for (var i = 0; i < A.length || i < B.length; i++) {
      var a = A[i], b = B[i];
      out[i] = (typeof a === 'number' && typeof b === 'number') ? a + (b - a) * t : (a != null ? a : b);
    }
    return out;
  }
  if (typeof window.zDraw === 'function') {
    var _zDraw = window.zDraw;
    window.zDraw = function (el, t) {
      _zDraw.apply(this, arguments);
      if (el && el.dataset && el.dataset.k === 'legpress') {
        el.innerHTML = legSled(legLerp(t || 0)) + el.innerHTML;
      }
    };
  }
  if (typeof window.zEx === 'function') {
    var _zEx = window.zEx;
    window.zEx = function (el, t) {
      _zEx.apply(this, arguments);
      if (el && el.dataset && window.EXK && window.EXK[+el.dataset.i] === 'legpress') {
        el.innerHTML = legSled(legLerp(t || 0)) + el.innerHTML;
      }
    };
  }
  if (typeof window.P === 'function') {
    var _P = window.P;
    window.P = function (arr, off, ch) {
      var svg = _P.apply(this, arguments);
      if (window.ZP && window.ZP['legpress'] && (arr === window.ZP['legpress'].A || arr === window.ZP['legpress'].B)) {
        svg = '<g transform="translate(' + (off || 0) + ',0)">' + legSled(arr) + '</g>' + svg;
      }
      return svg;
    };
  }

  var wrapped = false;
  function wrap(name) {
    if (typeof window[name] !== 'function') return;
    var _orig = window[name];
    window[name] = function () {
      _orig.apply(this, arguments);
      injectChips();
      applyFilter();
    };
    wrapped = true;
  }
  wrap('exDraw2'); // live animated renderer (site init calls exDraw2)
  wrap('exDraw');  // legacy static fallback
  if (wrapped && document.getElementById('exg')) {
    // re-render now so the new exercises appear without waiting for the next exDraw2 call
    if (typeof window.exDraw2 === 'function') window.exDraw2();
  }
})();

;
/* v40-live.js — وضع التمرين المباشر (live workout mode)
   Full-screen guided session: set-by-set checkoff, rest timer, auto-logging.
   Reads the selected program day (PRG/pdays/pday), writes to gymawi_log (v30)
   and HIST (gymawi_h) progressively. PRO-gated via .pro / .lockbc pattern. */
(function () {
  'use strict';
  function L(ar, en) { return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar; }
  var RESTKEY = 'gymawi_lw_rest';
  var S = null, tick = null, AC = null, wakeLock = null;

  var css = document.createElement('style');
  css.textContent =
    '#lwv{position:fixed;inset:0;z-index:900;background:var(--bg);overflow-y:auto;padding:14px 16px 30px;display:none}' +
    '#lwv.on{display:block}' +
    '#lwv .lwtop{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}' +
    '#lwv .lwtop small{color:var(--mute)}' +
    '#lwv .lwx{background:var(--soft);border:1px solid var(--line);color:var(--ink);border-radius:10px;padding:6px 14px;font:inherit;cursor:pointer}' +
    '#lwv .lwbar{height:6px;background:var(--soft);border-radius:99px;overflow:hidden;margin:6px 0 14px}' +
    '#lwv .lwbar i{display:block;height:100%;background:var(--acc);border-radius:99px;transition:width .3s}' +
    '#lwv .lwcard{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px;text-align:center}' +
    '#lwv svg.an{display:block;width:100%;max-width:200px;margin:6px auto}' +
    '#lwv h2{margin:4px 0 2px;font-size:20px}' +
    '#lwv .lwtag{color:var(--mute);font-size:13px;margin-bottom:8px}' +
    '#lwv .lwdots{display:flex;gap:6px;justify-content:center;margin:10px 0}' +
    '#lwv .lwdots i{width:26px;height:26px;border-radius:8px;background:var(--soft);border:1px solid var(--line);font-style:normal;font-size:11px;display:flex;align-items:center;justify-content:center;color:var(--mute)}' +
    '#lwv .lwdots i.done{background:var(--acc);color:var(--accfg);border-color:var(--acc)}' +
    '#lwv .lwdots i.cur{border-color:var(--acc);color:var(--ink)}' +
    '#lwv .lwin{display:flex;gap:10px;margin:12px 0}' +
    '#lwv .lwin label{flex:1;text-align:right;font-size:13px;color:var(--mute)}' +
    '#lwv .lwin input{width:100%;margin-top:4px;font-size:22px;font-weight:800;text-align:center;padding:10px;border-radius:12px;border:1px solid var(--line);background:var(--soft);color:var(--ink)}' +
    '#lwv .lwbig{font-size:64px;font-weight:800;text-align:center;margin:18px 0 4px;font-variant-numeric:tabular-nums}' +
    '#lwv .lwrestl{text-align:center;color:var(--mute);margin-bottom:14px}' +
    '#lwv .lwchips{display:flex;gap:8px;justify-content:center;margin-bottom:14px}' +
    '#lwv .lwchips button{background:var(--soft);border:1px solid var(--line);color:var(--ink);border-radius:99px;padding:6px 14px;font:inherit;font-size:13px;cursor:pointer}' +
    '#lwv .lwchips button.on{background:var(--acc);color:var(--accfg);border-color:var(--acc)}' +
    '#lwv .lwstat{display:flex;gap:10px;margin:14px 0}' +
    '#lwv .lwstat div{flex:1;background:var(--soft);border:1px solid var(--line);border-radius:12px;padding:12px 6px;text-align:center}' +
    '#lwv .lwstat b{display:block;font-size:20px}' +
    '#lwv .lwstat small{color:var(--mute);font-size:11.5px}' +
    '#lwv .lwpr{background:var(--soft);border:1px solid var(--acc);border-radius:12px;padding:10px;margin:8px 0;font-size:14px}' +
    '#lwv .lwnext{background:var(--soft);border:1px dashed var(--line);border-radius:12px;padding:10px;margin-top:12px;font-size:13px;color:var(--mute)}';
  document.head.appendChild(css);

  var ov = document.createElement('div');
  ov.id = 'lwv';
  document.body.appendChild(ov);

  /* ---------- helpers ---------- */
  function beep(freq, dur, when) {
    try {
      if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === 'suspended') AC.resume();
      var o = AC.createOscillator(), g = AC.createGain();
      o.frequency.value = freq; o.type = 'sine';
      g.gain.setValueAtTime(0.0001, AC.currentTime + when);
      g.gain.exponentialRampToValueAtTime(0.25, AC.currentTime + when + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, AC.currentTime + when + dur);
      o.connect(g); g.connect(AC.destination);
      o.start(AC.currentTime + when); o.stop(AC.currentTime + when + dur + 0.05);
    } catch (e) {}
  }
  function buzz() { try { if (navigator.vibrate) navigator.vibrate([120, 60, 120]); } catch (e) {} }
  function keepScreen(on) {
    try {
      if (on && navigator.wakeLock) navigator.wakeLock.request('screen').then(function (l) { wakeLock = l; }).catch(function () {});
      else if (wakeLock) { wakeLock.release(); wakeLock = null; }
    } catch (e) {}
  }
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && S && document.getElementById('lwv').classList.contains('on')) keepScreen(true);
  });
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function todayStr() { return (typeof today === 'function') ? today() : new Date().toISOString().slice(0, 10); }
  function cur() { return S.exs[S.xi]; }
  function suggested(ex) {
    try { var s = sg(ex.id); if (s && s.w) return s.w; } catch (e) {}
    try { var h = (typeof HIST !== 'undefined' && HIST[ex.id]) || []; var l = h[h.length - 1]; if (l) return l.w; } catch (e) {}
    return '';
  }
  function logProgress(ex) {
    /* progressive auto-log into gymawi_log */
    try {
      var d = wlLoad(), day = todayStr();
      var arr = d[day] || (d[day] = []);
      var ent = null;
      for (var i = 0; i < arr.length; i++) if (arr[i].n === ex.name) { ent = arr[i]; break; }
      if (!ent) { ent = { n: ex.name, sets: [] }; arr.push(ent); }
      ent.sets = ex.done.map(function (s) { return [s[0], s[1]]; });
      wlSave(d);
    } catch (e) {}
  }
  function histTopSet(ex) {
    /* one HIST entry per exercise = top set of the session (max weight, then max reps) */
    try {
      if (!ex.done.length) return;
      var best = ex.done[0];
      ex.done.forEach(function (s) { if (s[0] > best[0] || (s[0] === best[0] && s[1] > best[1])) best = s; });
      if (!(best[0] >= 0) || !(best[1] >= 1)) return;
      (HIST[ex.id] = HIST[ex.id] || []).push({ d: todayStr(), w: best[0], r: best[1] });
      HIST[ex.id] = HIST[ex.id].slice(-30);
      sv2();
    } catch (e) {}
  }
  function totalVol() {
    var v = 0;
    S.exs.forEach(function (ex) { ex.done.forEach(function (s) { v += (s[0] || 0) * (s[1] || 0); }); });
    return Math.round(v);
  }
  function totalSets() {
    var n = 0;
    S.exs.forEach(function (ex) { n += ex.done.length; });
    return n;
  }

  /* ---------- render ---------- */
  function head(sub) {
    var pct = Math.round(((S.xi) / S.exs.length) * 100);
    return '<div class="lwtop"><small>' + esc(S.label) + ' · ' + L('تمرين', 'exercise') + ' ' + (S.xi + 1) + ' ' + L('من', 'of') + ' ' + S.exs.length + '</small>' +
      '<button class="lwx" id="lwxb" onclick="lwQuit()">✕</button></div>' +
      '<div class="lwbar"><i style="width:' + pct + '%"></i></div>';
  }
  function figureHTML(ex) {
    if (typeof MAPX !== 'undefined' && MAPX[ex.id] != null)
      return '<svg class="an" viewBox="0 0 140 156" data-i="' + MAPX[ex.id] + '" role="img" aria-label="' + esc(ex.name) + '"></svg>';
    return '';
  }
  function dotsHTML(ex) {
    var h = '<div class="lwdots">';
    for (var i = 0; i < ex.sets; i++) {
      var c = i < ex.done.length ? 'done' : (i === ex.done.length ? 'cur' : '');
      var t = i < ex.done.length ? '✓' : (i + 1);
      h += '<i class="' + c + '">' + t + '</i>';
    }
    return h + '</div>';
  }
  function renderSet() {
    var ex = cur();
    var w = ex.done.length ? ex.done[ex.done.length - 1][0] : suggested(ex);
    ov.innerHTML = head() +
      '<div class="lwcard">' + figureHTML(ex) +
      '<h2>' + esc(ex.name) + '</h2>' +
      '<div class="lwtag">' + esc(ex.tag || '') + '</div>' +
      dotsHTML(ex) +
      '<div style="font-size:15px;font-weight:800">' + L('المجموعة', 'Set') + ' ' + (ex.done.length + 1) + ' ' + L('من', 'of') + ' ' + ex.sets +
      ' <small style="color:var(--mute);font-weight:500">(' + ex.rmin + '–' + ex.rmax + ' ' + L('تكرار', 'reps') + ')</small></div>' +
      '<div class="lwin"><label>' + L('الوزن (كجم)', 'Weight (kg)') + '<input id="lww" type="number" inputmode="decimal" step="0.5" value="' + w + '"></label>' +
      '<label>' + L('التكرارات', 'Reps') + '<input id="lwr" type="number" inputmode="numeric" placeholder="' + ex.rmin + '"></label></div>' +
      '<button class="btn" style="margin-top:4px" onclick="lwSetDone()">✓ ' + L('خلصت المجموعة', 'Set done') + '</button>' +
      '<div id="lwmsg" style="color:var(--acc);font-size:13px;min-height:18px;margin-top:6px"></div>' +
      '</div>';
    var f = ov.querySelector('svg.an');
    if (f && typeof zEx === 'function') { try { zEx(f, 0); } catch (e) {} }
    var wi = document.getElementById('lww');
    if (wi) { wi.focus(); wi.select(); }
  }
  function renderRest(nextLabel) {
    var left = Math.max(0, Math.round((S.restEnd - Date.now()) / 1000));
    ov.innerHTML = head() +
      '<div class="lwcard">' +
      '<div class="lwrestl">' + L('ريح شوية', 'Rest up') + '</div>' +
      '<div class="lwbig" id="lwcd">' + fmt(left) + '</div>' +
      '<div class="lwchips">' + [10, 20, 30, 60, 90, 120].map(function (s) {
        return '<button class="' + (S.rest === s ? 'on' : '') + '" onclick="lwRestSet(' + s + ')">' + s + ' ' + L('ث', 's') + '</button>';
      }).join('') + '</div>' +
      '<button class="btn" onclick="lwSkipRest()">' + L('جاهز — التالي', "Ready — next") + '</button>' +
      '<div class="lwnext">' + L('اللي جاي:', 'Next:') + ' <b>' + esc(nextLabel) + '</b></div>' +
      '</div>';
  }
  function fmt(s) { var m = Math.floor(s / 60), r = s % 60; return m + ':' + ('0' + r).slice(-2); }
  function renderSummary() {
    var mins = Math.max(1, Math.round((Date.now() - S.t0) / 60000));
    var prs = [];
    S.exs.forEach(function (ex) {
      if (!ex.done.length) return;
      var best = ex.done[0];
      ex.done.forEach(function (s) { if (s[0] > best[0]) best = s; });
      var prev = 0;
      try { prev = wlPR(ex.name, todayStr()) || 0; } catch (e) {}
      if (prev > 0 && best[0] > prev) prs.push(ex.name + ' — ' + best[0] + ' ' + L('كجم', 'kg'));
    });
    var share = (typeof scBtn === 'function') ? scBtn('workout', L('شارك إنجازك', 'Share your win')) : '';
    ov.innerHTML =
      '<div class="lwtop"><small>' + esc(S.label) + '</small></div>' +
      '<div class="lwcard">' +
      '<div style="font-size:44px;margin:8px 0">🏆</div>' +
      '<h2>' + L('خلصت التمرين!', 'Workout done!') + '</h2>' +
      '<div class="lwstat">' +
      '<div><b>' + S.exs.filter(function (e) { return e.done.length; }).length + '</b><small>' + L('تمرين', 'exercises') + '</small></div>' +
      '<div><b>' + totalSets() + '</b><small>' + L('مجموعة', 'sets') + '</small></div>' +
      '<div><b>' + totalVol().toLocaleString('en') + '</b><small>' + L('كجم مرفوعة', 'kg lifted') + '</small></div>' +
      '<div><b>' + mins + '</b><small>' + L('دقيقة', 'min') + '</small></div>' +
      '</div>' +
      (prs.length ? '<div class="lwpr">🔥 ' + L('رقم قياسي جديد:', 'New PR:') + ' ' + prs.map(esc).join(' · ') + '</div>' : '') +
      '<div style="font-size:13px;color:var(--mute);margin:6px 0">' + L('اتسجل تلقائي في سجلك ✓', 'Auto-logged to your log ✓') + '</div>' +
      share +
      '<button class="btn" style="margin-top:10px" onclick="lwClose()">' + L('تم', 'Done') + '</button>' +
      '</div>';
  }

  /* ---------- flow ---------- */
  function startTick() {
    stopTick();
    tick = setInterval(function () {
      var el = document.getElementById('lwcd');
      if (!el) { stopTick(); return; }
      var left = Math.round((S.restEnd - Date.now()) / 1000);
      if (left <= 0) {
        stopTick();
        beep(880, 0.15, 0); beep(880, 0.15, 0.25); beep(1320, 0.3, 0.5);
        buzz();
        lwNext();
      } else el.textContent = fmt(left);
    }, 250);
  }
  function stopTick() { if (tick) { clearInterval(tick); tick = null; } }
  function startRest(nextLabel) {
    S.restEnd = Date.now() + S.rest * 1000;
    renderRest(nextLabel);
    startTick();
  }
  window.lwRestSet = function (s) {
    S.rest = s;
    try { localStorage.setItem(RESTKEY, String(s)); } catch (e) {}
    S.restEnd = Date.now() + s * 1000;
    renderRest(nextName());
    startTick();
  };
  function nextName() {
    var ex = cur();
    if (ex.done.length < ex.sets) return ex.name + ' — ' + L('مجموعة', 'set') + ' ' + (ex.done.length + 1);
    if (S.xi + 1 < S.exs.length) return S.exs[S.xi + 1].name;
    return L('الخلاصة', 'Summary');
  }
  window.lwSkipRest = function () { stopTick(); lwNext(); };
  function lwNext() {
    var ex = cur();
    if (ex.done.length < ex.sets) { renderSet(); return; }
    /* exercise finished */
    histTopSet(ex);
    if (S.xi + 1 < S.exs.length) { S.xi++; renderSet(); return; }
    finish();
  }
  window.lwSetDone = function () {
    var ex = cur();
    var w = parseFloat(document.getElementById('lww').value);
    var r = parseInt(document.getElementById('lwr').value, 10);
    var msg = document.getElementById('lwmsg');
    if (!(w >= 0) || !(r >= 1)) { if (msg) msg.textContent = L('اكتب الوزن وعدد التكرارات.', 'Enter weight and reps.'); return; }
    ex.done.push([w, r]);
    logProgress(ex);
    beep(660, 0.1, 0);
    if (ex.done.length < ex.sets) startRest(nextName());
    else if (S.xi + 1 < S.exs.length) startRest(nextName());
    else { histTopSet(ex); finish(); }
  };
  function finish() {
    stopTick();
    beep(523, 0.15, 0); beep(659, 0.15, 0.18); beep(784, 0.35, 0.36);
    buzz();
    renderSummary();
    try { if (typeof rpDraw === 'function') rpDraw(); } catch (e) {}
  }
  window.lwQuit = function () {
    var b = document.getElementById('lwxb');
    if (b && !b.dataset.arm) {
      b.dataset.arm = '1';
      b.textContent = L('متأكد؟ ✕', 'Sure? ✕');
      setTimeout(function () { if (b) { delete b.dataset.arm; b.textContent = '✕'; } }, 2500);
      return;
    }
    lwClose();
  };
  window.lwClose = function () {
    stopTick();
    keepScreen(false);
    ov.classList.remove('on');
    ov.innerHTML = '';
    document.body.style.overflow = '';
    var s = S; S = null;
    try { if (typeof wkDraw === 'function') wkDraw(1); } catch (e) {}
    try { if (typeof rpDraw === 'function') rpDraw(); } catch (e) {}
  };
  window.lwStart = function () {
    try {
      var pd = document.getElementById('pdays').value;
      var pi = +document.getElementById('pday').value || 0;
      var prog = PRG[pd];
      if (!prog || !prog.length) return;
      if (pi >= prog.length) pi = 0;
      var label = prog[pi][0], key = prog[pi][1];
      var ids = DAYS[key] || [];
      if (!ids.length) return;
      S = {
        label: label,
        exs: ids.map(function (id) {
          var e = EXD[id];
          return { id: id, name: e[0], sets: e[1], rmin: e[2], rmax: e[3], tag: e[5], done: [] };
        }),
        xi: 0,
        t0: Date.now(),
        rest: +(localStorage.getItem(RESTKEY) || 90) || 90
      };
      ov.classList.add('on');
      document.body.style.overflow = 'hidden';
      keepScreen(true);
      beep(440, 0.08, 0); /* unlock audio on user gesture */
      renderSet();
    } catch (e) {}
  };

  /* ---------- entry button (PRO-gated) ---------- */
  function injectBtn() {
    if (document.getElementById('lwbtn')) return;
    var wex = document.getElementById('wex');
    if (!wex || !wex.parentNode) return;
    var d = document.createElement('div');
    d.id = 'lwbtn';
    d.style.margin = '2px 0 10px';
    /* #wex sits inside the PRO-gated تمريني section (v7), so this button inherits the paywall automatically */
    d.innerHTML =
      '<button class="btn" style="margin-top:0" onclick="lwStart()">▶ ' + L('ابدأ التمرين المباشر', 'Start live workout') + '</button>';
    wex.parentNode.insertBefore(d, wex);
  }
  if (typeof window.wkDraw === 'function') {
    var _wkDraw = window.wkDraw;
    window.wkDraw = function () {
      _wkDraw.apply(this, arguments);
      injectBtn();
    };
  }
  injectBtn();
})();

;
/* v42-weekly.js — تقرير الأسبوع (weekly report card)
   Auto-built summary of the current week: sessions, volume, sets, PRs,
   weight change, streak + share card. Section v15, PRO-gated via the
   standard paywall/pro section pattern. No new storage. */
(function () {
  'use strict';
  function L(ar, en) { return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  var css = document.createElement('style');
  css.textContent =
    '.wrstats{display:flex;gap:10px;margin:12px 0;flex-wrap:wrap}' +
    '.wrstats>div{flex:1;min-width:70px;background:var(--soft);border:1px solid var(--line);border-radius:12px;padding:12px 4px;text-align:center}' +
    '.wrstats b{display:block;font-size:19px}' +
    '.wrstats small{color:var(--mute);font-size:11.5px}' +
    '.wrdelta{display:inline-block;border-radius:99px;padding:2px 10px;font-size:12px;font-weight:700}' +
    '.wrdelta.up{background:rgba(60,180,90,.15);color:#4caf7d}' +
    '.wrdelta.dn{background:rgba(220,70,60,.15);color:#e06a5a}' +
    '.wrpr{background:var(--soft);border:1px solid var(--acc);border-radius:12px;padding:10px;margin:8px 0;font-size:14px}';
  document.head.appendChild(css);

  function weekStart(off) {
    var now = new Date();
    var s = new Date(now.getTime() - (now.getDay() + (off || 0) * 7) * 864e5);
    return new Date(s.getFullYear(), s.getMonth(), s.getDate());
  }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }

  function weekStats(off) {
    var start = weekStart(off), end = new Date(start.getTime() + 7 * 864e5);
    var d = wlLoad(), sessions = 0, vol = 0, sets = 0, exVol = {};
    wlDays().forEach(function (k) {
      var t = new Date(k + 'T12:00:00');
      if (t >= start && t < end) {
        sessions++;
        vol += wlDayVol(d[k]);
        d[k].forEach(function (ex) {
          sets += ex.sets.length;
          exVol[ex.n] = (exVol[ex.n] || 0) + wlDayVol([ex]);
        });
      }
    });
    var top = null;
    Object.keys(exVol).forEach(function (n) { if (!top || exVol[n] > exVol[top]) top = n; });
    /* PRs: top set this week beats everything before the week */
    var prs = [], sIso = iso(start);
    Object.keys(exVol).forEach(function (n) {
      var best = 0;
      wlExHist(n).forEach(function (h) { if (h.day >= sIso && h.top > best) best = h.top; });
      var prev = 0;
      try { prev = wlPR(n, sIso) || 0; } catch (e) {}
      if (prev > 0 && best > prev) prs.push({ n: n, w: best });
    });
    return { sessions: sessions, vol: Math.round(vol), sets: sets, top: top, prs: prs, start: start, end: end };
  }

  function weightDelta(off) {
    try {
      var p = JSON.parse(localStorage.getItem('gymawi_prog') || '{}');
      var arr = (p.weight || []).filter(function (e) {
        var t = new Date(e.d + 'T12:00:00');
        return t >= weekStart(off) && t < new Date(weekStart(off).getTime() + 7 * 864e5);
      });
      if (arr.length < 2) return null;
      var d = arr[arr.length - 1].kg - arr[0].kg;
      return Math.round(d * 10) / 10;
    } catch (e) { return null; }
  }

  function deltaHtml(cur, prev, unit) {
    if (!prev) return '';
    var diff = cur - prev, pct = Math.round(diff / prev * 100);
    if (!pct) return '';
    var up = pct > 0;
    return '<span class="wrdelta ' + (up ? 'up' : 'dn') + '">' + (up ? '▲' : '▼') + ' ' + Math.abs(pct) + '%</span>';
  }

  window.wrPRcount = function () { try { return weekStats(0).prs.length; } catch (e) { return 0; } };

  window.wrDraw = function () {
    var box = document.getElementById('wrbox');
    if (!box) return;
    var w = weekStats(0), p = weekStats(1);
    var wd = weightDelta(0);
    var ed = new Date(Math.min(Date.now(), w.end.getTime() - 1));
    var range = L('من', 'from') + ' ' + w.start.getDate() + '/' + (w.start.getMonth() + 1) + ' ' + L('لحد', 'to') + ' ' + ed.getDate() + '/' + (ed.getMonth() + 1);
    var share = (typeof scBtn === 'function') ? scBtn('week', L('شارك تقريرك', 'Share your report')) : '';

    if (!w.sessions) {
      box.innerHTML =
        '<div class="card"><h2>' + L('تقرير الأسبوع', 'Weekly report') + ' 📊</h2>' +
        '<p class="note">' + L('لسه مفيش تمارين مسجلة الأسبوع ده. أول حصة بتعملها بتظهر هنا فورًا.', 'No workouts logged this week yet. Your first session shows up here instantly.') + '</p>' +
        '<button class="btn" onclick="tab(7)">' + L('يلا نتمرن', "Let's train") + '</button></div>';
      return;
    }

    box.innerHTML =
      '<div class="card"><h2>' + L('تقرير الأسبوع', 'Weekly report') + ' 📊</h2>' +
      '<p class="note" style="margin-top:0">' + range + ' · ' + L('مقارنة بالأسبوع اللي فات', 'vs last week') + ' ' + deltaHtml(w.vol, p.vol) + '</p>' +
      '<div class="wrstats">' +
      '<div><b>' + w.sessions + '</b><small>' + L('حصة تمرين', 'sessions') + '</small></div>' +
      '<div><b>' + w.vol.toLocaleString('en') + '</b><small>' + L('كجم مرفوعة', 'kg lifted') + '</small></div>' +
      '<div><b>' + w.sets + '</b><small>' + L('مجموعة', 'sets') + '</small></div>' +
      '<div><b>' + wlStreak() + '</b><small>' + L('أيام متتالية', 'day streak') + '</small></div>' +
      '</div>' +
      (w.top ? '<p style="margin:6px 0;font-size:14px">💪 ' + L('أكتر تمرين اشتغلت عليه:', 'Most trained:') + ' <b>' + esc(w.top) + '</b></p>' : '') +
      (w.prs.length ? '<div class="wrpr">🔥 ' + L('أرقام قياسية الأسبوع ده:', 'PRs this week:') + ' ' + w.prs.map(function (x) { return esc(x.n) + ' (' + x.w + ' ' + L('كجم', 'kg') + ')'; }).join(' · ') + '</div>' : '') +
      (wd !== null ? '<p style="margin:6px 0;font-size:14px">⚖️ ' + L('الوزن الأسبوع ده:', 'Weight this week:') + ' <b>' + (wd > 0 ? '+' : '') + wd + ' ' + L('كجم', 'kg') + '</b></p>' : '') +
      '<p class="note">' + (w.vol >= p.vol ? L('أسبوع أقوى من اللي فات، كمّل 💪', 'Stronger than last week, keep going 💪') : L('أسبوع أخف من اللي فات — الأسبوع الجاي فرصة جديدة.', 'Lighter than last week — next week is a fresh chance.')) + '</p>' +
      share +
      '</div>';
  };

  /* section wiring: tab(15) */
  if (typeof tab === 'function') {
    var _tab = tab;
    tab = function (n) {
      _tab(n);
      var v = document.getElementById('v15');
      if (v) v.className = n === 15 ? '' : 'hide';
      var bm = document.getElementById('bm');
      if (n === 15 && bm) bm.className = 'on';
      if (n === 15) wrDraw();
    };
  }
})();

;
/* v43-planbuilder.js — صمم برنامجك (custom plan builder)
   User builds his own split from the exercise pool. Saved plan registers
   into PRG/DAYS/EXD/MAPX so the native workout cards, weight suggestions
   and live workout mode all work with it unchanged. Section v16, PRO-gated. */
(function () {
  'use strict';
  function L(ar, en) { return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar; }
  var KEY = 'gymawi_custom';

  /* extend the exercise pool: new EXD entries for the v39 library exercises
     (sets, rep range, increment, muscle tag) + MAPX links to their animated figures */
  var EXDADD = {
    'fly':    ['فلاي دمبل مسطح', 3, 10, 15, 1, 'الصدر'],
    'pullo':  ['بلوفر بالدمبل', 3, 10, 12, 1, 'الصدر + الضهر'],
    'thrust': ['هيب ثراست بالبار', 4, 8, 12, 2.5, 'المؤخرة'],
    'gmorn':  ['جود مورنينج', 3, 8, 12, 2.5, 'الفخذ الخلفي + أسفل الضهر'],
    'bulg':   ['بلغاري سبليت سكوات', 3, 8, 12, 2, 'الفخذ الأمامي + المؤخرة'],
    'rear':   ['رفرفة خلفية بالدمبل', 3, 12, 15, 1, 'الكتف الخلفي'],
    'kick':   ['كيك باك', 3, 10, 15, 1, 'التراي'],
    'crunch': ['كرانش بدمبل', 3, 12, 20, 0, 'البطن'],
    'russ':   ['روسيان تويست بدمبل', 3, 16, 24, 0, 'البطن']
  };
  var MAPXADD = { 'fly': 9, 'pullo': 10, 'dbrow': 11, 'lunge': 12, 'thrust': 13, 'gmorn': 14, 'goblet': 15, 'bulg': 16, 'lraise': 17, 'rear': 18, 'kick': 19, 'crunch': 20, 'russ': 21 };
  try {
    Object.keys(EXDADD).forEach(function (k) { if (!EXD[k]) EXD[k] = EXDADD[k]; });
    Object.keys(MAPXADD).forEach(function (k) { if (typeof MAPX !== 'undefined' && MAPX[k] == null && typeof EX !== 'undefined' && EX.length > MAPXADD[k]) MAPX[k] = MAPXADD[k]; });
  } catch (e) {}

  var GROUPS = [
    ['الصدر', ['bench', 'dbpress', 'incdb', 'fly', 'pullo']],
    ['الضهر', ['dead', 'row', 'dbrow', 'lat']],
    ['أرجل', ['squat', 'goblet', 'legpress', 'lunge', 'thrust', 'gmorn', 'bulg', 'dbcalf', 'calf']],
    ['كتف', ['ohp', 'lraise', 'rear']],
    ['باي', ['curl']],
    ['تراي', ['tri', 'kick']],
    ['بطن', ['crunch', 'russ']]
  ];

  var css = document.createElement('style');
  css.textContent =
    '.pbchips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 12px}' +
    '.pbchips button{border:1px solid var(--line);background:var(--soft);color:var(--ink);border-radius:10px;padding:6px 10px;font:inherit;font-size:12.5px;cursor:pointer}' +
    '.pbchips button.on{background:var(--acc);color:var(--accfg);border-color:var(--acc);font-weight:700}' +
    '.pbday{background:var(--soft);border:1px solid var(--line);border-radius:14px;padding:12px;margin:10px 0}' +
    '.pbday input.pl{width:100%;padding:9px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:inherit;margin-bottom:8px}' +
    '.pbday .pbc{font-size:12px;color:var(--mute);margin-bottom:6px}' +
    '.pbg{font-size:12.5px;font-weight:700;color:var(--mute);margin:8px 0 2px}';
  document.head.appendChild(css);

  var PB = null;

  function loadCustom() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (c && c.days && c.days.length) return c;
    } catch (e) {}
    return null;
  }
  function saveCustom(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} }

  /* register the saved plan into the native program engine */
  function pbRegister() {
    var c = loadCustom();
    var sel = document.getElementById('pdays');
    if (!sel) return;
    var opt = sel.querySelector('option[value="custom"]');
    if (!c) {
      try { delete PRG.custom; } catch (e) {}
      if (opt) opt.remove();
      return;
    }
    c.days.forEach(function (ids, i) { DAYS['cust' + i] = ids; });
    PRG.custom = c.days.map(function (ids, i) { return [c.labels[i] || ('يوم ' + (i + 1)), 'cust' + i]; });
    if (!opt) {
      opt = document.createElement('option');
      opt.value = 'custom';
      opt.textContent = L('برنامجي الخاص', 'My custom plan') + ' 💪';
      sel.appendChild(opt);
    }
  }

  function initState() {
    var c = loadCustom();
    var n = c ? c.days.length : 4;
    PB = { n: n, days: [] };
    for (var i = 0; i < n; i++) {
      var sel = {};
      if (c && c.days[i]) c.days[i].forEach(function (id) { sel[id] = 1; });
      PB.days.push({ label: (c && c.labels[i]) || '', sel: sel });
    }
  }
  function daySets(d) {
    var n = 0;
    Object.keys(d.sel).forEach(function (id) { if (EXD[id]) n += EXD[id][1]; });
    return n;
  }

  window.pbSetN = function (n) {
    if (!PB) initState();
    while (PB.days.length < n) PB.days.push({ label: '', sel: {} });
    PB.days.length = n;
    PB.n = n;
    pbDraw();
  };
  window.pbToggle = function (di, id) {
    var d = PB.days[di];
    if (d.sel[id]) delete d.sel[id]; else {
      if (Object.keys(d.sel).length >= 8) return;
      d.sel[id] = 1;
    }
    pbDraw();
  };
  window.pbLabel = function (di, v) { PB.days[di].label = v; };
  window.pbSave = function () {
    var msg = document.getElementById('pbmsg');
    for (var i = 0; i < PB.days.length; i++) {
      if (!Object.keys(PB.days[i].sel).length) {
        if (msg) msg.textContent = L('يوم ' + (i + 1) + ' فاضي — اختار تمارينه الأول.', 'Day ' + (i + 1) + ' is empty — pick its exercises first.');
        return;
      }
    }
    var c = {
      labels: PB.days.map(function (d, i) { return d.label.trim() || ('يوم ' + (i + 1)); }),
      days: PB.days.map(function (d) { return Object.keys(d.sel); })
    };
    saveCustom(c);
    pbRegister();
    var sel = document.getElementById('pdays');
    if (sel) { sel.value = 'custom'; try { wkDraw(); } catch (e) {} }
    if (msg) msg.textContent = '';
    var box = document.getElementById('pbbox');
    if (box) box.innerHTML =
      '<div class="card" style="text-align:center"><div style="font-size:40px;margin:8px">✅</div>' +
      '<h2>' + L('برنامجك اتحفظ!', 'Plan saved!') + '</h2>' +
      '<p class="note">' + L('هتلاقيه في صفحة تمريني تحت اسم "برنامجي الخاص"، ويشتغل معاه وضع التمرين المباشر واقتراحات الأوزان زي أي برنامج.', 'Find it in the Workout tab as "My custom plan" — live workout mode and weight suggestions work with it like any plan.') + '</p>' +
      '<button class="btn" onclick="tab(7)">' + L('يلا نتمرن', "Let's train") + '</button>' +
      '<button class="btn out" onclick="pbDraw()">' + L('عدّل البرنامج', 'Edit plan') + '</button></div>';
  };
  window.pbDelete = function () {
    try { localStorage.removeItem(KEY); } catch (e) {}
    pbRegister();
    var sel = document.getElementById('pdays');
    if (sel && sel.value === 'custom') { sel.value = '4'; try { wkDraw(); } catch (e) {} }
    initState();
    pbDraw();
  };

  window.pbDraw = function () {
    var box = document.getElementById('pbbox');
    if (!box) return;
    if (!PB) initState();
    var h = '<div class="card"><h2>' + L('صمم برنامجك', 'Build your plan') + ' 🛠</h2>' +
      '<p class="note" style="margin-top:0">' + L('اختار كام يوم في الأسبوع وتمارين كل يوم، والتطبيق يحسبلك المجموعات ويقترح الأوزان زي البرامج الجاهزة بالظبط.', 'Pick how many days a week and each day\'s exercises — sets and weight suggestions work just like the ready-made plans.') + '</p>' +
      '<div class="pbg">' + L('كام يوم في الأسبوع؟', 'How many days a week?') + '</div>' +
      '<div class="pbchips">' + [2, 3, 4, 5, 6].map(function (n) {
        return '<button class="' + (PB.n === n ? 'on' : '') + '" onclick="pbSetN(' + n + ')">' + n + '</button>';
      }).join('') + '</div>';
    PB.days.forEach(function (d, di) {
      var cnt = Object.keys(d.sel).length;
      h += '<div class="pbday">' +
        '<input class="pl" placeholder="' + L('اسم اليوم (اختياري): يوم', 'Day name (optional): day') + ' ' + (di + 1) + '" value="' + d.label.replace(/"/g, '&quot;') + '" onchange="pbLabel(' + di + ',this.value)">' +
        '<div class="pbc">' + cnt + ' ' + L('تمارين', 'exercises') + ' · ' + daySets(d) + ' ' + L('مجموعة', 'sets') + '</div>';
      GROUPS.forEach(function (g) {
        h += '<div class="pbg">' + g[0] + '</div><div class="pbchips">' + g[1].map(function (id) {
          if (!EXD[id]) return '';
          return '<button data-pump-workout-id="' + id + '" class="' + (d.sel[id] ? 'on' : '') + '" onclick="pbToggle(' + di + ',\'' + id + '\')">' + EXD[id][0] + '</button>';
        }).join('') + '</div>';
      });
      h += '</div>';
    });
    h += '<div id="pbmsg" style="color:var(--acc);font-size:13px;min-height:18px"></div>' +
      '<button class="btn" onclick="pbSave()">' + L('احفظ البرنامج', 'Save plan') + '</button>' +
      (loadCustom() ? '<button class="btn out" onclick="if(confirm(\'' + L('تمسح برنامجك الخاص؟', 'Delete your custom plan?') + '\'))pbDelete()">' + L('امسح البرنامج', 'Delete plan') + '</button>' : '') +
      '</div>';
    box.innerHTML = h;
  };

  /* section wiring: tab(16) */
  if (typeof tab === 'function') {
    var _tab = tab;
    tab = function (n) {
      _tab(n);
      var v = document.getElementById('v16');
      if (v) v.className = n === 16 ? '' : 'hide';
      var bm = document.getElementById('bm');
      if (n === 16 && bm) bm.className = 'on';
      if (n === 16) { PB = null; pbDraw(); }
    };
  }
  pbRegister();
})();

;
/* v44-badges.js — الأوسمة والسلاسل (badges & streaks)
   Computed from existing log/progress data; unlock dates stored in
   gymawi_badges so newly-earned badges get a "جديد" highlight.
   Section v17, PRO-gated via the standard pattern. */
(function () {
  'use strict';
  function L(ar, en) { return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar; }
  var KEY = 'gymawi_badges';

  var css = document.createElement('style');
  css.textContent =
    '.bdgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}' +
    '.bd{background:var(--soft);border:1px solid var(--line);border-radius:14px;padding:12px 8px;text-align:center;position:relative}' +
    '.bd .ic{font-size:30px;line-height:1.2}' +
    '.bd b{display:block;font-size:13px;margin:4px 0 2px}' +
    '.bd small{color:var(--mute);font-size:11px;display:block}' +
    '.bd.lock{opacity:.55}' +
    '.bd .when{display:block;font-size:10.5px;color:var(--acc);margin-top:4px}' +
    '.bd .pr{height:5px;background:var(--card);border-radius:99px;margin-top:6px;overflow:hidden}' +
    '.bd .pr i{display:block;height:100%;background:var(--acc)}' +
    '.bd .new{position:absolute;top:6px;inset-inline-start:6px;background:var(--acc);color:var(--accfg);font-size:10px;font-weight:800;border-radius:99px;padding:1px 8px}' +
    '.bdstats{display:flex;gap:10px;margin:12px 0}' +
    '.bdstats>div{flex:1;background:var(--soft);border:1px solid var(--line);border-radius:12px;padding:12px 4px;text-align:center}' +
    '.bdstats b{display:block;font-size:20px}' +
    '.bdstats small{color:var(--mute);font-size:11px}';
  document.head.appendChild(css);

  function loadSeen() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function saveSeen(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }

  function allDays() { return wlDays(); }
  function totalSessions() { return allDays().length; }
  function totalVol() {
    var d = wlLoad(), v = 0;
    allDays().forEach(function (k) { v += wlDayVol(d[k]); });
    return Math.round(v);
  }
  function bestStreak() {
    var days = allDays(), best = 0, cur = 0, prev = null;
    days.forEach(function (k) {
      var t = new Date(k + 'T12:00:00').getTime();
      cur = (prev && Math.round((t - prev) / 864e5) === 1) ? cur + 1 : 1;
      if (cur > best) best = cur;
      prev = t;
    });
    return best;
  }
  function topOf(name) {
    var t = 0;
    wlExHist(name).forEach(function (h) { if (h.top > t) t = h.top; });
    return t;
  }
  function anyTopAtLeast(kg) {
    var found = 0, d = wlLoad();
    allDays().forEach(function (k) {
      d[k].forEach(function (ex) { ex.sets.forEach(function (s) { if (+s[0] >= kg) found = 1; }); });
    });
    return found;
  }
  function weightChange() {
    try {
      var p = JSON.parse(localStorage.getItem('gymawi_prog') || '{}');
      var w = (p.weight || []);
      if (w.length < 2) return 0;
      return Math.round((w[w.length - 1].kg - w[0].kg) * 10) / 10;
    } catch (e) { return 0; }
  }

  /* badge defs: id, icon, name, desc, unlocked(), progress() -> [cur, target] for locked */
  function defs() {
    var sess = totalSessions(), vol = totalVol(), st = wlStreak(), bs = bestStreak();
    var best = Math.max(st, bs);
    return [
      { id: 'first', ic: '🎯', n: L('أول حصة', 'First session'), d: L('سجلت أول تمرين ليك', 'You logged your first workout'),
        un: function () { return sess >= 1; }, pr: function () { return [sess, 1]; } },
      { id: 's5', ic: '💪', n: L('٥ حصص', '5 sessions'), d: L('خمس تمارين كاملين', 'Five full workouts'),
        un: function () { return sess >= 5; }, pr: function () { return [sess, 5]; } },
      { id: 's25', ic: '🏋️', n: L('٢٥ حصة', '25 sessions'), d: L('التزام حقيقي', 'Real commitment'),
        un: function () { return sess >= 25; }, pr: function () { return [sess, 25]; } },
      { id: 's100', ic: '👑', n: L('١٠٠ حصة', '100 sessions'), d: L('أسطورة الجيم', 'Gym legend'),
        un: function () { return sess >= 100; }, pr: function () { return [sess, 100]; } },
      { id: 'st3', ic: '🔥', n: L('سلسلة ٣ أيام', '3-day streak'), d: L('٣ أيام ورا بعض', '3 days in a row'),
        un: function () { return best >= 3; }, pr: function () { return [best, 3]; } },
      { id: 'st7', ic: '⚡', n: L('سلسلة ٧ أيام', '7-day streak'), d: L('أسبوع كامل متواصل', 'A full week non-stop'),
        un: function () { return best >= 7; }, pr: function () { return [best, 7]; } },
      { id: 'st30', ic: '🌟', n: L('سلسلة ٣٠ يوم', '30-day streak'), d: L('شهر كامل من غير فوات', 'A whole month, no misses'),
        un: function () { return best >= 30; }, pr: function () { return [best, 30]; } },
      { id: 'v10k', ic: '🏗️', n: L('١٠ طن', '10 tons'), d: L('رفعت ١٠٬٠٠٠ كجم إجمالي', '10,000 kg total lifted'),
        un: function () { return vol >= 10000; }, pr: function () { return [vol, 10000]; } },
      { id: 'v100k', ic: '🚀', n: L('١٠٠ طن', '100 tons'), d: L('رفعت ١٠٠٬٠٠٠ كجم إجمالي', '100,000 kg total lifted'),
        un: function () { return vol >= 100000; }, pr: function () { return [vol, 100000]; } },
      { id: 'club100', ic: '💯', n: L('نادي المية', 'The 100 club'), d: L('مجموعة بـ ١٠٠ كجم أو أكتر', 'A set at 100 kg or more'),
        un: function () { return anyTopAtLeast(100) > 0; }, pr: function () { return [0, 1]; } },
      { id: 'cut5', ic: '⚖️', n: L('ناقص ٥', 'Minus 5'), d: L('نزلت ٥ كجم من وزنك', 'Lost 5 kg'),
        un: function () { return weightChange() <= -5; }, pr: function () { return [Math.min(0, weightChange()), -5]; } }
    ];
  }

  window.bdDraw = function () {
    var box = document.getElementById('bdbox');
    if (!box) return;
    var seen = loadSeen(), fresh = [], todayS = new Date().toISOString().slice(0, 10);
    var list = defs();
    list.forEach(function (b) {
      if (b.un()) {
        if (!seen[b.id]) { seen[b.id] = todayS; fresh.push(b.id); }
      }
    });
    saveSeen(seen);
    var share = (typeof scBtn === 'function') ? scBtn('streak', L('شارك سلسلتك', 'Share your streak')) : '';
    var h = '<div class="card"><h2>' + L('أوسمتي وسلاسلي', 'My badges & streaks') + ' 🏅</h2>' +
      '<div class="bdstats">' +
      '<div><b>' + wlStreak() + '</b><small>' + L('سلسلة حالية', 'current streak') + '</small></div>' +
      '<div><b>' + bestStreak() + '</b><small>' + L('أطول سلسلة', 'best streak') + '</small></div>' +
      '<div><b>' + totalSessions() + '</b><small>' + L('حصة', 'sessions') + '</small></div>' +
      '<div><b>' + totalVol().toLocaleString('en') + '</b><small>' + L('كجم إجمالي', 'kg total') + '</small></div>' +
      '</div>' +
      (fresh.length ? '<p style="color:var(--acc);font-weight:700;font-size:14px;margin:4px 0">🎉 ' + L('وسام جديد اتفتحلك!', 'New badge unlocked!') + '</p>' : '') +
      '<div class="bdgrid">';
    list.forEach(function (b) {
      var isUn = !!seen[b.id];
      h += '<div class="bd' + (isUn ? '' : ' lock') + '">' +
        (fresh.indexOf(b.id) >= 0 ? '<span class="new">' + L('جديد', 'NEW') + '</span>' : '') +
        '<div class="ic">' + (isUn ? b.ic : '<svg class="lk" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true" style="vertical-align:-2px;margin-inline-end:4px"><path d="M7 10V7a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="4.5" y="10" width="15" height="10" rx="2.5" fill="currentColor"/></svg>') + '</div>' +
        '<b>' + b.n + '</b><small>' + b.d + '</small>';
      if (isUn) h += '<span class="when">' + seen[b.id].split('-').reverse().join('/') + '</span>';
      else { var p = b.pr(); if (p[1] > 1) h += '<div class="pr"><i style="width:' + Math.min(100, Math.round(p[0] / p[1] * 100)) + '%"></i></div>'; }
      h += '</div>';
    });
    h += '</div>' + share + '</div>';
    box.innerHTML = h;
  };

  /* section wiring: tab(17) */
  if (typeof tab === 'function') {
    var _tab = tab;
    tab = function (n) {
      _tab(n);
      var v = document.getElementById('v17');
      if (v) v.className = n === 17 ? '' : 'hide';
      var bm = document.getElementById('bm');
      if (n === 17 && bm) bm.className = 'on';
      if (n === 17) bdDraw();
    };
  }
})();

;
/* v41-reminders.js — تنبيهات التمرين والوزن (local scheduled notifications)
   No push server on GitHub Pages: reminders fire via the Notification API
   while the app is open or when it is next opened at/after the scheduled time.
   Prefs in gymawi_remind; fired markers in gymawi_remind_fired. Section v18. */
(function () {
  'use strict';
  function L(ar, en) { return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar; }
  var KEY = 'gymawi_remind', FIRED = 'gymawi_remind_fired';

  function prefs() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function savePrefs(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} }
  function fired() {
    try { return JSON.parse(localStorage.getItem(FIRED) || '{}') || {}; } catch (e) { return {}; }
  }
  function markFired(id, stamp) {
    var f = fired(); f[id] = stamp;
    try { localStorage.setItem(FIRED, JSON.stringify(f)); } catch (e) {}
  }

  var DAYS_AR = ['الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعه', 'السبت'];

  function perm() { return ('Notification' in window) ? Notification.permission : 'unsupported'; }

  function askPerm(cb) {
    if (!('Notification' in window)) { cb('unsupported'); return; }
    if (Notification.permission === 'granted') { cb('granted'); return; }
    Notification.requestPermission().then(function (r) { cb(r); });
  }

  function notify(title, body) {
    if (perm() === 'granted') {
      try {
        if (navigator.serviceWorker && navigator.serviceWorker.ready) {
          navigator.serviceWorker.ready.then(function (reg) {
            reg.showNotification(title, { body: body, icon: 'icon-192.png', dir: 'rtl', lang: 'ar' });
          });
          return;
        }
      } catch (e) {}
      try { new Notification(title, { body: body, dir: 'rtl', lang: 'ar' }); return; } catch (e) {}
    }
    /* fallback: in-app toast */
    try { (typeof toast === 'function') ? toast(title + ' — ' + body) : alert(title + '\n' + body); } catch (e) {}
  }

  /* due check: hh:mm today, once a day for workout; weekly (weekday) for weigh-in */
  function trainedToday() {
    try {
      var d = wlLoad(), k = new Date().toISOString().slice(0, 10);
      return !!(d[k] && d[k].length);
    } catch (e) { return false; }
  }
  function weighedThisWeek() {
    try {
      var p = JSON.parse(localStorage.getItem('gymawi_prog') || '{}');
      var w = p.weight || []; if (!w.length) return false;
      var last = new Date(w[w.length - 1].d + 'T12:00:00').getTime();
      return (Date.now() - last) < 7 * 864e5;
    } catch (e) { return false; }
  }

  function check() {
    if (window.__pumpPushOn) return; /* closed-app push covers these */
    var p = prefs(), now = new Date(), hh = now.getHours(), mm = now.getMinutes();
    var today = now.toISOString().slice(0, 10), f = fired();
    function due(t) { var a = (t || '').split(':'); return a.length === 2 && (hh > +a[0] || (hh === +a[0] && mm >= +a[1])); }
    if (p.workout && p.workoutTime && due(p.workoutTime) && f.workout !== today && !trainedToday()) {
      markFired('workout', today);
      notify(L('وقت التمرين يا بطل 💪', 'Workout time, champ 💪'),
        L('لسه ما تمرنتش النهارده. يلا نكسر الدنيا!', 'No workout logged today yet. Let’s go!'));
    }
    if (p.weigh && typeof p.weighDay === 'number' && now.getDay() === p.weighDay &&
        due(p.weighTime || '08:00') && f.weigh !== today && !weighedThisWeek()) {
      markFired('weigh', today);
      notify(L('يوم الوزن ⚖️', 'Weigh-in day ⚖️'),
        L('سجّل وزنك النهارده عشان نتابع تقدمك صح.', 'Log your weight today to keep your progress on track.'));
    }
  }

  window.remSave = function () {
    var p = {
      workout: document.getElementById('remW').checked,
      workoutTime: document.getElementById('remWT').value || '18:00',
      weigh: document.getElementById('remB').checked,
      weighDay: +document.getElementById('remBD').value,
      weighTime: document.getElementById('remBT').value || '08:00'
    };
    function done() {
      savePrefs(p); remDraw();
      var t = document.getElementById('remMsg');
      if (t) t.textContent = L('اتحفظت التنبيهات ✅', 'Reminders saved ✅');
    }
    if ((p.workout || p.weigh) && perm() !== 'granted') askPerm(function () { done(); });
    else done();
  };

  window.remTest = function () {
    askPerm(function (r) {
      if (r === 'granted') notify(L('تنبيه تجريبي', 'Test notification'),
        L('كده التنبيهات شغالة. هتوصلك في مواعيدها.', 'Notifications are working. They will arrive on schedule.'));
      else remDraw();
    });
  };

  window.remDraw = function () {
    var box = document.getElementById('rembox');
    if (!box) return;
    var p = prefs(), pm = perm();
    var days = '';
    DAYS_AR.forEach(function (d, i) {
      days += '<option value="' + i + '"' + ((p.weighDay || 5) === i ? ' selected' : '') + '>' + d + '</option>';
    });
    var h = '<div class="card"><h2>' + L('التنبيهات', 'Reminders') + '</h2>';
    if (pm === 'unsupported') h += '<p class="mute">' + L('المتصفح ده مش بيدعم التنبيهات.', 'This browser does not support notifications.') + '</p>';
    else if (pm === 'denied') h += '<p class="mute">' + L('التنبيهات متقفولة من إعدادات المتصفح — فعّلها من هناك الأول.', 'Notifications are blocked in browser settings — enable them there first.') + '</p>';
    h += '<label class="row" style="display:flex;align-items:center;gap:10px;margin:10px 0;cursor:pointer">' +
      '<input type="checkbox" id="remW"' + (p.workout ? ' checked' : '') + ' style="width:20px;height:20px">' +
      '<span style="flex:1">' + L('فكرني بالتمرين لو ما تمرنتش', 'Remind me to work out if I haven’t') + '</span>' +
      '<input type="time" id="remWT" value="' + (p.workoutTime || '18:00') + '" style="width:110px"></label>' +
      '<label class="row" style="display:flex;align-items:center;gap:10px;margin:10px 0;cursor:pointer">' +
      '<input type="checkbox" id="remB"' + (p.weigh ? ' checked' : '') + ' style="width:20px;height:20px">' +
      '<span style="flex:1">' + L('فكرني أسجل وزني كل', 'Remind me to log my weight every') + '</span>' +
      '<select id="remBD" style="width:110px">' + days + '</select>' +
      '<input type="time" id="remBT" value="' + (p.weighTime || '08:00') + '" style="width:100px"></label>' +
      '<button class="btn" onclick="remSave()">' + L('احفظ التنبيهات', 'Save reminders') + '</button>' +
      '<button class="btn out" style="margin-top:8px" onclick="remTest()">' + L('جرّب تنبيه دلوقتي', 'Send a test notification') + '</button>' +
      '<p id="remMsg" class="mute" style="margin-top:8px"></p>' +
      '<p class="mute" style="font-size:12px;margin-top:10px">' +
      L('التنبيهات بتشتغل لما التطبيق مفتوح أو أول ما تفتحه بعد المعاد. ثبّت التطبيق على الشاشة الرئيسية عشان توصلك أحسن.',
        'Reminders fire while the app is open, or the next time you open it after their time. Install the app to your home screen for the best experience.') +
      '</p></div>';
    box.innerHTML = h;
  };

  if (typeof tab === 'function') {
    var _tab = tab;
    tab = function (n) {
      _tab(n);
      var v = document.getElementById('v18');
      if (v) v.className = n === 18 ? '' : 'hide';
      var bm = document.getElementById('bm');
      if (n === 18 && bm) bm.className = 'on';
      if (n === 18) remDraw();
    };
  }
  /* periodic + on-load check */
  setInterval(check, 60000);
  if (document.readyState === 'complete') setTimeout(check, 3000);
  else window.addEventListener('load', function () { setTimeout(check, 3000); });
})();

;
/* v45-smart.js — الاقتراحات الذكية (smart coaching layer, client-side)
   1) Trend-aware weight suggestions: wraps the native sg() so suggestions
      learn from the last sessions, not only the last one.
   2) Smart nutrition: weight-trend vs goal -> proposes a calorie adjustment
      the user applies with one tap (observation tone + specialist note).
   3) Plateau swaps: stuck exercise -> concrete alternatives from the app's
      own library; one-tap swap inside a custom plan.
   Section v19 "مساعد التمرين الذكي 🧠", PRO-gated via the standard pattern.
   No AI branding: Arabic copy says اقتراحات ذكية / مساعد التمرين الذكي. */
(function () {
  'use strict';
  function L(ar, en) { return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar; }
  var KEY = 'gymawi_smart';

  function smartLoad() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function smartSave(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }

  /* ---------- 1) trend-aware sg() ---------- */
  if (typeof sg === 'function' && typeof EXD !== 'undefined') {
    var _sg = sg;
    sg = function (id) {
      var base = _sg(id);
      try {
        var def = EXD[id];
        if (!def) return base;
        var h = (typeof HIST !== 'undefined' && HIST[id]) || [];
        if (h.length < 2) return base;
        var last = h[h.length - 1], prev = h[h.length - 2];
        var rmin = def[2], rmax = def[3], inc = def[4];
        /* inconsistency: hit the top once but the session before was weak */
        if (last.r >= rmax && prev.r < rmin) {
          return { w: last.w, t: L('وصلت لأعلى تكرارات بس المرة اللي فاتت كانت أضعف. ثبّت على ', 'You hit the top reps but the session before was weak. Hold at ') + last.w +
            L(' كجم لحد ما توصل ' + rmax + ' تكرار مرتين ورا بعض، وبعدين زوّد.', ' kg until you hit ' + rmax + ' reps twice in a row, then go up.') };
        }
        /* decline: reps dropping two sessions in a row at the same/heavier weight */
        if (h.length >= 3) {
          var p2 = h[h.length - 3];
          if (last.r < rmin && last.r < prev.r && prev.r <= p2.r && last.w >= p2.w) {
            var down = Math.max(0, Math.round((last.w - inc) * 2) / 2);
            return { w: down, t: L('التكرارات بتنزل آخر جلسات. قلّل لـ ', 'Reps have been dropping lately. Deload to ') + down +
              L(' كجم وابني تاني بفورم نضيف — دي خطوة لقدام مش لورا.', ' kg and build back up with clean form — a step forward, not back.') };
          }
        }
        /* consistency note when the original already suggests going up */
        if (last.r >= rmax && prev.r >= rmax - 1) {
          base.t = base.t + L(' (ثابت على القمة جلستين ورا بعض 💪)', ' (top of the range two sessions running 💪)');
        }
      } catch (e) {}
      return base;
    };
  }

  /* ---------- 2) smart nutrition ---------- */
  function nutriState() {
    try {
      if (typeof plWeightCheck !== 'function') return null;
      var wc = plWeightCheck();
      if (!wc) return null;
      if (wc.state === 'stale') return { kind: 'stale' };
      if (wc.state === 'ok') return { kind: 'ok', goal: wc.kind, diff: wc.diff };
      if (wc.state === 'plateau') return { kind: 'plateau', goal: wc.kind, diff: wc.diff };
    } catch (e) {}
    return null;
  }

  function applyAdj(adj) {
    /* adjust stored targets directly; carbs absorb the calorie change */
    try {
      var g = JSON.parse(localStorage.getItem('gymawi') || 'null');
      if (!g || !g.T) return false;
      /* revert any previous adjustment first */
      var prev = smartLoad().calAdj || 0;
      var baseCal = g.T.cal - prev;
      g.T.cal = Math.max(1200, Math.round((baseCal + adj) / 10) * 10);
      g.T.carb = Math.max(0, Math.round(g.T.carb + (adj - prev) / 4));
      localStorage.setItem('gymawi', JSON.stringify(g));
      if (typeof T !== 'undefined' && T) T = g.T;
      var s = smartLoad(); s.calAdj = g.T.cal - baseCal; s.since = new Date().toISOString().slice(0, 10);
      smartSave(s);
      if (typeof draw === 'function') draw();
      return true;
    } catch (e) { return false; }
  }

  window.smApply = function (adj) {
    if (applyAdj(adj)) smDraw();
  };
  window.smRevert = function () {
    var s = smartLoad();
    if (s.calAdj) {
      /* rebuild the plan from the original profile to restore exact targets */
      s.calAdj = 0; smartSave(s);
      try {
        var g = JSON.parse(localStorage.getItem('gymawi') || 'null');
        if (g) { localStorage.removeItem('gymawi'); if (typeof build === 'function') build(); }
      } catch (e) {}
    }
    smDraw();
  };

  /* ---------- 3) plateau swaps ---------- */
  function exByName(name) {
    try {
      for (var id in EXD) if (EXD[id][0] === name) return id;
    } catch (e) {}
    return null;
  }
  function alternatives(name) {
    var id = exByName(name), out = [];
    if (!id) return out;
    var firstTag = (EXD[id][5] || '').split('+')[0].trim();
    try {
      for (var oid in EXD) {
        if (oid === id) continue;
        var tag = EXD[oid][5] || '';
        if (tag.indexOf(firstTag) >= 0) out.push({ id: oid, name: EXD[oid][0], tag: tag, an: (typeof MAPX !== 'undefined' && MAPX[oid] != null) });
      }
    } catch (e) {}
    out.sort(function (a, b) { return (b.an ? 1 : 0) - (a.an ? 1 : 0); });
    return out.slice(0, 3);
  }
  function inCustomPlan(id) {
    try {
      var c = JSON.parse(localStorage.getItem('gymawi_custom') || 'null');
      if (!c || !c.days) return null;
      for (var d = 0; d < c.days.length; d++) {
        var i = c.days[d].indexOf(id);
        if (i >= 0) return { day: d, idx: i, plan: c };
      }
    } catch (e) {}
    return null;
  }
  window.smSwap = function (oldId, newId) {
    var loc = inCustomPlan(oldId);
    if (!loc) return;
    loc.plan.days[loc.day][loc.idx] = newId;
    try { localStorage.setItem('gymawi_custom', JSON.stringify(loc.plan)); } catch (e) {}
    try { if (typeof pbRegister === 'function') pbRegister(); if (typeof wkDraw === 'function') wkDraw(); } catch (e) {}
    smDraw();
  };

  /* ---------- section ---------- */
  window.smDraw = function () {
    var box = document.getElementById('smbox');
    if (!box) return;
    var s = smartLoad(), h = '<div class="card"><h2>' + L('مساعد التمرين الذكي', 'Your smart coach') + ' 🧠</h2>' +
      '<p class="mute" style="font-size:13px">' +
      L('بيقرا سجلاتك وبيعدّل اقتراحاته كل ما تتمرن أكتر — من غير أي شغل منك.', 'It reads your logs and keeps tuning its suggestions the more you train — no work needed from you.') +
      '</p>';

    /* nutrition */
    h += '<div class="card" style="background:var(--soft)"><h2 style="font-size:16px">' + L('تغذيتك على مقاس تقدمك', 'Nutrition tuned to your progress') + ' 🍽</h2>';
    var ns = nutriState();
    if (s.calAdj) {
      h += '<p>' + L('التعديل الذكي شغال: سعراتك اتظبطت بـ ', 'Smart adjustment active: your calories were tuned by ') +
        '<b>' + (s.calAdj > 0 ? '+' : '') + s.calAdj + '</b> ' + L('سعر من ', ' kcal since ') + (s.since || '') + '.</p>' +
        '<p class="mute" style="font-size:13px">' + L('تابع وزنك أسبوعين، ولو الاتجاه اتظبط سيبه شغال.', 'Track your weight for two weeks; if the trend is back on track, keep it.') + '</p>' +
        '<button class="btn out" onclick="smRevert()">' + L('ارجع للحساب الأصلي', 'Back to the original targets') + '</button>';
    } else if (!ns) {
      h += '<p class="mute">' + L('سجّل وزنك بانتظام أسبوعين على الأقل وهنا هتلاقي اقتراح السعرات المناسب لهدفك.', 'Log your weight regularly for at least two weeks and your calorie suggestion will appear here.') + '</p>';
    } else if (ns.kind === 'stale') {
      h += '<p class="mute">' + L('وزنك متسجلش من فترة — سجّل وزنك الحالي عشان أظبط حساباتي.', 'Your weight log is stale — log your current weight so I can tune my numbers.') + '</p>';
    } else if (ns.kind === 'ok') {
      h += '<p>✅ ' + (ns.goal === 'cut'
        ? L('وزنك بينزل بالمعدل المطلوب للتنشيف (', 'Your weight is dropping at the right pace for your cut (')
        : L('وزنك بيزيد بالمعدل المطلوب للتضخيم (', 'Your weight is rising at the right pace for your bulk (')) +
        (ns.diff > 0 ? '+' : '') + (Math.round(ns.diff * 100) / 100) + L(' كجم في أسبوعين). مفيش تعديل محتاجينه — سعراتك مظبوطة.', ' kg over two weeks). No adjustment needed — your calories are on point.') + '</p>';
    } else if (ns.kind === 'plateau') {
      var adj = ns.goal === 'cut' ? -150 : 150;
      h += '<p>⚠️ ' + (ns.goal === 'cut'
        ? L('وزنك واقف عن نزول التنشيف من أسبوعين تقريبًا (', 'Your weight has stalled against your cut for about two weeks (')
        : L('وزنك مش بيزيد بالمعدل المطلوب للتضخيم من أسبوعين تقريبًا (', 'Your weight is not rising at the pace your bulk needs for about two weeks (')) +
        (ns.diff > 0 ? '+' : '') + (Math.round(ns.diff * 100) / 100) + ' ' + L('كجم).', 'kg).') + '</p>' +
        '<p>' + L('اقتراحي: ', 'My suggestion: ') + '<b>' + (adj > 0 ? '+' : '') + adj + ' ' + L('سعر يوميًا', 'kcal a day') + '</b>' +
        L(' (تعديل بسيط ومأمون، من الكارب أساسًا).', ' (a small, safe tweak, mostly from carbs).') + '</p>' +
        '<button class="btn" onclick="smApply(' + adj + ')">' + L('طبّق الاقتراح', 'Apply the suggestion') + '</button>' +
        '<p class="mute" style="font-size:12px;margin-top:8px">' +
        L('ده اقتراح مبني على أرقامك مش وصفة طبية — لو عندك حالة صحية أو محتاج خطة دقيقة، اسأل أخصائي تغذية.', 'This is a suggestion based on your numbers, not medical advice — if you have a condition or need a precise plan, ask a nutrition specialist.') +
        '</p>';
    }
    h += '</div>';

    /* plateau swaps */
    h += '<div class="card" style="background:var(--soft)"><h2 style="font-size:16px">' + L('تمارين واقفة؟ بدّلها', 'Stuck exercise? Swap it') + ' 🔄</h2>';
    var sc = null;
    try { if (typeof plStrengthCheck === 'function') sc = plStrengthCheck(); } catch (e) {}
    if (sc && sc.state === 'plateau' && sc.ex) {
      var oldId = exByName(sc.ex.name), alts = alternatives(sc.ex.name), loc = oldId && inCustomPlan(oldId);
      h += '<p>' + L('تمرين ', 'Exercise ') + '<b>' + sc.ex.name + '</b>' + L(' واقف عند نفس المستوى من ', ' has been flat for ') + sc.ex.sessions + L(' جلسات. تغيير الزاوية بيفك الثبات غالبًا:', ' sessions. A new angle usually breaks the plateau:') + '</p>';
      if (alts.length) {
        h += '<div style="display:flex;flex-direction:column;gap:8px">';
        alts.forEach(function (a) {
          h += '<div style="display:flex;align-items:center;gap:8px;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px">' +
            '<div style="flex:1"><b style="font-size:14px">' + a.name + '</b><br><small class="mute">' + a.tag + '</small></div>' +
            (loc ? '<button class="btn sm" style="flex:0 0 auto" onclick="smSwap(\'' + oldId + '\',\'' + a.id + '\')">' + L('بدّلها', 'Swap') + '</button>' : '') +
            '</div>';
        });
        h += '</div>' + (loc ? '' : '<p class="mute" style="font-size:12px;margin-top:6px">' + L('جرّب واحد منهم مكانها في تمرينك الجاي.', 'Try one of them in its place next workout.') + '</p>');
      } else h += '<p class="mute">' + L('مفيش بديل مباشر في المكتبة دلوقتي — غيّر نطاق التكرارات أو التمبو.', 'No direct alternative in the library yet — change the rep range or tempo.') + '</p>';
    } else if (sc && sc.state === 'ok') {
      h += '<p>✅ ' + L('كل تمارينك بتتقدم، مفيش ثبات محتاج تدخل.', 'All your lifts are moving — no plateau needs action.') + '</p>';
    } else {
      h += '<p class="mute">' + L('سجّل تمارينك ٤ جلسات على الأقل وأنا أقولك أول ما تمرين يقف.', 'Log at least 4 sessions and I will flag the first exercise that stalls.') + '</p>';
    }
    h += '</div>';

    /* weight-suggestion engine note */
    h += '<div class="card" style="background:var(--soft)"><h2 style="font-size:16px">' + L('اقتراح الأوزان اتطور', 'Weight suggestions leveled up') + ' 🏋️</h2>' +
      '<p class="mute" style="font-size:13px">' +
      L('اقتراحات الوزن في صفحة تمريني والتمرين المباشر بقت بتبص على آخر جلسات مش آخر جلسة بس: لو ثابت على أعلى تكرارات بتزودك، ولو التكرارات بتنزل بتقترح تخفيف ذكي ترجع تبني منه.', 'Weight suggestions in your workout tab and live mode now read your last sessions, not just the last one: consistent top reps get a raise, and a dropping trend gets a smart deload to rebuild from.') +
      '</p></div>';

    box.innerHTML = h + '</div>';
  };

  if (typeof tab === 'function') {
    var _tab = tab;
    tab = function (n) {
      _tab(n);
      var v = document.getElementById('v19');
      if (v) v.className = n === 19 ? '' : 'hide';
      var bm = document.getElementById('bm');
      if (n === 19 && bm) bm.className = 'on';
      if (n === 19) smDraw();
    };
  }
})();

;
/* v46-checkin.js — كارت المتابعة اليومية على الرئيسية (PRO)
   "اتمرنت النهارده؟" one-tap check-in + streak flame, injected at the top of home (v1)
   right under the dashboard rings. Trained state comes from the workout log (wlLoad);
   rest days are stored in gymawi_checkin and do not break the streak.
   Free users see the card locked with the usual PRO trial pitch. */
(function () {
  'use strict';
  function L(ar, en) { return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar; }
  var KEY = 'gymawi_checkin';

  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  function dayKey(off) { var d = new Date(); d.setDate(d.getDate() - off); return d.toISOString().slice(0, 10); }
  function loggedOn(k) {
    try { var d = (typeof wlLoad === 'function') ? wlLoad() : {}; return !!(d[k] && d[k].length); } catch (e) { return false; }
  }
  function trainedOn(k) { var m = load(); return loggedOn(k) || m[k] === 'trained'; }

  function streak() {
    var n = 0, i = trainedOn(dayKey(0)) ? 0 : 1;
    for (; i < 400; i++) {
      var k = dayKey(i);
      if (trainedOn(k)) { n++; continue; }
      if (load()[k] === 'rest') continue; // rest day: streak safe
      break;
    }
    return n;
  }

  function isPro() { return (typeof PRO !== 'undefined') && !!PRO; }

  function draw() {
    var host = document.getElementById('ckin');
    if (!host) return;
    var t = dayKey(0), marks = load();
    var trained = trainedOn(t), rest = !trained && marks[t] === 'rest';
    var s = streak();
    var h = '<div class="card"><div class="dh"><b>' + L('المتابعة اليومية', 'Daily check-in') + ' 🔥</b>' +
      '<span class="note">' + (s > 0
        ? L('سلسلتك: ', 'Your streak: ') + s + L(' يوم ورا بعض', '-day streak')
        : L('ابدأ سلسلتك النهارده', 'Start your streak today')) + '</span></div>';
    if (!isPro()) {
      h += '<p class="note" style="margin:6px 0 0">' +
        L('تابع التزامك يوم بيوم وخلي سلسلتك شغالة.', 'Track your consistency day by day and keep your streak alive.') + '</p>' +
        '<button class="btn" onclick="tab(18)"><i class="pb">PRO</i> ' +
        L('فعّل المتابعة اليومية <svg class="lk" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true" style="vertical-align:-2px;margin-inline-end:4px"><path d="M7 10V7a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="4.5" y="10" width="15" height="10" rx="2.5" fill="currentColor"/></svg> جرّب برو 3 أيام مجانًا', 'Enable daily check-in <svg class="lk" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true" style="vertical-align:-2px;margin-inline-end:4px"><path d="M7 10V7a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="4.5" y="10" width="15" height="10" rx="2.5" fill="currentColor"/></svg> Try Pro free for 3 days') + '</button>';
    } else if (trained) {
      h += '<p style="margin:6px 0 2px">' + L('بطل! تمرين النهارده متسجل ✅', 'Champ! Today\'s workout is in ✅') +
        (s > 1 ? ' — ' + s + ' 🔥' : '') + '</p>' +
        '<button class="btn out" onclick="tab(9)">' + L('افتح سجل التمارين', 'Open workout log') + '</button>';
    } else if (rest) {
      h += '<p style="margin:6px 0 2px">' + L('يوم راحة مسجل 😴 الراحة جزء من التمرين.', 'Rest day logged 😴 Rest is part of training.') + '</p>' +
        '<button class="btn out" onclick="ckinUndo()">' + L('تراجع', 'Undo') + '</button>';
    } else {
      h += '<p style="margin:6px 0 2px;font-weight:800">' + L('اتمرنت النهارده؟', 'Did you train today?') + '</p>' +
        '<button class="btn" onclick="ckinYes()">' + L('اتمرنت ✅', 'I trained ✅') + '</button>' +
        '<button class="btn out" onclick="ckinRest()">' + L('راحة النهارده 😴', 'Rest today 😴') + '</button>';
    }
    host.innerHTML = h + '</div>';
  }

  window.ckinYes = function () {
    var m = load(); m[dayKey(0)] = 'trained'; save(m); draw();
    if (typeof toast === 'function') toast(L('اتسجلت ✅ بالتوفيق في التمرين!', 'Logged ✅ crush it!'));
  };
  window.ckinRest = function () {
    var m = load(); m[dayKey(0)] = 'rest'; save(m); draw();
  };
  window.ckinUndo = function () {
    var m = load(); delete m[dayKey(0)]; save(m); draw();
  };

  function mount() {
    if (document.getElementById('ckin')) { draw(); return; }
    var dash = document.querySelector('#v1 .card.dash');
    if (!dash || !dash.parentNode) return;
    var div = document.createElement('div');
    div.id = 'ckin';
    dash.parentNode.insertBefore(div, dash.nextSibling);
    draw();
  }

  if (typeof window.tab === 'function') {
    var _tab = window.tab;
    window.tab = function (n) {
      var r = _tab.apply(this, arguments);
      if (+n === 1) mount();
      return r;
    };
  }
  if (typeof window.applyPro === 'function') {
    var _applyPro = window.applyPro;
    window.applyPro = function () {
      var r = _applyPro.apply(this, arguments);
      draw();
      return r;
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();

;
/* v47-meals.js — more Egyptian meals for the plan builder. Values per 100 g (cooked/ready). */
(function(){
  'use strict';
  if(typeof F==='undefined'||typeof S==='undefined'||typeof add!=='function')return;
  var A=[
    // [key,name,cal,protein,carb,fat,unit,unitGrams]
    ['rice_chk','فراخ بالأرز (صينية)',185,13,19,6],
    ['chk_bamia','فراخ بالبامية',120,12,6,5],
    ['tagen_veg','طاجن خضار باللحمة',115,9,8,5],
    ['foul_egg','فول بالبيض',150,10,14,6],
    ['falafel_bk','طعمية مخبوزة',190,9,22,7],
    ['labneh','لبنة',150,8,5,11],
    ['mashed_sw','بطاطا حلوة مهروسة',90,2,21,0.2],
    ['turkey_pastrami','بسطرمة ديك رومي',110,18,2,3],
    ['grilled_calamari','كاليماري مشوي',110,17,3,3],
    ['tuna_salad','سلطة تونة بالخضار',95,13,3,3],
    ['fruit_salad','فروت سلاد',55,0.7,14,0.2],
    ['watermelon','بطيخ',30,0.6,8,0.2],
    ['dates_milk','لبن بالتمر',95,4,15,2],
    ['nuts_mix','مكسرات مشكلة',607,18,21,50]
  ];
  A.forEach(function(a){ if(!F[a[0]]) add(a[0],a[1],a[2],a[3],a[4],a[5],a[6],a[7]); });
  function push(m,type,keys){ keys.forEach(function(k){ if(F[k]&&S[m][type].indexOf(k)<0) S[m][type].push(k); }); }
  push('b','P',['labneh','turkey_pastrami']);
  push('b','C',['foul_egg','falafel_bk','mashed_sw']);
  push('l','P',['rice_chk','chk_bamia','tagen_veg','grilled_calamari']);
  push('l','C',['mashed_sw']);
  push('d','P',['tuna_salad','turkey_pastrami','grilled_calamari']);
  push('d','C',['mashed_sw']);
  push('s','P',['labneh','dates_milk']);
  push('s','C',['fruit_salad','watermelon','nuts_mix']);
})();

;
/* v48-meals-me.js — Middle East dishes. Values per 100 g (cooked/ready), approximate. */
(function(){
  'use strict';
  if(typeof F==='undefined'||typeof S==='undefined'||typeof add!=='function')return;
  var A=[
    // Levant
    ['me_kibbeh_bk','كبة مشوية (بالفرن)',205,13,17,10],
    ['me_shakriyeh','شاكرية (لحمة باللبن)',165,11,10,9],
    ['me_labneh_za','لبنة بالزعتر',160,8,5,12],
    ['me_muhammara','محمرة',250,4,14,21],
    // Gulf / Arabian
    ['me_machboos','مجبوس روبيان',150,9,22,3],
    ['me_jareesh','جريش',130,5,22,2.5],
    ['me_saleeg','مرقوق/سليق',145,8,19,4],
    ['me_balaleet','بلاليط',260,5,38,10],
    ['me_thareed','ثريد لحم وخضار',130,8,14,5],
    ['me_samak_hamour','سمك هامور مشوي',120,23,0,3],
    ['me_dates_ajwa','تمر عجوة',280,2.5,72,0.4],
    // Turkey / Iran / Iraq
    ['me_adana','كباب أضنة',245,17,2,19],
    ['me_iskender','اسكندر كباب (خفيف)',185,14,12,9],
    ['me_menemen','مينمن (بيض بالفلفل والطماطم)',105,7,5,6.5],
    ['me_imam_bayildi','إمام بايلدي (باذنجان)',110,2,9,7.5],
    ['me_koobideh','كباب كوبيده',250,18,2,19],
    ['me_tahchin','تاه تشين',190,8,24,7],
    ['me_fesenjan','فسنجان',190,11,12,11],
    ['me_dolma_iraq','دولمة عراقية (خضار مشكلة)',160,6,19,7],
    ['me_masgouf','سمك مسكوف مشوي',150,21,0,7],
    ['me_tashreeb','تشريب باميا',140,9,15,5],
    // Maghreb / misc
    ['me_tagine_ch','طاجن دجاج بالخضار',125,13,7,5],
    // sweets / snacks lighter
  ];
  A.forEach(function(a){ if(!F[a[0]]) add(a[0],a[1],a[2],a[3],a[4],a[5]); });
  function push(m,type,keys){ keys.forEach(function(k){ if(F[k]&&S[m][type].indexOf(k)<0) S[m][type].push(k); }); }
  push('b','P',['me_menemen','me_labneh_za']);
  push('b','C',['me_dates_ajwa']);
  push('l','P',['me_kibbeh_bk','me_machboos','me_shakriyeh','me_samak_hamour','me_masgouf','me_adana','me_koobideh','me_fesenjan','me_tagine_ch','me_tashreeb','me_thareed','me_iskender']);
  push('l','C',['me_jareesh','me_saleeg','me_tahchin','me_dolma_iraq','me_imam_bayildi']);
  push('d','P',['me_samak_hamour','me_menemen','me_tagine_ch','me_labneh_za']);
  push('d','C',['me_muhammara']);
  push('s','P',[]);
  push('s','C',['me_dates_ajwa']);
})();

;
/* v49-meals-more.js — more dishes (Egypt, Levant, Gulf, Turkey, Iran, Maghreb, gym staples). Per 100 g, approximate.
   Every entry is skipped if the same name already exists, so the database never holds duplicates. */
(function(){
  'use strict';
  if(typeof F==='undefined'||typeof S==='undefined'||typeof add!=='function')return;
  function nm(x){return x.replace(/\s*\(.*?\)/g,'').replace(/\s+/g,' ').trim();}
  var seen={}; Object.keys(F).forEach(function(k){seen[nm(F[k].n)]=1;});
  var CAP=2000;
  function block(pools,rows,thin){
    rows.forEach(function(r,i){
      if(thin&&i%thin===thin-1)return;
      if(Object.keys(F).length>=CAP)return;
      var n=nm(r[1]); if(F[r[0]]||seen[n])return;
      add(r[0],r[1],r[2],r[3],r[4],r[5]); seen[n]=1;
      pools.forEach(function(p){var m=p.charAt(0),t=p.charAt(1); if(S[m]&&S[m][t]&&S[m][t].indexOf(r[0])<0)S[m][t].push(r[0]);});
    });
  }
  /* بروتين غدا وعشا */
  block(['lP','dP'],[
    ['n_chk_lemon','فراخ مشوية بالليمون والثوم',150,27,1,4],
    ['n_chk_thigh_oven','أوراك فراخ بالفرن بالأعشاب',190,24,1,10],
    ['n_chk_wings','أجنحة فراخ مشوية',203,30,0,8.1],
    ['n_chk_mushroom','فراخ بالمشروم',130,19,3,4.5],
    ['n_chk_strips','ستربس فراخ مشوي',140,26,2,3],
    ['n_chk_teriyaki','فراخ تيرياكي',160,22,9,4],
    ['n_chk_yogurt','فراخ متبلة بالزبادي',145,24,3,4],
    ['n_chk_tikka','فراخ تكا',150,25,3,4],
    ['n_chk_masala','فراخ ماسالا',165,17,6,8],
    ['n_chk_sauteed','فراخ سوتيه بالخضار',120,17,6,3.5],
    ['n_chk_spinach','فراخ محشية جبنة وسبانخ',165,22,3,7],
    ['n_chk_bbq','فراخ باربكيو',175,24,8,5],
    ['n_chk_broast','فراخ بروستد مشوي بالفرن',210,22,6,11],
    ['n_chk_mahshi','فراخ محشية رز',190,15,16,8],
    ['n_chk_cream','فراخ بصوص الكريمة الخفيف',170,19,4,8],
    ['n_chk_pesto','فراخ بالبيستو',185,24,2,9],
    ['n_steak','ستيك لحم مشوي',250,26,0,16],
    ['n_ribeye','ستيك ريب آي',291,24,0,21],
    ['n_fillet','فيليه لحم مشوي',200,27,0,10],
    ['n_mince','لحمة مفرومة مطبوخة قليلة الدسم',190,24,0,10],
    ['n_beef_onion','لحمة بالبصل والفلفل',180,22,5,8],
    ['n_beef_mushroom','شرائح لحم بالمشروم',185,23,3,9],
    ['n_kofta_dawood','كفتة داود باشا',170,13,6,10],
    ['n_kofta_tahini','كفتة بالطحينة في الفرن',240,15,6,17],
    ['n_kofta_rice','كفتة أرز',210,11,18,10],
    ['n_rasasfour','رأس عصفور',180,10,22,6],
    ['n_lamb_ribs','ريش ضاني مشوية',290,22,0,22],
    ['n_lamb_stew','لحم ضاني بالخضار',170,14,8,9],
    ['n_duck','بط مشوي',200,19,0,13],
    ['n_rabbit','أرنب مشوي',173,33,0,3.5],
    ['n_quail','سمان مشوي',200,24,0,11],
    ['n_dennis','سمك دنيس مشوي',121,20,0,4],
    ['n_morgan','سمك مرجان مشوي',130,23,0,4],
    ['n_fish_fillet','فيليه سمك مشوي بالليمون',110,22,0,2],
    ['n_fish_sauce','سمك بالصلصة والكمون',120,18,4,4],
    ['n_fish_foil','سمك في الفويل بالخضار',115,19,3,3],
    ['n_mackerel','ماكريل مشوي',205,19,0,14],
    ['n_sardine_grill','سردين طازج مشوي',170,24,0,8],
    ['n_shrimp_garlic','جمبري بالثوم',120,20,2,3],
    ['n_shrimp_grill','جمبري مشوي',105,22,0,1.5],
    ['n_shrimp_cream','جمبري بالكريمة الخفيفة',140,17,4,6],
    ['n_octopus','أخطبوط مشوي',164,30,4,2],
    ['n_squid_stuffed','حبار محشي',130,13,10,4],
    ['n_tuna_steak','ستيك تونة مشوي',144,23,0,5],
    ['n_tuna_corn','تونة بالذرة',120,17,8,2.5],
    ['n_trout','سمك ترويت مشوي',141,20,0,6],
    ['n_tilapia_oven','بلطي بالفرن بالطماطم',115,19,3,3]
  ],3);
  /* فطار */
  block(['bP'],[
    ['n_omelet_veg','أومليت بالخضار',110,8,3,7],
    ['n_omelet_mush','أومليت بالمشروم',115,9,2,8],
    ['n_omelet_cheese','أومليت بالجبنة',180,12,1,14],
    ['n_scramble','بيض سكرامبل',148,10,1.6,11],
    ['n_egg_pastrami','بيض بالبسطرمة',230,17,1,18],
    ['n_egg_sausage','بيض بالسجق',270,15,1.5,22],
    ['n_egg_tomato','بيض بالطماطم المقلية',105,7,4,7],
    ['n_egg_boiled_soft','بيض نصف مسلوق',143,12.6,0.7,9.5],
    ['n_egg_poached','بيض بوشيه',143,12.5,0.7,9.5],
    ['n_cheese_cottage_tom','قريش بالطماطم والزعتر',85,9,4,3.5],
    ['n_yogurt_honey','زبادي بالعسل',95,3.5,15,2],
    ['n_yogurt_nuts','زبادي بالمكسرات',140,6,12,8],
    ['n_ricotta','ريكوتا',174,11,3,13],
    ['n_halloumi','جبنة حلوم مشوية',321,21,2,25],
    ['n_cream_cheese','جبنة كريمي قليلة الدسم',140,8,5,10],
    ['n_nabulsi','جبنة نابلسية',250,18,2,19]
  ]);
  block(['bC'],[
    ['n_foul_kamouna','فول بالكمون والليمون',120,8,16,2.5],
    ['n_foul_egg2','فول بالبيض المسلوق',150,10,14,6],
    ['n_foul_zeit_har','فول بالزيت الحار',140,7,15,6],
    ['n_foul_tom','فول بالطماطم',115,7,16,2.5],
    ['n_bread_brown','عيش أسمر بلدي',230,9,45,2],
    ['n_bread_rye','خبز الشيلم',259,8.5,48,3.3],
    ['n_bread_pita_wh','عيش بيتا قمح كامل',250,10,50,2.5],
    ['n_croissant_lt','كرواسون صغير',406,8,46,21],
    ['n_pancake','بان كيك',227,6,28,10],
    ['n_waffle','وافل',291,8,33,14],
    ['n_oat_pancake','بان كيك شوفان',190,9,25,6],
    ['n_oat_banana','شوفان بالموز',110,3.5,20,2],
    ['n_oat_milk','شوفان باللبن',90,4,13,2.5],
    ['n_overnight','شوفان ليلي بالزبادي',120,6,18,3],
    ['n_muesli','موسلي',340,10,66,5],
    ['n_cereal_wh','رقائق قمح كامل',360,11,72,2.5],
    ['n_lafa_cheese','لفة جبنة وخيار',200,9,25,7],
    ['n_fiteer_honey','فطير بالعسل',420,7,55,19],
    ['n_eish_baladi_foul','ساندوتش فول بالطحينة',255,9,38,8]
  ]);
  /* نشويات وأطباق رئيسية */
  block(['lC','dC'],[
    ['n_rice_brown','رز بني مطبوخ',112,2.3,23,0.8],
    ['n_rice_saffron','رز بالزعفران',150,3,32,1],
    ['n_rice_lentil','رز بالعدس',140,5,26,2],
    ['n_rice_peas','رز بالبسلة',135,3.5,27,1.2],
    ['n_rice_nuts','رز بالمكسرات',190,4.5,30,6],
    ['n_rice_liver','رز بالكبدة',175,7,25,5],
    ['n_rice_veg','رز بالخضار',125,3,26,1.2],
    ['n_rice_mushroom','رز بالمشروم',130,3,25,2],
    ['n_rice_coconut','رز بجوز الهند',170,3,30,4.5],
    ['n_rice_tomato','رز بالطماطم',140,3,28,2],
    ['n_rice_rouz_ma','رز مبهر',145,3,28,2.5],
    ['n_rice_cumin','رز بالكمون',135,3,27,1.8],
    ['n_pasta_wh_tom','مكرونة قمح كامل بصلصة الطماطم',135,5,26,1.5],
    ['n_pasta_chicken','مكرونة بالفراخ',175,12,22,4],
    ['n_pasta_tuna','مكرونة بالتونة',170,12,22,4],
    ['n_pasta_veg','مكرونة بالخضار',140,5,26,2],
    ['n_pasta_pesto','مكرونة بيستو',200,6,26,8],
    ['n_pasta_alfredo','مكرونة ألفريدو',210,8,24,9],
    ['n_pasta_shrimp','مكرونة بالجمبري',165,10,22,4],
    ['n_lasagna','لازانيا',165,9,15,8],
    ['n_macaroni_oven','مكرونة فرن باللحمة',200,10,20,9],
    ['n_spaghetti_bolo','سباغيتي بولونيز',160,8,21,5],
    ['n_noodles_chk','نودلز بالفراخ والخضار',150,9,20,4],
    ['n_noodles_stir','نودلز مقلية بالخضار',160,5,24,5],
    ['n_potato_oven','بطاطس بالفرن بالأعشاب',110,2.5,22,2],
    ['n_potato_cumin','بطاطس مسلوقة بالكمون',90,2,20,0.3],
    ['n_potato_stuffed','بطاطس محشية جبنة',140,5,19,5],
    ['n_potato_wedges','بطاطس ودجز مخبوزة',130,2.5,24,3],
    ['n_potato_tomato','طاجن بطاطس بالصلصة',100,2,17,3],
    ['n_bulgur_veg','برغل بالخضار',95,3,19,1],
    ['n_bulgur_tom','برغل بالطماطم',100,3,20,1.5],
    ['n_freekeh_chk','فريكة بالدجاج',140,10,18,3],
    ['n_freekeh_veg','فريكة بالخضار',115,4,22,1.5],
    ['n_corn_bread','عيش ذرة',210,6,42,2],
    ['n_qamh_boiled','قمح مسلوق',110,4,23,0.8],
    ['n_barley','شعير مطبوخ',123,2.3,28,0.4],
    ['n_lentil_pasta','مكرونة عدس',150,10,25,1],
    ['n_koshari_full','كشري بالدقة والصلصة',170,5.5,30,3.5],
    ['n_mahshi_mix','محشي مشكل',150,3,22,5.5],
    ['n_mahshi_batengan','محشي باذنجان',140,3,18,6],
    ['n_mahshi_tomato','محشي طماطم',110,2.5,17,3.5],
    ['n_wara_sabanekh','ورق سبانخ بالرز',120,3,18,3.5],
    ['n_koshary_tabak','طبق كشري خفيف بدون شطة',150,5,28,2.5],
    ['n_roz_haamer','رز بالكبدة والقوانص',185,10,22,6],
    ['n_roz_bel_khalta','رز بالخلطة',200,9,24,7],
    ['n_fatta_chk','فتة بالفراخ',190,12,22,6],
    ['n_fatta_shawerma','فتة شاورما',220,13,22,9],
    ['n_fatta_hummus','فتة حمص',170,6,22,6],
    ['n_fatta_eggplant','فتة باذنجان',140,4,17,6],
    ['n_kharouf','فخدة ضاني بالرز',230,13,22,10],
    ['n_sinia_fish','صينية سمك بالخضار',130,15,8,4],
    ['n_sinia_kofta','صينية كفتة بالبطاطس',200,12,14,11],
    ['n_sinia_chk','صينية فراخ بالخضار',150,14,10,6],
    ['n_sinia_potato_mince','صينية بطاطس باللحمة المفرومة',170,10,14,8],
    ['n_kobeba','كبيبة',230,10,22,11],
    ['n_tabbit','طاجن عكاوي',215,12,3,17],
    ['n_tagen_bamia_lamb','طاجن بامية بالضاني',120,9,7,6],
    ['n_tagen_molo','طاجن ملوخية بالفراخ',90,9,5,4],
    ['n_tagen_eggplant','طاجن باذنجان باللحمة',130,8,7,8],
    ['n_tagen_veg','طاجن خضار مشكل',70,3,10,2],
    ['n_tagen_peas','طاجن بسلة باللحمة',125,9,10,5],
    ['n_tagen_fasolia','طاجن فاصوليا خضراء باللحمة',115,8,8,5],
    ['n_tagen_cauli','طاجن قرنبيط بالفرن',85,4,8,4],
    ['n_tagen_macaroni','طاجن مكرونة بالبشاميل',190,8,22,8],
    ['n_tagen_kofta','طاجن كفتة بالطماطم',155,11,6,10],
    ['n_tagen_lamb_onion','طاجن ضاني بالبصل',190,14,6,12]
  ],2);
  /* خضار وسلطات وسايد */
  block(['lC','dC'],[
    ['n_sal_tuna','سلطة تونة بالذرة',110,12,6,4],
    ['n_sal_chicken','سلطة فراخ مشوية',110,14,4,4],
    ['n_sal_caesar','سلطة سيزر خفيفة',120,7,6,8],
    ['n_sal_quinoa','سلطة كينوا',120,4,17,4],
    ['n_sal_lentil','سلطة عدس',110,6,16,2.5],
    ['n_sal_chickpea','سلطة حمص',140,7,20,4],
    ['n_sal_beet','سلطة بنجر',70,2,12,2],
    ['n_sal_carrot','سلطة جزر بالليمون',50,1,10,1.5],
    ['n_sal_tomato_cuc','سلطة خيار وطماطم',20,0.9,4,0.2],
    ['n_sal_yogurt','سلطة زبادي بالخيار',50,3,5,2],
    ['n_sal_avocado','سلطة أفوكادو',150,2,8,13],
    ['n_sal_cabbage','سلطة كرنب بالليمون',40,1.3,7,1],
    ['n_sal_rocket','سلطة جرجير بالطماطم',35,2,4,1.5],
    ['n_sal_corn','سلطة ذرة',110,3,20,2],
    ['n_sal_coleslaw','كول سلو',130,1,10,10],
    ['n_sal_baladi','سلطة بلدي',45,1,6,2],
    ['n_sal_eggplant','سلطة باذنجان مشوي',75,1.5,8,4.5],
    ['n_sal_pasta','سلطة مكرونة',150,5,22,5],
    ['n_sal_potato','سلطة بطاطس',110,2,16,4],
    ['n_sal_fruit','سلطة فواكه بالزبادي',80,2,16,1],
    ['n_sal_bean','سلطة فاصوليا بيضاء',110,6,16,2.5],
    ['n_sal_greek_chick','سلطة يونانية بالفراخ',120,13,5,5],
    ['n_veg_grilled','خضار مشوي مشكل',65,2,9,2.5],
    ['n_veg_steamed','خضار مسلوق مشكل',40,2.5,7,0.3],
    ['n_veg_sauteed','خضار سوتيه',75,2.5,8,4],
    ['n_veg_roasted','خضار محمر بالفرن',80,2,11,3.5],
    ['n_green_beans_oil','فاصوليا خضراء بالزيت',90,2.5,9,5],
    ['n_zucchini_grill','كوسة مشوية',35,1.5,5,1.2],
    ['n_zucchini_tom','كوسة بالصلصة',55,1.5,8,2],
    ['n_cauli_roast','قرنبيط محمر',70,3,8,3],
    ['n_broc_garlic','بروكلي بالثوم',60,3,7,2.5],
    ['n_carrot_peas','بسلة وجزر مسلوق',60,3,10,0.5],
    ['n_spinach_garlic','سبانخ بالثوم',60,3.2,4,4],
    ['n_spinach_rice','سبانخ بالرز',110,4,15,3.5],
    ['n_cabbage_steamed','كرنب مسلوق',30,1.5,6,0.2],
    ['n_eggplant_tom','باذنجان بالصلصة',85,1.5,9,5],
    ['n_eggplant_fried','باذنجان مقلي',210,1.5,9,19],
    ['n_eggplant_pickle','باذنجان مخلل',65,1,8,3.5],
    ['n_peppers_grill','فلفل مشوي',50,1.5,8,2],
    ['n_peppers_stuffed_chk','فلفل محشي فراخ',120,12,8,4.5],
    ['n_mushroom_sauteed','مشروم سوتيه',60,3.5,4,3.5],
    ['n_asparagus','هليون مشوي',30,2.5,4,0.8],
    ['n_artichoke_oil','خرشوف بالزيت',75,2.5,8,4],
    ['n_peas_rice','بسلة بالرز',130,4.5,23,2],
    ['n_pumpkin_roast','قرع عسلي بالفرن',50,1,12,0.4],
    ['n_okra_fried','بامية مقلية',90,2.5,9,5],
    ['n_okra_oven','بامية بالفرن',55,2.5,8,1.5],
    ['n_molokhia_chk','ملوخية بالفراخ',80,8,5,3],
    ['n_molokhia_shrimp','ملوخية بالجمبري',75,7,5,2.5],
    ['n_hummus_shawerma','حمص بالشاورما',210,13,14,11],
    ['n_mutabbal','متبل',110,2.5,7,8],
    ['n_baladi_salad_tahini','سلطة طحينة بالجرجير',120,3.5,6,9],
    ['n_labneh_cucumber','لبنة بالخيار',90,5,5,5.5],
    ['n_tzatziki','تزاتزيكي',65,3,4,4],
    ['n_raita','رايتا',55,3,5,2.5]
  ],2);
  /* شوربة */
  block(['lC','dC'],[
    ['n_soup_chk','شوربة فراخ بالخضار',45,5,3,1.2],
    ['n_soup_tomato','شوربة طماطم',45,1.2,8,1],
    ['n_soup_pumpkin','شوربة قرع',40,1,8,1],
    ['n_soup_mush','شوربة مشروم',50,2,6,2],
    ['n_soup_broc','شوربة بروكلي',45,3,5,1.5],
    ['n_soup_chickpea','شوربة حمص',80,4,11,2],
    ['n_soup_beef','شوربة لحمة',55,6,3,2],
    ['n_soup_freekeh','شوربة فريك',70,4,10,1.5],
    ['n_soup_fish','شوربة سمك',60,7,4,1.5],
    ['n_soup_shrimp','شوربة جمبري',55,7,3,1.5],
    ['n_soup_orzo','شوربة لسان عصفور',65,3,11,1],
    ['n_soup_oats','شوربة شوفان',60,2.5,10,1.2],
    ['n_soup_potato','شوربة بطاطس',60,1.5,10,1.5],
    ['n_soup_corn','شوربة ذرة',70,2,12,1.5],
    ['n_soup_bean','شوربة فاصوليا',75,4,12,1]
  ],3);
  /* سناكس */
  block(['sP'],[
    ['n_s_boiled_eggs2','بيضتين مسلوقتين',143,12.6,0.7,9.5],
    ['n_s_protein_shake','شيك بروتين بالموز واللبن',110,10,13,2],
    ['n_s_cottage','قريش بالفواكه',85,8,8,2],
    ['n_s_greek_berries','زبادي يوناني بالتوت',80,8,8,1.5],
    ['n_s_tuna_cracker','تونة مع بسكويت صحي',200,18,18,6],
    ['n_s_turkey_roll','رول ديك رومي بالجبنة',140,16,2,7],
    ['n_s_cheese_stick','أصابع جبنة مشكلة',260,20,2,19],
    ['n_s_edamame2','حمص مقرمش مشوي',380,19,60,6],
    ['n_s_jerky','بيف جيركي',410,33,11,26],
    ['n_s_protein_pudding','بودنج بروتين',90,9,10,1.5],
    ['n_s_milk_choco','حليب بالشوكولاتة قليل الدسم',70,3.5,11,1.5],
    ['n_s_kefir_fruit','كفير بالفواكه',65,3.5,9,1.5]
  ]);
  block(['sC'],[
    ['n_s_rice_cake','كعك الرز المنفوخ',380,8,80,3],
    ['n_s_date_nut','تمر محشي لوز',300,4,60,6],
    ['n_s_banana_pb','موز بزبدة الفول السوداني',160,4,24,6],
    ['n_s_apple_pb','تفاح بزبدة اللوز',120,3,16,6],
    ['n_s_granola_bar','لوح جرانولا',420,8,64,14],
    ['n_s_popcorn','فشار بدون زبدة',387,13,78,4.5],
    ['n_s_popcorn_light','فشار بالفرن',380,12,74,5],
    ['n_s_dried_mango','مانجو مجففة',319,2.5,78,1],
    ['n_s_raisin_nut','زبيب ولوز',420,9,52,20],
    ['n_s_trail','ترايل ميكس',462,13,45,29],
    ['n_s_fruit_smoothie','سموثي فواكه',65,1,15,0.5],
    ['n_s_berry_smoothie','سموثي توت',70,2,14,1],
    ['n_s_banana_oat','سموثي موز وشوفان',95,4,17,1.5],
    ['n_s_avocado_toast','توست أفوكادو',220,5,22,13],
    ['n_s_hummus_veg','حمص مع خضار',120,5,13,5],
    ['n_s_carrot_sticks','أصابع جزر وخيار',25,0.8,5,0.2],
    ['n_s_coconut_water','ماء جوز هند',19,0.7,3.7,0.2],
    ['n_s_tamar_hindi','تمر هندي مشروب',55,0.5,13,0],
    ['n_s_cherry_juice','عصير كرز',50,0.5,12,0.2],
    ['n_s_pomegranate_juice','عصير رمان',54,0.2,13,0.3],
    ['n_s_carrot_juice','عصير جزر',40,0.9,9,0.2],
    ['n_s_beet_juice','عصير بنجر',45,1,10,0.2],
    ['n_s_green_juice','عصير أخضر',35,1,7,0.3],
    ['n_s_watermelon_juice','عصير بطيخ',32,0.5,8,0.1],
    ['n_s_apple_juice','عصير تفاح',46,0.1,11,0.1],
    ['n_s_lemon_mint','ليمون بالنعناع',35,0.2,9,0],
    ['n_s_hibiscus_ns','كركديه بدون سكر',5,0,1,0],
    ['n_s_green_tea','شاي أخضر',1,0,0,0],
    ['n_s_tea_mint','شاي بالنعناع',2,0,0.4,0],
    ['n_s_coffee_black','قهوة سادة',2,0.3,0,0],
    ['n_s_anise','ينسون',2,0,0.4,0],
    ['n_s_chamomile','بابونج',2,0,0.4,0],
    ['n_s_ginger_honey','جنزبيل بالعسل',30,0,8,0]
  ],3);
  /* حلويات شرقية وغربية (للبحث والسناك) */
  block(['sC'],[
    ['n_d_rolls_kunafa','كنافة بالقشطة',320,5,38,17],
    ['n_d_atayef_nuts','قطايف بالمكسرات',360,6,42,19],
    ['n_d_ghorayeba','غريبة',470,6,55,25],
    ['n_d_petit_four','بيتي فور',430,5,58,20],
    ['n_d_sweet_rice','رز بلبن بالفواكه',140,3.5,25,3],
    ['n_d_mahalabia_nuts','مهلبية بالمكسرات',150,4,20,6],
    ['n_d_osmalia','عثمالية',390,5,52,19],
    ['n_d_halawet_gebn','حلاوة الجبن',250,6,38,8],
    ['n_d_luqaimat','لقيمات خليجية',380,5,52,17],
    ['n_d_aseeda','عصيدة',190,3,34,5],
    ['n_d_madrouba','مضروبة',180,10,17,8],
    ['n_d_ma3rouk','معروك',320,6,56,8],
    ['n_d_kleicha','كليجا',420,6,58,19],
    ['n_d_halva_semolina','حلوى السميد',300,4,48,10],
    ['n_d_revani','ريفاني',350,5,55,12],
    ['n_d_lokum','لوكوم',325,0.5,80,0],
    ['n_d_gullac','جلاش بالحليب',220,5,32,8],
    ['n_d_sutlac','سوتلاج',130,3.5,22,3],
    ['n_d_tulumba','طولومبا',390,4,52,19],
    ['n_d_cheese_cake','تشيز كيك',321,6,26,22],
    ['n_d_brownie','براوني',420,5,50,23],
    ['n_d_pudding','بودنج الشوكولاتة',130,3,22,3.5],
    ['n_d_crepe_honey','كريب بالعسل',210,5,34,6],
    ['n_d_jelly','جيلي',62,1.5,14,0],
    ['n_d_choc_bar_dark','قطعة شوكولاتة داكنة صغيرة',546,5,46,35]
  ],3);
  /* أطباق عالمية مناسبة للجيم */
  block(['lP','dP'],[
    ['n_g_poke','بوكي بول سلمون',150,9,17,5],
    ['n_g_burrito_bowl','بول فراخ بالأرز والفاصوليا',140,11,17,3],
    ['n_g_quinoa_chk','كينوا بالدجاج',150,13,15,4],
    ['n_g_egg_fried_rice','رز مقلي بالبيض',170,6,28,4],
    ['n_g_stirfry_beef','لحمة مقلية بالخضار (ستير فراي)',150,13,8,7],
    ['n_g_stirfry_chk','فراخ ستير فراي',130,14,7,5],
    ['n_g_satay','ساتاي فراخ',190,23,6,8],
    ['n_g_fajita','فاهيتا فراخ',150,17,8,5],
    ['n_g_shawarma_bowl','بول شاورما فراخ بالسلطة',140,15,8,5],
    ['n_g_souvlaki','سوفلاكي فراخ',160,22,2,7],
    ['n_g_gyro','جيرو لحم',215,14,5,15],
    ['n_g_falafel_wrap','لفة فلافل بالخضار',240,9,30,9],
    ['n_g_chk_wrap_wh','راب فراخ بقمح كامل',180,14,22,4.5],
    ['n_g_tuna_wrap','راب تونة',170,12,22,4],
    ['n_g_turkey_sand','ساندوتش ديك رومي',175,13,22,4],
    ['n_g_egg_sand','ساندوتش بيض',210,11,22,9],
    ['n_g_liver_sand','ساندوتش كبدة إسكندراني',235,13,24,9],
    ['n_g_halloumi_sand','ساندوتش حلوم',280,12,28,13],
    ['n_g_burger_chk','برجر فراخ مشوي',190,22,8,7],
    ['n_g_burger_turkey','برجر ديك رومي',175,21,5,8],
    ['n_g_meatballs','كرات لحم بالصلصة',180,14,8,10],
    ['n_g_chk_meatballs','كرات فراخ بالفرن',150,18,5,6],
    ['n_g_fish_tacos','تاكو سمك',160,11,18,5],
    ['n_g_ramen_lt','رامن بالدجاج',110,7,14,3],
    ['n_g_dumplings','دمبلنج بالدجاج',190,10,24,6],
    ['n_g_sushi_roll_tuna','سوشي رول تونة',145,6,25,2],
    ['n_g_sushi_veg','سوشي خضار',120,3,25,0.8],
    ['n_g_ratatouille','راتاتوي',55,1.5,8,2.2],
    ['n_g_shakshuka_feta','شكشوكة بالفيتا',150,10,5,10],
    ['n_g_chili','تشيلي كون كارني',130,10,12,5],
    ['n_g_dal','دال عدس هندي',105,6,15,3],
    ['n_g_chana_masala','شانا ماسالا',140,7,20,4],
    ['n_g_butter_chk','باتر تشيكن خفيف',165,15,6,9],
    ['n_g_biryani','برياني دجاج',165,9,23,4.5],
    ['n_g_tofu_stir','توفو ستير فراي',120,9,6,7],
    ['n_g_tempeh','تمبيه مشوي',193,19,9,11],
    ['n_g_seitan','سيتان',140,25,6,2],
    ['n_g_greek_yog_bowl','بول زبادي يوناني بالمكسرات والعسل',150,9,15,6],
    ['n_g_chickpea_curry','كاري حمص',130,6,19,3.5],
    ['n_g_lentil_stew','يخنة عدس بالخضار',100,6,16,1.5]
  ],3);
})();

;
/* v50-meals-1000.js — wave 2: raises the food database to 1000 unique dishes and deepens every
   plan pool (breakfast / lunch / dinner / snack × protein / carb) so the "غيّر" swap always has
   a real alternative. Values per 100 g (cooked/ready), approximate. Rows whose name already
   exists are skipped, so the database never holds a duplicate name. */
(function(){
  'use strict';
  if(typeof F==='undefined'||typeof S==='undefined'||typeof add!=='function')return;
  function nm(x){return x.replace(/\s*\(.*?\)/g,'').replace(/\s+/g,' ').trim();}
  var seen={}; Object.keys(F).forEach(function(k){seen[nm(F[k].n)]=1;});
  function block(pools,rows){
    rows.forEach(function(r){
      var n=nm(r[1]); if(F[r[0]]||seen[n])return;
      add(r[0],r[1],r[2],r[3],r[4],r[5]); seen[n]=1;
      pools.forEach(function(p){var m=p.charAt(0),t=p.charAt(1); if(S[m]&&S[m][t]&&S[m][t].indexOf(r[0])<0)S[m][t].push(r[0]);});
    });
  }

  /* ---------- أجبان وألبان (فطار وسناك) ---------- */
  block(['bP','sP'],[
    ['d2_qareesh_cuc','جبنة قريش بالخيار والنعناع',85,11,3,2.5],
    ['d2_qareesh_pep','جبنة قريش بالفلفل الأسود',98,13,2,4],
    ['d2_white_olive','جبنة بيضاء بالزيتون',240,14,2,20],
    ['d2_cheddar_lt','جبنة شيدر قليلة الدسم',260,27,2,16],
    ['d2_gouda_smoke','جبنة جودة مدخنة',330,24,2,26],
    ['d2_brami','جبنة براميلي',300,20,2,24],
    ['d2_blue_lt','جبنة زرقاء لايت',280,20,2,22],
    ['d2_feta_lt','جبنة فيتا لايت',220,15,2,17],
    ['d2_ricotta_honey','ريكوتا بالعسل',180,9,14,9],
    ['d2_cottage','جبنة كوتيدج',98,11,3,4],
    ['d2_rass','جبنة راس مسنة',380,26,2,30],
    ['d2_provolone','جبنة بروفولوني',350,26,2,27],
    ['d2_mozz_lt','موتزاريلا لايت',250,24,3,15],
    ['d2_haloum_zaatar','جبنة حلوم بالزعتر',320,22,3,25],
    ['d2_labneh_olive','لبنة بالزيتون',175,8,5,14],
    ['d2_yog_honey','زبادي يوناني بالعسل',120,8,14,3],
    ['d2_yog_baladi','زبادي بلدي',60,3.5,4.5,3.2],
    ['d2_yog_cuc','زبادي بالخيار والنعناع',55,3.5,4,2.5],
    ['d2_yog_fruit','زبادي بالفواكه قليل السكر',75,4,11,1.5],
    ['d2_skyr_straw','سكير بالفراولة',70,10,6,0.3],
    ['d2_quark','كوارك',70,12,4,0.5],
    ['d2_cream_garlic','جبنة كريمي بالثوم',250,5,5,24],
    ['d2_cheese_spread','جبنة سائلة قليلة الدسم',150,10,6,9],
    ['d2_milk_cold','لبن بارد كامل الدسم',64,3.3,4.7,3.6],
    ['d2_buttermilk','لبن خض',40,3.3,4.8,1]
  ]);

  /* ---------- بيض ومصنعات فطار ---------- */
  block(['bP'],[
    ['e2_omelet_spinach','أومليت بالسبانخ',130,10,3,9],
    ['e2_omelet_cheese_tom','أومليت بالجبنة والطماطم',160,12,3,11],
    ['e2_fried_butter','بيض مقلي بالزبدة',200,13,1,16],
    ['e2_onion_pepper','بيض بالبصل والفلفل',140,9,5,9],
    ['e2_romi','بيض بالجبنة الرومي',190,13,1,15],
    ['e2_basturma_tom','بيض بالبسطرمة والطماطم',150,12,3,10],
    ['e2_tuna_cottage','تونة بالجبنة القريش',120,16,2,5],
    ['e2_salmon_smoked','سلمون مدخن',180,22,0,10],
    ['e2_sausage_grill','سجق بلدي مشوي',290,17,2,24],
    ['e2_sausage_tom','سجق بالطماطم',210,14,5,15],
    ['e2_turkey_slices','شرائح ديك رومي مدخن',110,18,2,3],
    ['e2_chk_boiled','صدر فراخ مسلوق',150,28,0,4],
    ['e2_luncheon_chk','لانشون فراخ',200,14,3,15],
    ['e2_hotdog','هوت دوج لحم',290,12,3,26],
    ['e2_egg_onion','بيض بالبصل الأخضر',135,9,3,10],
    ['e2_ajja_zucchini','عجة بالكوسة',120,8,5,8],
    ['e2_shakshuka_cheese','شكشوكة بالجبنة',130,9,5,9],
    ['e2_shakshuka_basturma','شكشوكة بالبسطرمة',145,11,4,10],
    ['e2_egg_hard','بيض مسلوق جامد',155,13,1.1,11],
    ['e2_egg_white_cup','بياض بيض مبستر',52,11,0.7,0.2],
    ['e2_egg_tomato_onion','بيض بالطماطم والبصل',125,8,5,8]
  ]);

  /* ---------- فول وطعمية ---------- */
  block(['bC','lP'],[
    ['f2_garlic_lemon','فول بالثوم والليمون',115,8,14,3],
    ['f2_green_chili','فول بالشطة الخضراء',120,8,14,3.5],
    ['f2_oliveoil','فول بزيت الزيتون',135,8,14,5],
    ['f2_green_pepper','فول بالفلفل الأخضر',118,8,14,3.2],
    ['f2_madshush','فول مدشوش',105,7,15,2],
    ['f2_nabet','فول نابت',95,8,12,1.5],
    ['f2_tameya_sesame','طعمية بالسمسم',280,12,24,15],
    ['f2_falafel_hummus','فلافل بالحمص',250,12,26,11],
    ['f2_hummus_bowl','حمص بالطحينة طبق',180,8,16,10],
    ['f2_lupin','ترمس مملح',120,12,10,3],
    ['f2_bean_stew','فاصوليا بيضاء بالصلصة',120,7,17,3],
    ['f2_lentil_ragout','عدس بالصلصة',110,7,16,2]
  ]);

  /* ---------- عيش وحبوب فطار ---------- */
  block(['bC'],[
    ['g2_toast_whole','توست قمح كامل',245,10,43,3.5],
    ['g2_toast_cinnamon','توست سينامون',290,8,50,7],
    ['g2_bread_oats','خبز شوفان',255,9,42,6],
    ['g2_bread_flax','خبز بالكتان',250,9,38,7],
    ['g2_bread_seeds','خبز بالبذور',265,10,40,8],
    ['g2_crackers_ww','كراكر قمح كامل',400,10,70,9],
    ['g2_fino_brown','فينو أسمر',260,9,48,3],
    ['g2_samoon_iraqi','صمون عراقي',270,9,52,2.5],
    ['g2_tortilla','خبز تورتيلا',300,8,50,7],
    ['g2_nan','خبز نان',290,9,50,6],
    ['g2_saj','عيش صاج',265,9,50,3],
    ['g2_mishaltet_cheese','فطير مشلتت بالجبنة',310,12,35,14],
    ['g2_pancake_oats_mini','ميني بان كيك شوفان',220,7,36,6],
    ['g2_belila','بليلة',110,4,20,2],
    ['g2_harissa_wheat','هريسة قمح',130,4,26,1.5],
    ['g2_salig_milk','سليق باللبن',150,6,20,5],
    ['g2_oats_honey_cin','شوفان بالعسل والقرفة',150,5,26,3],
    ['g2_oats_apple','شوفان بالتفاح والقرفة',120,4,22,2],
    ['g2_oats_cocoa','شوفان بالكاكاو',145,5,24,3.5],
    ['g2_oats_seeds','شوفان بالبذور',165,6,24,5.5],
    ['g2_ricecake','كيك الأرز',380,8,80,3],
    ['g2_graham','جراهام كراكر',420,8,72,12],
    ['g2_biscuit_oats','بسكويت شوفان',450,8,65,18],
    ['g2_jam_apricot','مربى مشمش',250,0.4,62,0.1],
    ['g2_jam_straw','مربى فراولة',250,0.4,62,0.1],
    ['g2_honey_white','عسل أبيض',305,0.3,82,0],
    ['g2_dibs_roman','دبس رمان',280,0.5,68,0.2],
    ['g2_tahini_honey','عسل بالطحينة',400,8,45,22],
    ['g2_hallabessa','حلة بسة',380,6,78,5],
    ['g2_bread_bran','خبز بالردة',240,9,44,3]
  ]);

  /* ---------- فراخ (غدا وعشا) ---------- */
  block(['lP','dP'],[
    ['c2_tandoori','فراخ تندوري',180,25,3,7],
    ['c2_paprika','فراخ بابريكا مشوية',175,25,2,7],
    ['c2_herb_roast','فراخ مشوية بالأعشاب',190,26,1,9],
    ['c2_garlic_butter','فراخ بالزبدة والثوم',215,25,1,12],
    ['c2_lemon_thigh','أوراك بالليمون والأعشاب',205,24,1,12],
    ['c2_bbq','فراخ باربكيو',190,24,6,7],
    ['c2_honey_mustard','فراخ بالعسل والخردل',185,24,5,7],
    ['c2_curry_light','فراخ كاري خفيف',150,18,6,6],
    ['c2_spanish','فراخ إسباني بالبصل والفلفل',140,19,5,5],
    ['c2_cacciatore','فراخ كاتشياتوري',135,18,5,4.5],
    ['c2_parmesan','فراخ بارميزان بالفرن',200,24,6,9],
    ['c2_schnitzel_baked','شنيتزل فراخ بالفرن',190,22,12,6],
    ['c2_nuggets_baked','ناجتس فراخ بالفرن',200,16,14,9],
    ['c2_meatball_tom','كرات فراخ بصلصة الطماطم',130,16,5,5],
    ['c2_shawarma_plate','شاورما فراخ طبق بدون خبز',175,22,3,8],
    ['c2_tikka_masala','فراخ تكا ماسالا',150,16,6,7],
    ['c2_mandi_chk','مندي فراخ',175,18,14,6],
    ['c2_molokhia_chk','ملوخية بالفراخ',95,9,5,4],
    ['c2_bamia_chk','بامية بالفراخ',105,10,6,4],
    ['c2_peas_chk','بسلة بالفراخ',130,12,12,3.5],
    ['c2_green_bean_chk','فاصوليا خضراء بالفراخ',110,11,7,4],
    ['c2_potato_chk','فراخ بالبطاطس بالفرن',150,15,10,5],
    ['c2_mushroom_cream','فراخ بالكريمة والمشروم',170,17,4,10],
    ['c2_yakitori','ياكيتوري',190,24,4,8],
    ['c2_katsu_baked','كاتسو فراخ بالفرن',210,18,14,9],
    ['c2_wings_bbq','أجنحة باربكيو',230,27,3,12],
    ['c2_drumstick_baked','دبابيس فراخ بالفرن',195,25,0.5,10],
    ['c2_whole_roast','فراخ مشوية كاملة',190,25,0,10],
    ['c2_liver_onion','كبدة فراخ بالبصل',150,20,4,6],
    ['c2_gizzard_stew','قوانص بالصلصة',140,19,4,5],
    ['c2_hearts','قلوب فراخ مشوية',155,22,1,7],
    ['c2_boiled_meat','فراخ مسلوقة بالمرق',145,24,1,5],
    ['c2_pulled','فراخ مفتتة مدخنة',165,24,2,6],
    ['c2_skewer_veg','أسياخ فراخ بالخضار',130,19,4,4],
    ['c2_cheese_baked','فراخ بالجبنة بالفرن',195,25,2,10],
    ['c2_broccoli','فراخ بالبروكلي',125,17,4,4],
    ['c2_cashew','فراخ بالكاجو',190,20,8,9],
    ['c2_almond','فراخ باللوز',185,20,6,9],
    ['c2_olive','فراخ بالزيتون',165,22,2,8],
    ['c2_zaatar','فراخ بالزعتر',175,25,1,8],
    ['c2_sumac','فراخ بالسماق والبصل',170,24,3,7],
    ['c2_lemon_oregano','فراخ بالأوريغانو والليمون',180,26,1,8]
  ]);

  /* ---------- لحوم (غدا وعشا) ---------- */
  block(['lP','dP'],[
    ['b2_entrecote','ستيك إنتركوته',250,26,0,16],
    ['b2_minute_steak','ستيك دقيقة',210,27,1,11],
    ['b2_roast_beef','روست بيف',200,28,1,9],
    ['b2_pot_roast','لحمة مطهية بالمرق',215,27,1,12],
    ['b2_beef_stew','يخنة لحم بالخضار',130,12,6,6],
    ['b2_goulash','جولاش لحم',150,14,5,8],
    ['b2_stroganoff','ستروجانوف لحم خفيف',170,15,6,9],
    ['b2_kofta_grill','كفتة مشوية بالفحم',240,20,3,17],
    ['b2_kofta_tahini','كفتة بالطحينة بالفرن',230,18,5,16],
    ['b2_kofta_egg','كفتة بالبيض بالفرن',200,18,3,13],
    ['b2_liver_butter','كبدة بالزبدة',200,22,3,11],
    ['b2_lamb_chops','ريش ضاني مشوية',280,24,0,21],
    ['b2_lamb_leg','فخذ ضاني بالفرن',230,26,0,14],
    ['b2_lamb_shank','موزة ضاني مطهية',215,27,1,11],
    ['b2_lamb_kofta','كفتة ضاني مشوية',265,19,3,20],
    ['b2_oxtail','عكاوي مطهية',190,24,2,9],
    ['b2_burger_patty','قرص برجر لحم مشوي',230,25,0,14],
    ['b2_sausage_beef','سجق لحم بالفرن',280,16,2,23],
    ['b2_beef_broccoli','لحم بالبروكلي',140,15,4,7],
    ['b2_beef_pepper','لحم بالفلفل الألوان',160,16,5,8],
    ['b2_beef_onion','لحم بالبصل',175,17,4,10],
    ['b2_beef_peas','بسلة باللحمة',145,12,11,6],
    ['b2_beef_potato_tray','صينية بطاطس باللحمة',165,13,11,8],
    ['b2_beef_macaroni','مكرونة باللحمة المفرومة',175,10,20,6],
    ['b2_beef_rice_tray','رز باللحمة بالفرن',180,11,22,5],
    ['b2_beef_eggplant','باذنجان باللحمة المفرومة',150,10,7,9],
    ['b2_beef_zucchini','كوسة باللحمة المفرومة',120,11,5,6],
    ['b2_kibbeh_labanieh','كبة لبنية',170,11,15,8],
    ['b2_shish_barak','شيش برك',190,11,18,9],
    ['b2_molokhia_meat','ملوخية باللحمة',105,10,5,5],
    ['b2_liver_tagen','طاجن كبدة',160,20,5,7],
    ['b2_beef_green_bean','فاصوليا خضراء باللحمة',120,12,7,5],
    ['b2_beef_carrot','جزر باللحمة',115,11,8,4.5],
    ['b2_meat_pie','لحمة بعجين',270,12,28,12],
    ['b2_lamb_mandi','لحم مندي بالفرن',200,22,6,10],
    ['b2_beef_curry','كاري لحم',145,14,6,7],
    ['b2_beef_cabbage','كرنب باللحمة المفرومة',110,9,7,5],
    ['b2_meatballs_soup','كرات لحم بالشوربة',120,12,4,6]
  ]);
  /* ---------- سمك ومأكولات بحرية ---------- */
  block(['lP','dP'],[
    ['s2_hake','هيك فيليه مشوي',95,20,0,1.5],
    ['s2_cod','كود بالفرن',105,22,0,1.2],
    ['s2_salmon_teriyaki','سلمون تيرياكي',200,20,6,10],
    ['s2_shrimp_garlic','جمبري بالثوم والليمون',120,20,2,3],
    ['s2_shrimp_crispy','جمبري مقرمش بالفرن',190,15,14,8],
    ['s2_calamari_fried','كاليماري مقلي',175,15,8,9],
    ['s2_octopus_grill','أخطبوط مشوي',165,25,2,6],
    ['s2_mussels','بلح البحر مطهو',145,20,4,4],
    ['s2_clams','محار مطهو',140,22,3,3],
    ['s2_anchovy','أنشوجة مملحة',210,29,0,10],
    ['s2_fish_curry','سمك كاري',140,16,5,6],
    ['s2_fish_tagine','طاجن سمك بالخضار',115,14,5,4],
    ['s2_fish_fingers','أصابع سمك بالفرن',200,14,16,9],
    ['s2_fish_cake','أقراص سمك',185,14,12,9],
    ['s2_shrimp_skewer','أسياخ جمبري مشوي',115,21,1,2.5],
    ['s2_fish_kofta','كفتة سمك مشوية',160,17,6,7],
    ['s2_tuna_water','تونة في الماء',110,24,0,1],
    ['s2_sardine_tom','سردين معلب بالطماطم',180,21,2,10],
    ['s2_salmon_sashimi','سلمون نيء ساشيمي',180,20,0,11],
    ['s2_tilapia_fillet','فيليه بلطي مشوي',105,22,0,2],
    ['s2_bouri_fillet','فيليه بوري مشوي',130,20,0,5],
    ['s2_sole','سمك موسى مشوي',95,19,0,2],
    ['s2_bouri_rada','بوري بالردة',160,20,6,6],
    ['s2_shrimp_curry','جمبري بالكاري',125,18,5,4],
    ['s2_shrimp_butter','جمبري بالزبدة',150,19,1,8],
    ['s2_fish_lemon_zaatar','سمك بالفرن بالليمون والزعتر',125,21,1,4],
    ['s2_prawns_garlic','روبيان بالثوم',130,20,2,5],
    ['s2_tuna_mayo_light','تونة بالمايونيز خفيف',180,18,2,11],
    ['s2_shrimp_salad','سلطة جمبري',110,15,5,3],
    ['s2_fish_fried_rada','سمك مقلي بالردة',215,19,8,12],
    ['s2_herring_grill','رنجة مشوية',190,22,0,11],
    ['s2_melouha','ملوحة سمك',200,30,0,8],
    ['s2_squid_fried','سبيط مقلي',180,15,9,9],
    ['s2_squid_lemon','سبيط مشوي بالليمون',110,19,2,3],
    ['s2_shrimp_tomato','جمبري بالطماطم',115,17,5,3],
    ['s2_white_fish_cream','سمك أبيض بالكريمة',145,16,4,7],
    ['s2_salmon_oven','فيليه سلمون بالفرن',205,20,1,13],
    ['s2_tuna_sesame','تونة مشوية بالسمسم',175,23,2,8],
    ['s2_fish_ball_soup','كرات سمك بالشوربة',105,13,5,3],
    ['s2_lobster','استاكوزا مطهوة',110,21,1,2]
  ]);

  /* ---------- نشويات وأرز ومكرونة ---------- */
  block(['lC','dC'],[
    ['r2_bulgur_veg','برغل بالخضار',120,3.5,22,2],
    ['r2_freekeh_chk','فريكة بالفراخ',140,7,22,3],
    ['r2_quinoa_veg','كينوا بالخضار',130,4.5,22,3],
    ['r2_brown_rice_veg','رز بني بالخضار',140,3,28,2],
    ['r2_pasta_white','مكرونة بالصلصة البيضاء خفيفة',160,5,25,5],
    ['r2_pasta_baked','مكرونة بالفرن بالجبنة',190,8,24,7],
    ['r2_noodles_veg','نودلز بالخضار',130,4,24,2.5],
    ['r2_potato_skin','بطاطس مسلوقة بالقشر',87,2,20,0.1],
    ['r2_mash_light','بطاطس مهروسة خفيفة',100,2,17,2.5],
    ['r2_sweet_fries','أصابع بطاطا حلوة بالفرن',120,1.6,24,2.5],
    ['r2_rice_saffron','رز بالزعفران',135,2.7,28,1],
    ['r2_rice_beans','رز بالفاصوليا',145,5,28,1.5],
    ['r2_bulgur_vermicelli','برغل بالشعرية',125,3.5,25,1.5],
    ['r2_millet','دخن مطبوخ',119,3.5,23,1],
    ['r2_oats_savory','شوفان مالح بالخضار',110,4,18,2.5],
    ['r2_pita_chips','رقائق عيش بالفرن',330,9,60,6],
    ['r2_corn_can','ذرة حلوة معلبة',85,2.5,17,1],
    ['r2_peas_boiled','بسلة مسلوقة',84,5.4,14,0.4],
    ['r2_white_beans_can','فاصوليا بيضاء معلبة',110,7,19,0.5],
    ['r2_chickpeas_can','حمص معلبة',120,6,20,2],
    ['r2_peas_rice','بسلة بالرز',130,5,24,2],
    ['r2_croutons','مكعبات خبز محمص',400,11,72,8],
    ['r2_rice_oliveoil','رز بزيت الزيتون',145,2.5,28,3],
    ['r2_pasta_veg','مكرونة بالخضار',135,4.5,25,2.5],
    ['r2_rice_noodles','نودلز الأرز',110,2,24,0.5],
    ['r2_potato_wedges','بطاطس ودجز بالفرن',130,2.5,22,4],
    ['r2_quinoa_beet','كينوا بالبنجر',125,4,21,2.5],
    ['r2_rice_cumin','رز بالكمون',140,3,28,2],
    ['r2_garlic_bread','خبز بالثوم بالفرن',330,9,45,12],
    ['r2_tortilla_potato','تورتيلا بطاطس إسبانية',165,6,18,8],
    ['r2_polenta','بولنتا',90,2,19,0.5],
    ['r2_semolina','سمولينا مطبوخة',110,3,22,1],
    ['r2_barley_veg','شعير بالخضار',115,3,23,1.5],
    ['r2_lentil_pasta','مكرونة بالعدس',150,7,26,2],
    ['r2_sweet_rice','رز باللبن الحلو',140,4,26,3]
  ]);

  /* ---------- خضار وسلطات ---------- */
  block(['lC','dC'],[
    ['v2_cabbage_lemon','سلطة كرنب بالليمون',60,1.5,8,2.5],
    ['v2_red_bean_salad','سلطة فاصوليا حمراء',120,6,18,2],
    ['v2_couscous_salad','سلطة كسكس',140,4,25,3],
    ['v2_chickpea_salad','سلطة حمص',150,6,20,5],
    ['v2_arugula_cheese','سلطة جرجير بالجبنة',130,6,5,10],
    ['v2_rocca','سلطة روكا',70,2,5,5],
    ['v2_grilled_veg','سلطة خضار مشوية',90,2,10,5],
    ['v2_sweet_potato_salad','سلطة بطاطا حلوة',135,2,24,4],
    ['v2_quinoa_salad','سلطة كينوا',150,5,22,5],
    ['v2_chk_salad','سلطة دجاج مشوي',125,15,5,5],
    ['v2_chk_caesar_light','سلطة دجاج بالخس',120,13,4,6],
    ['v2_steamed_veg','خضار بالبخار',45,2,7,1],
    ['v2_broccoli_lemon','بروكلي بالليمون والثوم',70,4,6,3.5],
    ['v2_cauliflower_oven','قرنبيط بالفرن',95,4,8,5],
    ['v2_zucchini_grill','كوسة مشوية',55,2,5,3],
    ['v2_cabbage_plain','كرنب بالليمون والزيت',65,1.5,8,3],
    ['v2_carrot_honey','جزر بالعسل',70,1,14,1.5],
    ['v2_green_beans_garlic','فاصوليا خضراء بالثوم',70,2.5,7,3.5],
    ['v2_spinach_milk','سبانخ باللبن',85,5,6,4.5],
    ['v2_beet_grill','شمندر مشوي',60,2,12,0.5],
    ['v2_celery_lemon','كرفس بالليمون',35,1,5,1.5],
    ['v2_tomato_grill','طماطم مشوية',40,1.5,6,1],
    ['v2_onion_grill','بصل مشوي',55,1.5,10,1],
    ['v2_mushroom_oven','مشروم بالفرن',80,4,5,5],
    ['v2_leek_oil','كراث بالزيت',90,2,9,5],
    ['v2_red_cabbage_salad','سلطة كرنب أحمر',65,1.5,9,2.5],
    ['v2_pea_salad','سلطة بازلاء',110,5,16,2.5],
    ['v2_pasta_salad','سلطة معكرونة',150,5,24,4],
    ['v2_eggplant_yogurt','باذنجان بالزبادي',85,3,7,5],
    ['v2_cucumber_yogurt','خيار بالزبادي',60,3,5,3],
    ['v2_lentil_salad_bowl','سلطة عدس بالخضار',115,7,16,2.5],
    ['v2_fattoush_light','سلطة خس بالخبز المحمص',95,3,11,4.5],
    ['v2_avocado_corn','سلطة أفوكادو وذرة',140,3,12,9],
    ['v2_green_salad_nuts','سلطة خضراء بالمكسرات',120,3,6,10],
    ['v2_ratatouille_light','خضار مشكلة بالصلصة',75,2,9,3],
    ['v2_okra_tomato','بامية بالطماطم',65,2,9,2],
    ['v2_peppers_stuffed_veg','فلفل محشي خضار',95,3,14,3],
    ['v2_kale_chips','رقائق كيل بالفرن',150,5,12,9],
    ['v2_pumpkin_roast','قرع مشوي بالزعتر',55,1.5,11,1],
    ['v2_turnip_pickled','لفت مخلل',30,1,5,0.3],
    ['v2_artichoke_hearts','قلوب خرشوف بالزيت',85,3,7,5],
    ['v2_veg_soup_thick','خضار مطهوة بالمرق',70,2.5,9,2.5]
  ]);

  /* ---------- شوربات ---------- */
  block(['lC','dC'],[
    ['sp2_celery','شوربة كرفس',45,1.5,6,1.5],
    ['sp2_pumpkin','شوربة قرع',60,1.5,10,2],
    ['sp2_onion','شوربة بصل',55,1.5,7,2.5],
    ['sp2_chk_noodle','شوربة دجاج بالشعرية',65,4,7,2],
    ['sp2_veg_cream','شوربة خضار بالكريمة',75,2,8,4],
    ['sp2_bean','شوربة فاصوليا',85,5,13,1.5],
    ['sp2_okra','شوربة بامية',50,2,7,1.5],
    ['sp2_spinach','شوربة سبانخ',55,2.5,6,2],
    ['sp2_carrot_ginger','شوربة جزر بالزنجبيل',55,1,10,1.5],
    ['sp2_miso','شوربة ميسو',40,3,4,1.5],
    ['sp2_cabbage','شوربة كرنب',40,1.5,6,1],
    ['sp2_mushroom_cream','شوربة فطر بالكريمة',85,2.5,6,5.5],
    ['sp2_chk_corn','شوربة دجاج بالذرة',70,4.5,9,1.5],
    ['sp2_french_onion','شوربة بصل فرنسية',60,2,8,2.5],
    ['sp2_tomato_basil','شوربة طماطم بالريحان',50,1.5,7,1.5],
    ['sp2_lentil_cumin','شوربة عدس بالكمون',90,5.5,14,1.5],
    ['sp2_sweet_potato','شوربة بطاطا حلوة',65,1.5,12,1.5],
    ['sp2_cauliflower_cheese','شوربة قرنبيط بالجبنة',80,4,7,4],
    ['sp2_fish','شوربة سمك',70,6,5,3],
    ['sp2_seafood','شوربة مأكولات بحرية',75,7,6,2.5],
    ['sp2_chk_lemon','شوربة دجاج بالليمون',60,4.5,5,2.5],
    ['sp2_barley','شوربة شعير',75,2.5,14,1],
    ['sp2_wonton','شوربة وونتون',70,4,8,2.5],
    ['sp2_pho','شوربة فو فيتنامي',55,4,6,1.5]
  ]);
  /* ---------- سناكس بروتين ---------- */
  block(['sP'],[
    ['k2_egg_cottage','بيض مسلوق مع جبنة قريش',125,13,2,6],
    ['k2_yog_protein','زبادي يوناني بالبروتين',95,12,6,2],
    ['k2_chia_pudding','بودنج الشيا',150,5,12,9],
    ['k2_muffin_protein','مافن بروتين',230,18,20,8],
    ['k2_cookie_protein','كوكيز بروتين',280,20,25,11],
    ['k2_brownie_protein','براوني بروتين',250,20,22,9],
    ['k2_cake_protein','كيك بروتين',240,20,24,7],
    ['k2_shake_protein','ميلك شيك بروتين',80,9,7,2],
    ['k2_qareesh_honey','قريش بالعسل',110,12,10,1.5],
    ['k2_tuna_cucumber','تونة بالخيار',105,15,2,4],
    ['k2_qareesh_olive','جبنة قريش بالزيتون',120,12,3,6],
    ['k2_turkey_cheese','شرائح ديك رومي بالجبنة',150,19,2,7],
    ['k2_salmon_cucumber','سلمون مدخن بالخيار',130,18,2,6],
    ['k2_hummus_veg','حمص بالخضار',150,6,17,6],
    ['k2_tofu_fried','توفو مقلي',160,15,4,9],
    ['k2_protein_balls','كرات بروتين',380,22,35,16],
    ['k2_nuts_chocolate','مكسرات بالشوكولاتة',520,15,40,34],
    ['k2_pb_toast','زبدة فول سوداني على توست',330,12,30,18],
    ['k2_cocoa_shake','شيك الكاكاو بالبروتين',85,9,8,2],
    ['k2_yog_blueberry','زبادي بالتوت الأزرق',80,5,11,1.5],
    ['k2_shrimp_cocktail','كوكتيل الجمبري',110,15,5,3],
    ['k2_tuna_yog_salad','سلطة تونة بالزبادي',115,15,4,4],
    ['k2_haloum_cucumber','جبنة حلوم بالخيار',230,16,3,17],
    ['k2_labneh_carrot','لبنة بالجزر',130,7,7,9],
    ['k2_egg_avocado','بيض بالأفوكادو',170,9,4,14],
    ['k2_cheese_sticks','أعواد الجبنة',280,20,4,21],
    ['k2_egg_latte','بيض مخفوق بالحليب',110,9,4,6],
    ['k2_tuna_lemon','تونة بالليمون',115,23,1,2],
    ['k2_oats_protein_cup','كاسات الشوفان بالبروتين',170,11,20,5],
    ['k2_cocoa_milk','حليب بالكاكاو',85,4,11,2.5],
    ['k2_yog_seeds','زبادي بالبذور',110,6,8,6],
    ['k2_eggwhite_spinach','بياض بيض بالسبانخ',70,11,2,1.5],
    ['k2_egg_muffin','مافن بيض',160,11,6,10],
    ['k2_omelet_muffin_veg','أومليت مافن بالخضار',140,10,5,9],
    ['k2_banana_oat_cake','كيك الموز بالشوفان',230,5,38,6],
    ['k2_protein_biscuit','بسكويت بروتين بالشوفان',300,18,32,10],
    ['k2_quark_berry','كوارك بالتوت',85,11,7,1],
    ['k2_soy_protein','حليب الصويا بالبروتين',70,8,4,2],
    ['k2_nuts_raw','مكسرات نيئة',580,18,20,50],
    ['k2_almond_roast','لوز محمص',600,21,20,52],
    ['k2_walnut_roast','جوز محمص',650,15,14,62],
    ['k2_pistachio','فستق حلبي',560,20,28,45],
    ['k2_hazelnut','بندق محمص',630,15,17,61],
    ['k2_sunflower_seeds','بذور دوار الشمس',580,21,20,51],
    ['k2_qareesh_cumin','جبنة قريش بالكمون',100,13,3,3.5],
    ['k2_egg_zaatar','بيض بالزعتر',160,11,1,12],
    ['k2_tuna_corn','تونة بالذرة',130,14,8,4],
    ['k2_salmon_lemon','سلمون بالليمون',190,20,1,12],
    ['k2_shrimp_boiled','جمبري مسلوق',100,21,1,1],
    ['k2_chk_pulled_cold','دجاج مسلوق مفتت',140,25,0,4],
    ['k2_turkey_roast','صدر ديك رومي مشوي',135,24,1,4],
    ['k2_cold_beef','لحم بارد شرائح',160,25,1,6],
    ['k2_cheese_wheat_bread','جبنة مع خبز القمح',260,13,32,9],
    ['k2_protein_juice','عصير بروتين',65,8,6,1],
    ['k2_frozen_yogurt','زبادي مثلج',110,5,17,2.5],
    ['k2_protein_icecream','آيس كريم بروتين',150,12,14,5],
    ['k2_edamame_salt','إدامامي بالملح',120,11,9,5],
    ['k2_turkey_lettuce','لفائف ديك رومي بالخس',95,15,3,3],
    ['k2_cheese_omelet_strips','شرائح أومليت بالجبنة',175,12,2,13]
  ]);

  /* ---------- فواكه وسناكس خفيفة ---------- */
  block(['sC','bC'],[
    ['fr2_green_apple','تفاح أخضر',52,0.3,14,0.2],
    ['fr2_navel_orange','برتقال أبو سرة',49,0.9,12,0.1],
    ['fr2_green_grapes','عنب أخضر',69,0.7,18,0.2],
    ['fr2_red_grapes','عنب أحمر',70,0.7,18,0.2],
    ['fr2_blueberry','توت أزرق',57,0.7,14,0.3],
    ['fr2_blackberry','توت أسود',43,1.4,10,0.5],
    ['fr2_dried_apricot','مشمش مجفف',240,3.4,63,0.5],
    ['fr2_dried_peach','خوخ مجفف',240,3.6,61,0.8],
    ['fr2_dates_majdool','تمر مجهول',277,1.8,75,0.2],
    ['fr2_dates_siwi','تمر سيوي',280,2.5,73,0.4],
    ['fr2_dates_khalas','تمر خلاص',285,2,74,0.3],
    ['fr2_coconut_fresh','جوز الهند الطازج',354,3.3,15,33],
    ['fr2_dried_pineapple','أناناس مجفف',340,2,78,1],
    ['fr2_fig_fresh','تين برشومي',74,0.8,19,0.3],
    ['fr2_dried_banana','موز مجفف',346,4,88,1.5],
    ['fr2_apple_cinnamon','شرائح التفاح بالقرفة',60,0.3,15,0.3],
    ['fr2_caramel_popcorn','فشار بالكراميل',430,5,78,12],
    ['fr2_salted_crackers','بسكويت مالح',450,9,70,15],
    ['fr2_rice_crackers','كراكر الأرز',390,8,82,3],
    ['fr2_hot_cocoa','كاكاو ساخن',90,3,13,3],
    ['fr2_jelly','حلوى الجيلي',60,1,14,0],
    ['fr2_apple_sauce','صوص التفاح',70,0.2,18,0.2],
    ['fr2_fruit_cup','كوب فواكه مشكلة',55,0.6,14,0.2],
    ['fr2_melon_green','شمام أخضر',34,0.8,8,0.2],
    ['fr2_pomegranate_seeds','حب الرمان',83,1.7,19,1.2],
    ['fr2_papaya','باباي',43,0.5,11,0.3],
    ['fr2_guava_dried','جوافة مجففة',300,4,70,1],
    ['fr2_mango_slices','شرائح مانجو',60,0.8,15,0.4],
    ['fr2_orange_juice_fresh','عصير برتقال طازج',45,0.7,10,0.2],
    ['fr2_watermelon_cubes','مكعبات بطيخ',30,0.6,8,0.2],
    ['fr2_kiwi_gold','كيوي ذهبي',63,1.1,15,0.4],
    ['fr2_pear_fresh','كمثرى طازجة',57,0.4,15,0.1],
    ['fr2_apricot_fresh','مشمش طازج',48,1.4,11,0.4],
    ['fr2_cherry_sweet','كرز حلو',63,1.1,16,0.2],
    ['fr2_tangerine','يوسفي حلو',53,0.8,13,0.3],
    ['fr2_granola_bar','لوح جرانولا بالعسل',420,8,62,16],
    ['fr2_rice_pudding_light','بودنج الأرز الخفيف',120,3,22,2.5],
    ['fr2_popcorn_light','فشار بالزيت الخفيف',380,10,70,6],
    ['fr2_dark_choc_square','مربع شوكولاتة داكنة',560,8,45,38],
    ['fr2_milk_choc_small','قطعة شوكولاتة بالحليب',535,8,58,30],
    ['fr2_hummus_carrot','حمص مع أعواد الجزر',130,6,14,6],
    ['fr2_cucumber_sticks','أعواد خيار',16,0.7,4,0.1],
    ['fr2_cherry_tomato','طماطم شيري',18,0.9,4,0.2],
    ['fr2_olives_green','زيتون أخضر',145,1,4,15],
    ['fr2_pickled_cucumber','مخلل خيار',20,0.7,3,0.2],
    ['fr2_veg_juice','عصير خضار مشكل',35,1,8,0.2],
    ['fr2_tomato_juice','عصير طماطم',20,0.9,4,0.2],
    ['fr2_coconut_water','ماء جوز الهند',19,0.7,4,0.2],
    ['fr2_herbal_tea_honey','شاي أعشاب بالعسل',30,0,8,0],
    ['fr2_dark_choc_almond','شوكولاتة داكنة باللوز',580,10,40,42],
    ['fr2_tahini_date_ball','كرات التمر بالطحينة',380,7,50,18],
    ['fr2_seed_mix','خلطة بذور',520,20,25,38],
    ['fr2_oat_bites','لقيمات الشوفان',400,9,60,14],
    ['fr2_pumpkin_seeds','بذور يقطين محمصة',560,30,11,45],
    ['fr2_apple_peanut_butter','تفاح بزبدة الفول السوداني',250,7,22,15],
    ['fr2_yogurt_bark','رقائق الزبادي بالفواكه',180,6,25,6],
    ['fr2_protein_popcorn','فشار بالبروتين',420,20,55,12]
  ]);

  /* ---------- أطباق عالمية ---------- */
  block(['lP','dP'],[
    ['w2_pad_thai','باد تاي',165,9,22,4.5],
    ['w2_pad_see_ew','باد سي إيو',155,10,20,4],
    ['w2_green_curry','كاري أخضر تايلاندي',140,11,7,7],
    ['w2_fettuccine_alfredo','فيتوتشيني ألفريدو خفيف',180,8,22,7],
    ['w2_lasagna','لازانيا باللحمة',175,11,18,7],
    ['w2_risotto','ريستو بالخضار',150,4,24,4.5],
    ['w2_bolognese','بولونيز',160,11,12,8],
    ['w2_kebab_halabi','كباب حلبي',245,19,3,18],
    ['w2_shawarma_beef','شاورما لحم طبق',200,21,4,11],
    ['w2_biryani_beef','برياني لحم',170,10,22,5],
    ['w2_shrimp_curry_rice','كاري روبيان بالرز',155,11,20,4],
    ['w2_fried_rice_shrimp','رز مقلي صيني بالجمبري',170,8,25,4],
    ['w2_fried_rice_thai','رز مقلي تايلاندي',165,6,26,4],
    ['w2_lemon_chicken_cn','دجاج بالليمون الصيني',185,18,12,7],
    ['w2_spring_roll','سبرينج رول',230,6,26,11],
    ['w2_tempura_veg','تيمبورا خضار',190,5,20,10],
    ['w2_sushi_nigiri','سوشي نيجيري',150,8,28,0.5],
    ['w2_kimchi','كيمتشي',25,1.5,4,0.5],
    ['w2_bulgogi','بولغوجي لحم',210,20,6,12],
    ['w2_dumplings_chk','جيوتشي دجاج',210,11,24,8],
    ['w2_ramen_veg','رامن بالخضار',110,5,17,2.5],
    ['w2_taco_chk','تاكو دجاج',180,13,17,7],
    ['w2_quesadilla','كويساديا دجاج',230,14,20,11],
    ['w2_enchilada','إنشيلادا دجاج',165,11,16,7],
    ['w2_chili_chk','تشيلي دجاج',130,12,10,5],
    ['w2_jambalaya','جومبلايا',160,9,23,4],
    ['w2_cajun_chk','كاجون فراخ',175,22,4,8],
    ['w2_hummus_meat','حمص باللحمة',180,11,14,9],
    ['w2_kibbeh_halabi','كبة حلبية',230,11,20,12],
    ['w2_calzone','كالزوني',250,12,30,9],
    ['w2_beef_brown_sauce','لحم بالصوص البني',185,20,5,10],
    ['w2_wedges_spiced','بطاطس ودجز بالبهارات',150,2.5,24,5],
    ['w2_taco_salad','سلطة تاكو',120,8,10,6],
    ['w2_chk_satay_sauce','دجاج ساتاي بالصوص',200,20,8,10],
    ['w2_rice_noodles_veg','نودلز الأرز بالخضار',125,3.5,24,2.5],
    ['w2_paella','بايلا بالمأكولات البحرية',160,10,20,4.5],
    ['w2_moussaka','مسقعة بالبشاميل',180,8,13,11],
    ['w2_schnitzel_chk','شنيتزل دجاج',230,20,14,10],
    ['w2_gyro_plate','جيرو لحم طبق',215,19,8,12],
    ['w2_falafel_plate','طبق فلافل بالطحينة',230,10,24,11],
    ['w2_shakshuka_spanish','شكشوكة إسبانية',120,7,7,7],
    ['w2_ratatouille','خضار فرنسية مطهوة',70,2,8,3.5],
    ['w2_beef_bourguignon','لحم بورجينيون',175,18,5,9],
    ['w2_chicken_tinga','دجاج تينجا',150,17,7,6],
    ['w2_poke_bowl_tuna','بوكي بول تونة',140,13,15,3]
  ]);

  /* ---------- ساندوتشات ولفائف ---------- */
  block(['lP'],[
    ['sw2_chk_grill','ساندوتش دجاج مشوي',180,15,20,4],
    ['sw2_tuna_light','ساندوتش تونة بالمايونيز خفيف',200,14,22,7],
    ['sw2_qareesh','ساندوتش جبنة قريش',150,10,22,2.5],
    ['sw2_haloum','ساندوتش حلوم',270,16,24,13],
    ['sw2_kofta','ساندوتش كفتة',260,15,22,12],
    ['sw2_sausage','ساندوتش سجق',290,14,23,16],
    ['sw2_salmon','ساندوتش سلمون مدخن',210,14,24,7],
    ['sw2_avocado_egg','ساندوتش أفوكادو وبيض',220,10,22,11],
    ['sw2_cheese_zaatar','ساندوتش جبنة وزعتر',280,12,30,12],
    ['sw2_rab_chk_lettuce','راب دجاج بالخس',170,14,17,5],
    ['sw2_rab_hummus','راب حمص',190,7,26,7],
    ['sw2_rab_veg','راب خضار مشوي',150,4,24,5],
    ['sw2_wrap_pizza','ورب بيتزا صغيرة',240,11,28,9],
    ['sw2_baguette_chk','باغيت دجاج',210,15,26,6],
    ['sw2_toast_chk_cheese','توست دجاج بالجبنة',230,18,20,9],
    ['sw2_turkey_cheese','ساندوتش تيركي بالجبنة',200,16,22,6],
    ['sw2_sardine','ساندوتش سردين',230,15,22,10],
    ['sw2_basturma','ساندوتش بسطرمة',220,16,22,8],
    ['sw2_egg_cheese','ساندوتش بيض وجبنة',210,12,21,9],
    ['sw2_falafel_light','ساندوتش فلافل خفيف',220,9,28,8],
    ['sw2_shrimp_wrap','راب جمبري',165,13,18,4],
    ['sw2_beef_pita','ساندوتش لحم بالعيش',250,18,24,9],
    ['sw2_chk_pita','ساندوتش فراخ بالعيش البلدي',220,17,24,6],
    ['sw2_liver_pita','ساندوتش كبدة بالعيش',230,16,22,9],
    ['sw2_cheese_veg','ساندوتش جبنة وخضار',190,9,24,7]
  ]);

  /* ---------- مشروبات ---------- */
  block(['sC'],[
    ['dr2_coffee_black','قهوة سادة',2,0.1,0,0],
    ['dr2_coffee_milk','قهوة بالحليب',40,2,4,1.5],
    ['dr2_black_tea','شاي أسود',1,0,0.2,0],
    ['dr2_cinnamon_milk','قرفة باللبن',70,3,9,2],
    ['dr2_matcha_latte','ماتشا لاتيه',55,3,7,1.5],
    ['dr2_cocoa_milk','كاكاو باللبن',90,3.5,13,2.5],
    ['dr2_carrot_juice','عصير جزر',40,1,9,0.2],
    ['dr2_pineapple_juice','عصير أناناس',50,0.4,13,0.1],
    ['dr2_grape_juice','عصير عنب',60,0.4,15,0.1],
    ['dr2_lemonade','ليمونادة',45,0.1,12,0],
    ['dr2_barley_water','ماء شعير',35,0.5,8,0],
    ['dr2_liquorice','عرق سوس',40,0.3,10,0],
    ['dr2_tamarind','تمر هندي',45,0.3,11,0],
    ['dr2_mango_milk','عصير مانجو باللبن',75,1.5,16,1],
    ['dr2_veg_juice_mix','عصير خضار بالليمون',30,1,7,0.2],
    ['dr2_dark_choc_milk','حليب بالشوكولاتة الداكنة',95,4,12,3],
    ['dr2_iced_tea_lemon','شاي مثلج بالليمون',30,0,8,0],
    ['dr2_mint_lemon_water','مياه بالنعناع والليمون',10,0.1,2,0]
  ]);

  /* ---------- حلويات خفيفة ---------- */
  block(['sC'],[
    ['sw2_cake_choc_light','كيك شوكولاتة خفيف',300,5,45,11],
    ['sw2_cake_carrot','كيك الجزر',340,4,50,14],
    ['sw2_cake_banana','كيك الموز',330,4,52,12],
    ['sw2_cookie_oat','كوكيز الشوفان',430,7,62,17],
    ['sw2_brownie','براوني شوكولاتة',450,6,55,23],
    ['sw2_mousse_choc','موس الشوكولاتة',280,4,28,17],
    ['sw2_vanilla_pudding','بودنج الفانيليا',140,3,22,4],
    ['sw2_lemon_tart','تارت الليمون',360,5,45,18],
    ['sw2_crepe_sugar','كريب بالسكر',280,6,42,10],
    ['sw2_ginger_biscuit','بسكويت الزنجبيل',430,6,68,15],
    ['sw2_custard','كاسترد',130,4,20,3.5],
    ['sw2_mille_feuille','ميل فوي',400,6,42,23],
    ['sw2_eclair','إكلير',290,7,30,16],
    ['sw2_berry_muffin','مافن التوت',370,6,50,16],
    ['sw2_scone','سكونز',380,7,50,17],
    ['sw2_baklava_piece','قطعة بقلاوة صغيرة',430,7,48,24],
    ['sw2_basbousa_piece','قطعة بسبوسة',360,5,55,14],
    ['sw2_rice_pudding_fruit','رز بلبن بالفواكه',135,3.5,24,3],
    ['sw2_halawet_eljibn','حلاوة الجبن',300,8,40,12],
    ['sw2_lokum','ملبن مكعب',350,0.5,88,0.2]
  ]);

  /* مشروبات ومربّى وتوابل: تتسجّل في قاعدة الأكل لكنها مش وجبة كاملة، فمش بتدخل خطط الوجبات */
  var NOPOOL=['g2_jam_apricot','g2_jam_straw','g2_honey_white','g2_dibs_roman','g2_tahini_honey',
    'dr2_coffee_black','dr2_coffee_milk','dr2_black_tea','dr2_cinnamon_milk','dr2_matcha_latte',
    'dr2_cocoa_milk','dr2_carrot_juice','dr2_pineapple_juice','dr2_grape_juice','dr2_lemonade',
    'dr2_barley_water','dr2_liquorice','dr2_tamarind','dr2_mango_milk','dr2_veg_juice_mix',
    'dr2_dark_choc_milk','dr2_iced_tea_lemon','dr2_mint_lemon_water','fr2_coconut_water',
    'fr2_herbal_tea_honey','fr2_cucumber_sticks','fr2_cherry_tomato','fr2_olives_green',
    'fr2_pickled_cucumber','fr2_tomato_juice','fr2_veg_juice','fr2_apple_sauce','fr2_jelly',
    'v2_celery_lemon','v2_turnip_pickled','v2_cucumber_yogurt','v2_cabbage_plain',
    'r2_garlic_bread','r2_croutons','r2_pita_chips','r2_sweet_rice'];
  NOPOOL.forEach(function(k){
    ['b','l','d','s'].forEach(function(m){
      ['P','C'].forEach(function(t){
        var a=S[m]&&S[m][t]; if(!a)return;
        var i=a.indexOf(k); if(i>=0)a.splice(i,1);
      });
    });
  });
})();

;
/* Pump: forgot password link + new password screen */
(function () {
  var H = location.hash || '', REC = window.__rpRec || null;
  if (!REC && H.indexOf('type=recovery') > -1 && H.indexOf('access_token=') > -1) {
    var o = {}; H.slice(1).split('&').forEach(function (p) { var k = p.split('='); o[k[0]] = decodeURIComponent(k[1] || ''); });
    if (o.access_token) REC = window.__rpRec = o.access_token;
  }
  /* RPLINKERR: a reset link that expired or was already used arrives with an error
     in the address instead of a token. Catch that here, before anything rewrites it. */
  var LINKERR = null;
  try {
    if (!REC) {
      var q = {};
      ((location.search || '').replace(/^\?/, '') + '&' + (location.hash || '').replace(/^#/, '')).split('&').forEach(function (p) {
        if (!p) return; var i = p.indexOf('='); if (i < 0) return;
        q[p.slice(0, i)] = decodeURIComponent(p.slice(i + 1).replace(/\+/g, ' '));
      });
      if (q.error || q.error_code) LINKERR = q.error_code || q.error || 'invalid';
      else if (q.type === 'recovery') LINKERR = 'no_token';
    }
  } catch (e) {}
  function css() {
    if (document.getElementById('rpcss')) return;
    var s = document.createElement('style'); s.id = 'rpcss';
    s.textContent = '.rpov{position:fixed;inset:0;z-index:99999;background:rgba(5,8,18,.72);display:flex;align-items:center;justify-content:center;padding:18px;backdrop-filter:blur(6px)}' +
      '.rpbox{width:100%;max-width:380px;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:20px;padding:24px 20px;box-shadow:0 24px 60px rgba(0,0,0,.45);text-align:center}' +
      '.rpbox h2{margin:0 0 6px;font-size:21px}.rpbox p{margin:0 0 14px;color:var(--mute);font-size:13.5px;line-height:1.7}' +
      '.rpbox input{width:100%;box-sizing:border-box;margin-top:10px;padding:13px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font:inherit;font-size:16px;direction:ltr;text-align:left}' +
      '.rpbox .rpm{min-height:18px;margin-top:10px;font-size:13px;color:var(--mute)}.rpbox .rpm.e{color:#e0624a}.rpbox .rpm.ok{color:var(--acc)}';
    document.head.appendChild(s);
  }
  function T(ar, en) { return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar; }
  function screen() {
    css();
    var d = document.createElement('div'); d.className = 'rpov'; d.id = 'rpov';
    d.innerHTML = '<div class="rpbox" role="dialog" aria-modal="true"><h2>' + T('اختار كلمة سر جديدة', 'Choose a new password') + '</h2><p>' +
      T('اكتب كلمة السر الجديدة لحسابك. بعدها تقدر تدخل بيها على أي موبايل.', 'Enter a new password for your account. You can then sign in with it on any phone.') + '</p>' +
      '<input id="rpa" type="password" autocomplete="new-password" placeholder="' + T('كلمة السر الجديدة (8 حروف على الأقل)', 'New password (8 characters or more)') + '">' +
      '<input id="rpb" type="password" autocomplete="new-password" placeholder="' + T('اكتبها تاني', 'Repeat it') + '">' +
      '<div class="rpm" id="rpm"></div><button class="btn" id="rpgo">' + T('حفظ كلمة السر', 'Save password') + '</button></div>';
    document.body.appendChild(d);
    var m = function (t, c) { var e = document.getElementById('rpm'); e.className = 'rpm ' + (c || ''); e.textContent = t; };
    document.getElementById('rpgo').onclick = function () {
      var a = document.getElementById('rpa').value, b = document.getElementById('rpb').value, btn = this;
      if (a.length < 6) { m(T('كلمة السر 8 حروف على الأقل.', 'Password must be at least 8 characters.'), 'e'); return; }
      if (a !== b) { m(T('الكلمتين مش زي بعض.', 'The two passwords do not match.'), 'e'); return; }
      btn.disabled = true; m(T('ثانية…', 'One moment…'));
      fetch(GCFG.url + '/auth/v1/user', { method: 'PUT', headers: { apikey: GCFG.anon, 'Content-Type': 'application/json', Authorization: 'Bearer ' + REC }, body: JSON.stringify({ password: a }) })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (x) {
          if (x.ok) {
            m(T('تم تغيير كلمة السر ✅', 'Password changed ✅'), 'ok');
            try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
            setTimeout(function () { var e = document.getElementById('rpov'); if (e) e.remove(); try { if (typeof pwPaint === 'function') pwPaint(); } catch (e2) {} }, 1400);
          } else {
            btn.disabled = false;
            var c = x.j && (x.j.error_code || x.j.code);
            m(c === 'same_password' ? T('اختار كلمة سر مختلفة عن القديمة.', 'Choose a different password from the old one.') : c === 'weak_password' ? T('كلمة السر ضعيفة، جرّب واحدة أطول.', 'That password is too weak, try a longer one.') : T('اللينك انتهت صلاحيته. اطلب لينك جديد من «نسيت كلمة السر».', 'This link has expired. Request a new one from "Forgot password".'), 'e');
          }
        }).catch(function () { btn.disabled = false; m(T('مشكلة في الاتصال. حاول تاني.', 'Connection problem. Try again.'), 'e'); });
    };
  }
  window.rpForgot = function (b) {
    var box = b.closest('.pw'), em = box.querySelector('.pwe').value.trim();
    if (!/^\S+@\S+\.\S+$/.test(em)) { pwMsg(b, T('اكتب إيميلك الأول.', 'Enter your email first.')); return; }
    pwMsg(b, T('ثانية…', 'One moment…'), 1);
    fetch(GCFG.url + '/auth/v1/recover', { method: 'POST', headers: { apikey: GCFG.anon, 'Content-Type': 'application/json' }, body: JSON.stringify({ email: em }) })
      .then(function (r) { if (r.ok) pwMsg(b, T('لو الإيميل مسجل، هيوصلك لينك لتغيير كلمة السر. شوف الـ Inbox والـ Spam.', 'If that email has an account, a reset link is on its way. Check your inbox and spam.'), 1); else if (r.status === 429) pwMsg(b, T('طلب الاسترجاع اتبعت قريب. استنى شوية قبل ما تطلبه تاني.', 'Please wait a bit before requesting another password reset.')); else pwMsg(b, T('مقدرتش أبعت طلب الاسترجاع. جرّب تاني بعد شوية.', 'Could not send the password reset request. Try again later.')); })
      .catch(function () { pwMsg(b, T('مشكلة في الاتصال. حاول تاني.', 'Connection problem. Try again.')); });
  };
  function wrap() {
    if (typeof pwHTML !== 'function' || pwHTML.__rp) return;
    var o = pwHTML;
    window.pwHTML = function () {
      var h = o.apply(this, arguments), k = 'onclick="pwAuth(this,1)">';
      var i = h.indexOf(k);
      if (i > -1) { var j = h.indexOf('</div>', i); if (j > -1) h = h.slice(0, j + 6) + '<div style="text-align:center;margin-top:6px"><button type="button" class="lnk" onclick="rpForgot(this)">' + T('نسيت كلمة السر؟', 'Forgot password?') + '</button></div>' + h.slice(j + 6); }
      return h;
    };
    window.pwHTML.__rp = 1;
  }
  if (window.__rpDone) return;
  if (typeof pwHTML === 'function') {
    window.__rpDone = 1; wrap();
    try { if (typeof applyPro === 'function') applyPro(); } catch (e) {}
    window.addEventListener('load', function () { if (REC) screen(); });
    if (document.readyState === 'complete' && REC) screen();
  }
  /* RPLINKERR: explain a dead link instead of landing on the home screen */
  function deadLink() {
    if (document.getElementById('rpov')) return;
    css();
    try { history.replaceState(null, '', location.pathname); } catch (e) {}
    var d = document.createElement('div'); d.className = 'rpov'; d.id = 'rpov';
    d.innerHTML = '<div class="rpbox" role="dialog" aria-modal="true"><h2>' + T('اللينك مش صالح', 'This link is not valid') + '</h2><p>' +
      T('اللينك ده انتهت صلاحيته أو اتفتح قبل كده. كل لينك بيشتغل ساعة واحدة بس، وأول ما تطلب لينك جديد اللي قبله بيوقف.', 'This link has expired or was already used. Each link works for one hour only, and asking for a new one cancels the old one.') + '</p>' +
      '<input id="rpl" type="email" inputmode="email" autocomplete="email" placeholder="' + T('إيميلك', 'Your email') + '">' +
      '<div class="rpm" id="rplm"></div><button class="btn" id="rplgo">' + T('ابعت لي لينك جديد', 'Send me a new link') + '</button>' +
      '<div style="margin-top:10px"><button type="button" class="lnk" id="rplx">' + T('تمام', 'OK') + '</button></div></div>';
    document.body.appendChild(d);
    var m = function (t, c) { var e = document.getElementById('rplm'); e.className = 'rpm ' + (c || ''); e.textContent = t; };
    document.getElementById('rplx').onclick = function () { d.remove(); };
    document.getElementById('rplgo').onclick = function () {
      var em = document.getElementById('rpl').value.trim();
      if (!/^\S+@\S+\.\S+$/.test(em)) { m(T('اكتب إيميلك الأول.', 'Enter your email first.'), 'e'); return; }
      this.disabled = true; m(T('ثانية…', 'One moment…'));
      var btn = this;
      fetch(GCFG.url + '/auth/v1/recover', { method: 'POST', headers: { apikey: GCFG.anon, 'Content-Type': 'application/json' }, body: JSON.stringify({ email: em }) })
        .then(function (r) {
          btn.disabled = false;
          m(r.ok ? T('لو الإيميل مسجل، هيوصلك لينك جديد. افتحه على نفس المتصفح ده وشوف السبام كمان.', 'If that email has an account, a new link is on its way. Open it in this same browser, and check spam too.')
                 : T('استنى شوية وحاول تاني.', 'Please wait a bit and try again.'), r.ok ? 'ok' : 'e');
        })
        .catch(function () { btn.disabled = false; m(T('مشكلة في الاتصال. حاول تاني.', 'Connection problem. Try again.'), 'e'); });
    };
  }
  if (LINKERR && !REC) {
    if (document.readyState === 'complete') setTimeout(deadLink, 400);
    else window.addEventListener('load', function () { setTimeout(deadLink, 400); });
  }
})();

;
/* Pump: "حسابي" card with data export (member's own rows only) */
(function () {
  if (window.__acDone) return; window.__acDone = 1;
  function T(a, e) { return (typeof LANG !== 'undefined' && LANG === 'en') ? e : a; }
  function $(i) { return document.getElementById(i); }
  function email() { try { var s = pwSess(); return (s && s.em) || ''; } catch (e) { return ''; } }
  function show() {
    var c = $('acctCard'); if (!c) return;
    var on = false; try { on = !!pwSess(); } catch (e) {}
    c.className = on ? 'card' : 'card hide';
    if (on) {
      $('acctMail').textContent = email();
      $('acctH').textContent = T('حسابي', 'My account');
      $('acctP').textContent = T('نزّل نسخة من بياناتك المحفوظة على حسابك: الاشتراك، التمارين والأوزان، التحدي، وطلبات الدفع. من غير صور التحويل.', 'Download a copy of the data saved on your account: subscription, workouts and weights, challenge and payment requests. Receipt images are not included.');
      $('acctBtn').textContent = T('نزّل بياناتي', 'Download my data');
      $('acctDelP').textContent = T('لو عايز تحذف حسابك: الحذف فوري من «الإعدادات» جوه التطبيق (كارت حذف الحساب) — بيمسح حسابك وكل بياناتك على السيرفر على طول، من غير ما تستنى حد. الإيميل تحت للحالات اللي مش قادرة تدخل على حسابها بس (نسيت الباسورد ومش قادر تسترجع الحساب). ومسح بيانات الجهاز زرار منفصل، وبيمسح اللي على موبايلك بس.', 'To delete your account: deletion is instant from Settings inside the app (the delete-account card) — it removes your account and its data on the server straight away. The email below is only for people who cannot sign in at all (lost password and cannot recover the account). Clearing device data is a separate button and only clears what is on your phone.');
      var a = $('acctDel'); a.textContent = T('اطلب حذف حسابي', 'Request account deletion');
      a.href = 'mailto:mohamedelmasry129129@gmail.com?subject=' + encodeURIComponent('طلب حذف حساب بمب') + '&body=' + encodeURIComponent('أرجو حذف حسابي وبياناته.\nإيميل الحساب: ' + email() + '\n(ابعت الرسالة من نفس إيميل الحساب)');
    }
  }
  function rows(tok, path) {
    return fetch(GCFG.url + '/rest/v1/' + path, { headers: pwHeaders(tok) }).then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; });
  }
  window.acExport = function (b) {
    var m = $('acctMsg'); m.textContent = T('ثانية…', 'One moment…'); b.disabled = true;
    pwTok().then(function (tok) {
      if (!tok) { m.textContent = T('سجّل دخولك الأول.', 'Sign in first.'); b.disabled = false; return; }
      var uid = ''; try { uid = JSON.parse(atob(tok.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).sub; } catch (e) {}
      /* every request is scoped by the member's own token; the server returns only that member's rows */
      return Promise.all([
        fetch(GCFG.url + '/rest/v1/rpc/get_my_pro_info', { method: 'POST', headers: pwHeaders(tok), body: '{}' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }),
        rows(tok, 'payment_requests?select=id,days,status,created_at,ref&order=created_at.desc'),
        rows(tok, 'checkins?select=*&order=day.desc'),
        rows(tok, 'user_prefs?select=*'),
        rows(tok, 'member_logs?select=*&order=day.desc'),
        rows(tok, 'challenge_entries?select=*&user_id=eq.' + encodeURIComponent(uid))
      ]).then(function (x) {
        var out = { exported_at: new Date().toISOString(), email: email(), subscription: x[0], payment_requests: x[1], checkins: x[2], preferences: x[3], member_logs: x[4], challenge: x[5] };
        var blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' });
        var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'pump-my-data.json';
        document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
        m.textContent = T('تم تنزيل الملف ✅', 'File downloaded ✅'); b.disabled = false;
      });
    }).catch(function () { m.textContent = T('مشكلة في الاتصال. حاول تاني.', 'Connection problem. Try again.'); b.disabled = false; });
  };
  var v4 = $('v4');
  if (v4 && !$('acctCard')) {
    var d = document.createElement('div'); d.id = 'acctCard'; d.className = 'card hide';
    d.innerHTML = '<h2 id="acctH"></h2><div class="note" dir="ltr" id="acctMail" style="text-align:start"></div><p class="note" id="acctP"></p><button class="btn out" id="acctBtn" onclick="acExport(this)"></button><div id="acctMsg" class="note"></div><p class="note" id="acctDelP" style="margin-top:18px"></p><a class="btn out" id="acctDel" style="display:block;text-align:center;text-decoration:none;box-sizing:border-box"></a>';
    v4.insertBefore(d, v4.firstChild);
  }
  var ot = window.tab;
  if (typeof ot === 'function') window.tab = function () { var r = ot.apply(this, arguments); try { show(); } catch (e) {} return r; };
  show();
})();

;
/* Pump: change password for a signed-in member (inside the account card) */
(function () {
  if (window.__cpDone) return; window.__cpDone = 1;
  function T(a, e) { return (typeof LANG !== 'undefined' && LANG === 'en') ? e : a; }
  function $(i) { return document.getElementById(i); }
  var CSS = '#cpBox{margin-top:18px;border-top:1px solid var(--line);padding-top:14px}#cpBox h3{margin:0 0 6px;font-size:16px}' +
    '#cpBox input{width:100%;box-sizing:border-box;margin-top:8px;padding:13px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font:inherit;font-size:16px;direction:ltr;text-align:left}' +
    '#cpMsg{min-height:18px;margin-top:10px;font-size:13px;color:var(--mute)}#cpMsg.e{color:#e0624a}#cpMsg.ok{color:var(--acc)}#cpBox .btn{margin-top:10px}';
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  function msg(t, c) { var m = $('cpMsg'); if (m) { m.textContent = t; m.className = c || ''; } }
  function label() {
    if (!$('cpBox')) return;
    $('cpH').textContent = T('تغيير كلمة السر', 'Change password');
    $('cpA').placeholder = T('كلمة السر الحالية', 'Current password');
    $('cpB').placeholder = T('كلمة السر الجديدة (8 حروف على الأقل)', 'New password (8 characters or more)');
    $('cpC').placeholder = T('اكتب الجديدة تاني', 'Repeat the new password');
    $('cpGo').textContent = T('حفظ', 'Save');
  }
  window.cpSave = function (btn) {
    var a = $('cpA').value, b = $('cpB').value, c = $('cpC').value, em = '';
    try { em = (pwSess() || {}).em || ''; } catch (e) {}
    if (!em) { msg(T('سجّل دخولك الأول.', 'Sign in first.'), 'e'); return; }
    if (!a) { msg(T('اكتب كلمة السر الحالية.', 'Enter your current password.'), 'e'); return; }
    if (b.length < 8) { msg(T('كلمة السر الجديدة أقل من 8 حروف.', 'The new password is shorter than 8 characters.'), 'e'); return; }
    if (b !== c) { msg(T('الكلمتين الجداد مش زي بعض.', 'The two new passwords do not match.'), 'e'); return; }
    if (b === a) { msg(T('اختار كلمة سر مختلفة عن الحالية.', 'Choose a password different from the current one.'), 'e'); return; }
    btn.disabled = true; msg(T('ثانية…', 'One moment…'));
    fetch(GCFG.url + '/auth/v1/token?grant_type=password', { method: 'POST', headers: { apikey: GCFG.anon, 'Content-Type': 'application/json' }, body: JSON.stringify({ email: em, password: a }) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (x) {
        if (!x.ok || !x.j.access_token) { msg(x.ok ? T('مشكلة في الاتصال. حاول تاني.', 'Connection problem. Try again.') : T('كلمة السر الحالية غلط.', 'The current password is wrong.'), 'e'); btn.disabled = false; return; }
        return fetch(GCFG.url + '/auth/v1/user', { method: 'PUT', headers: { apikey: GCFG.anon, 'Content-Type': 'application/json', Authorization: 'Bearer ' + x.j.access_token }, body: JSON.stringify({ password: b }) })
          .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
          .then(function (y) {
            btn.disabled = false;
            if (y.ok) { $('cpA').value = ''; $('cpB').value = ''; $('cpC').value = ''; msg(T('تم تغيير كلمة السر ✅', 'Password changed ✅'), 'ok'); return; }
            var code = (y.j && (y.j.error_code || y.j.code)) || '';
            msg(code === 'same_password' ? T('اختار كلمة سر مختلفة عن الحالية.', 'Choose a password different from the current one.') : code === 'weak_password' ? T('كلمة السر ضعيفة، جرّب واحدة أطول.', 'That password is too weak, try a longer one.') : T('مشكلة، متغيّرتش. حاول تاني.', 'Something went wrong, nothing changed. Try again.'), 'e');
          });
      }).catch(function () { msg(T('مشكلة في الاتصال. حاول تاني.', 'Connection problem. Try again.'), 'e'); btn.disabled = false; });
  };
  function build() {
    var c = $('acctCard'); if (!c || $('cpBox')) return;
    var d = document.createElement('div'); d.id = 'cpBox';
    d.innerHTML = '<h3 id="cpH"></h3><input id="cpA" type="password" autocomplete="current-password"><input id="cpB" type="password" autocomplete="new-password"><input id="cpC" type="password" autocomplete="new-password"><div id="cpMsg" role="status"></div><button class="btn" id="cpGo" type="button" onclick="cpSave(this)"></button>';
    var ref = $('acctMsg'); if (ref && ref.nextSibling) c.insertBefore(d, ref.nextSibling); else c.appendChild(d);
    label();
  }
  var ot = window.tab;
  if (typeof ot === 'function') window.tab = function () { var r = ot.apply(this, arguments); try { build(); label(); } catch (e) {} return r; };
  build();
})();

;
/* Pump: daily ring drawings + short confirmation after logging */
(function () {
  if (window.__rgDone) return; window.__rgDone = 1;
  function T(a, e) { return (typeof LANG !== 'undefined' && LANG === 'en') ? e : a; }
  var st = document.createElement('style');
  st.textContent =
    '.rings{display:flex!important;justify-content:space-around!important;gap:6px!important}' +
    '.rings .rg{position:relative!important;flex-direction:column!important;align-items:center!important;width:96px!important;padding:4px 0 2px!important;border:0!important;gap:0!important}' +
    '.rings .rg svg{display:block!important;width:90px!important;height:90px!important}' +
    '.rings .rg circle{stroke-width:7}' +
    '.rings .rg circle[id^=rg_]{transition:stroke-dashoffset .7s cubic-bezier(.2,.8,.2,1)}' +
    '.rings .rg b{position:absolute!important;top:59px!important;left:0!important;right:0!important;min-width:0!important;text-align:center!important;font-size:21px!important;letter-spacing:-.5px!important;order:0!important}' +
    '.rings .rg span{margin-top:4px!important;justify-content:center}' +
    '.rgtoast{position:fixed;left:50%;bottom:104px;transform:translate(-50%,16px);opacity:0;z-index:9999;max-width:88vw;padding:11px 18px;border-radius:14px;background:var(--card);color:var(--ink);border:1px solid var(--acc);box-shadow:0 12px 30px rgba(0,0,0,.4);font-size:14px;font-weight:700;text-align:center;pointer-events:none;transition:opacity .25s,transform .25s}' +
    '.rgtoast.on{opacity:1;transform:translate(-50%,0)}';
  document.head.appendChild(st);
  var tt, el;
  function toast(msg) {
    if (!el) { el = document.createElement('div'); el.className = 'rgtoast'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite'); document.body.appendChild(el); }
    el.textContent = msg; el.className = 'rgtoast on';
    clearTimeout(tt); tt = setTimeout(function () { el.className = 'rgtoast'; }, 2400);
  }
  function foodMsg() {
    try {
      var d = (typeof DL !== 'undefined' && DL[today()]) || [0, 0], tg = (typeof T_ !== 'undefined' ? T_ : null);
      return T('اتسجّلت ✓ النهارده: ' + Math.round(d[0]) + ' سعر · ' + Math.round(d[1]) + ' جم بروتين', 'Logged ✓ Today: ' + Math.round(d[0]) + ' kcal · ' + Math.round(d[1]) + ' g protein');
    } catch (e) { return T('اتسجّلت ✓', 'Logged ✓'); }
  }
  function wrap(name, after) {
    var o = window[name]; if (typeof o !== 'function' || o.__rg) return;
    window[name] = function () { var r = o.apply(this, arguments); try { after.apply(this, arguments); } catch (e) {} return r; };
    window[name].__rg = 1;
  }
  wrap('eat', function () { toast(foodMsg()); });
  wrap('logC', function () { toast(foodMsg()); });
  wrap('hWater', function (d) {
    if (!(d > 0)) return;
    var n = hWaterGet(); toast(T('💧 ' + n + ' من 8 كوب', '💧 ' + n + ' of 8 cups'));
  });
})();

;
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
          return post({ title: L('تنبيه تجريبي', 'Test notification'), message: L('التنبيهات شغالة حتى والتطبيق مقفول.', 'Notifications work even with the app closed.') });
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

;
/* Pump: rename pass for brand strings rendered from the sealed v29 bundle */
(function () {
  if (window.__pumpName) return; window.__pumpName = 1;
  var AR = /جيماوي/g, LA = /Gymaw[yi]/g;
  function fix(s) { AR.lastIndex = 0; LA.lastIndex = 0; return s.replace(AR, 'بمب').replace(LA, 'Pump'); }
  function dirty(s) { return s.indexOf('جيماوي') > -1 || /Gymaw[yi]/.test(s); }
  function walk(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p || /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName) || (p.closest && p.closest('[data-pump-verbatim]'))) return NodeFilter.FILTER_REJECT;
        return dirty(n.nodeValue || '') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    });
    var list = [], n; while ((n = w.nextNode())) list.push(n);
    for (var i = 0; i < list.length; i++) list[i].nodeValue = fix(list[i].nodeValue);
  }
  /* the sealed bundle assigns document.title itself: intercept the setter so every write is cleaned */
  function guardTitle() {
    try {
      var d = Object.getOwnPropertyDescriptor(Document.prototype, 'title') ||
              Object.getOwnPropertyDescriptor(HTMLDocument.prototype, 'title');
      if (!d || !d.set || !d.get) return;
      Object.defineProperty(document, 'title', {
        configurable: true,
        get: function () { return d.get.call(document); },
        set: function (v) { d.set.call(document, fix(String(v))); }
      });
    } catch (e) {}
  }
  /* Wordmark stays Latin: headings that carry only the brand read "Pump" at their original size */
  function scaleBrand() {
    var hs = document.querySelectorAll('h1,h2');
    for (var i = 0; i < hs.length; i++) {
      var e = hs[i], t = (e.textContent || '').trim();
      if (e.children.length) continue;
      if (t === 'بمب') e.textContent = 'Pump';
      else if (t === 'بمب برو') e.textContent = 'Pump';
    }
  }
  function run() {
    try {
      if (dirty(document.title)) document.title = fix(document.title);
      if (document.body) { walk(document.body); scaleBrand(); }
    } catch (e) {}
  }
  var t = null;
  function soon() { if (t) return; t = setTimeout(function () { t = null; run(); }, 120); }
  function start() {
    guardTitle();
    run();
    try { new MutationObserver(soon).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

;
/* Pump: one-time notice for people who arrive from the old /gymawy/ address */
(function () {
  if (window.__pumpMoved) return; window.__pumpMoved = 1;
  var q = location.search || '';
  if (!/[?&]moved=1(&|$)/.test(q)) return;
  try { history.replaceState(null, '', location.pathname + q.replace(/([?&])moved=1&?/, '$1').replace(/[?&]$/, '') + location.hash); } catch (e) {}
  var seen = null; try { seen = localStorage.getItem('pump_moved_seen'); } catch (e) {}
  if (seen) return;
  function show() {
    if (!document.body) return setTimeout(show, 200);
    var d = document.createElement('div');
    d.setAttribute('role', 'status');
    d.style.cssText = 'position:fixed;left:12px;right:12px;bottom:96px;z-index:9999;background:var(--card,#1a241f);color:var(--ink,#f3efe3);border:1px solid var(--acc,#e9c565);border-radius:16px;padding:14px 16px;box-shadow:0 12px 30px rgba(0,0,0,.45);font-size:14px;line-height:1.7;text-align:center';
    var lang = (typeof LANG !== 'undefined' && LANG === 'en');
    d.innerHTML = '<b>' + (lang ? 'Pump has a new address' : 'التطبيق اتنقل لرابط جديد ✓') + '</b><br>' +
      (lang ? 'If you added it to your Home Screen, remove the old icon and add it again from this page, once.' : 'لو كنت مثبّته على الشاشة الرئيسية، امسح الأيقونة القديمة وضيفه من الصفحة دي مرة واحدة. بياناتك زي ما هي.') +
      '<br><button type="button" style="margin-top:10px;padding:9px 22px;border-radius:999px;border:0;background:var(--acc,#e9c565);color:#101814;font-weight:800;font-family:inherit">' + (lang ? 'OK' : 'تمام') + '</button>';
    d.querySelector('button').onclick = function () { try { localStorage.setItem('pump_moved_seen', '1'); } catch (e) {} d.remove(); };
    document.body.appendChild(d);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show); else setTimeout(show, 1200);
})();

;
/* v71-theme-b.js — professional dark identity: charcoal surfaces, one calm steel accent,
   heavy type, big touch targets, numbers as the hero. Applies to the whole app (dark theme).
   Nothing here changes behaviour except the approved navigation change (five tabs).
   Palette lives in P below: change the colours in one place. */
(function () {
  'use strict';
  if (window.__pumpB) return; window.__pumpB = 1;

  var EN = false;
  try { EN = (typeof LANG !== 'undefined' && LANG === 'en'); } catch (e) {}
  function T(ar, en) { return EN ? en : ar; }

  /* first-screen headline — the one place it is written (line break kept for the layout) */
  var HEADLINE = {
    ar: ['خطة أكل وتمرين', 'مصممة لك'],
    en: ['Food and training', 'made for you.']
  };

  /* first-screen sub line */
  var SUB = {
    ar: 'خطة تمرين وأكل مبنية على بياناتك، وبتتحدّث معاك كل أسبوع',
    en: 'A training and food plan built on your data, updated with you every week.'
  };

  /* ---------------- palette ---------------- */
  /* The palette points at the app's own theme variables instead of fixed hex values, so the
     light/dark switch reaches every surface this file styles. The accent stays the app's yellow
     in dark; in light it follows --acc like the rest of the light theme. */
  var P = {
    bg: 'var(--bg)',
    card: 'var(--card)',
    soft: 'var(--soft)',
    ink: 'var(--ink)',
    mute: 'var(--mute)',
    dim: 'var(--mute)',
    line: 'var(--line)',
    acc: 'var(--acc)',
    accInk: 'var(--accfg)',
    accTint: 'var(--acc-tint)',
    accLine: 'var(--acc-line)',
    btn: 'var(--btn-fill)',
    btnInk: 'var(--btn-ink)',
    cta: 'linear-gradient(180deg,#ffeeb0,#ecc96b 44%,#c99f45)',
    ctaInk: '#150f05'
  };


  document.documentElement.classList.add(EN ? 'b-en' : 'b-ar');

  var CSS = ''
    /* palette: every surface the app already uses, re-pointed at the professional identity */
    + 'html,body{background:' + P.bg + ';color:' + P.ink + '}'
    + 'body{letter-spacing:-.01em}'
    + 'main{max-width:600px!important}'
    + '@media(min-width:1000px){main{max-width:1040px!important}}'

    /* cards */
    + '.card{background:' + P.card + '!important;border:1px solid ' + P.line + '!important;'
    + 'border-radius:18px!important;padding:18px!important;'
    + 'box-shadow:0 1px 0 rgba(255,255,255,.03) inset,0 20px 40px -32px rgba(0,0,0,.9)!important}'
    + '.card .dh b,.card h2,.card h3{font-weight:800!important;letter-spacing:-.02em}'

    /* buttons: solid light label on charcoal, big, no glow */
    + '.btn{min-height:54px!important;border-radius:14px!important;border:0!important;'
    + 'background:' + P.btn + '!important;color:' + P.btnInk + '!important;font-weight:800!important;'
    + 'font-size:16px!important;box-shadow:0 12px 28px -22px rgba(0,0,0,.9)!important}'
    + '.btn:active{transform:translateY(1px)}'
    + '.btn.sm{min-height:44px!important;font-size:13.5px!important;padding:0 16px!important}'
    + '.btn.ghost,.btn.sec{background:' + P.soft + '!important;color:' + P.ink + '!important;'
    + 'box-shadow:none!important;border:1px solid rgba(255,255,255,.12)!important}'

    /* the numbers are the hero */
    + '.rings .rg b,.rg b{font-weight:800!important;letter-spacing:-.03em;font-size:19px!important}'
    + '.rings .rg span,.rg span{font-size:9.5px!important;letter-spacing:.1em;text-transform:uppercase;'
    + 'color:' + P.mute + '!important;font-weight:700!important}'
    + '.dash{padding:20px 18px 16px!important}'
    + '.dash>.dh{border-bottom:1px solid ' + P.line + '!important;padding-bottom:14px!important}'
    + '.wbtn{border-radius:16px!important;background:' + P.soft + '!important;border:1px solid ' + P.line + '!important}'
    + '.wbtn button{background:' + P.btn + '!important;color:' + P.btnInk + '!important;font-weight:800!important}'

    /* muscle cards, chips, tabs inside cards */
    + '.pcard{border-radius:16px!important;background:' + P.soft + '!important;border:1px solid ' + P.line + '!important}'
    + '.pcard b{font-weight:800!important}'
    + '.tabs button.on,#pwp button.on{background:' + P.accTint + '!important;color:' + P.acc + '!important;'
    + 'font-weight:800!important;box-shadow:inset 0 0 0 1px ' + P.accLine + '!important}'

    /* forms */
    + 'input,select,textarea{background:' + P.soft + '!important;border:1px solid rgba(255,255,255,.1)!important;'
    + 'border-radius:12px!important;color:' + P.ink + '!important;min-height:48px}'
    + 'input:focus,select:focus,textarea:focus{outline:2px solid ' + P.accLine + '!important;outline-offset:1px}'
    + 'select option{background:' + P.soft + '!important;color:' + P.ink + '!important}'
    + 'select option:checked,#cf option:checked{background:none!important;background-image:none!important;background-color:' + P.accTint + '!important;box-shadow:inset 0 0 0 1px ' + P.accLine + '!important;color:' + P.acc + '!important}'
    + '#cf{height:auto!important;max-height:176px}'
    + 'summary{font-weight:800}'

    /* trial bar */
    + '#trialbar,.tbar{border-radius:16px!important;background:' + P.soft + '!important;'
    + 'border:1px solid ' + P.line + '!important;color:' + P.ink + '!important;padding:14px!important}'
    + '#trialbar .btn,.tbar .btn{background:' + P.btn + '!important;color:' + P.btnInk + '!important;min-height:42px!important}'

    /* ---------------- first screen ---------------- */
    + '#intro{background:#050806!important}'
    + '#intro .in-bg{height:44vh!important;bottom:auto!important;-webkit-mask-image:linear-gradient(180deg,#000 55%,transparent);mask-image:linear-gradient(180deg,#000 55%,transparent)}'
    + '#intro .in-bg img{filter:saturate(.55) contrast(1.1) brightness(.66)!important}'
    + '#intro .in-veil{background:linear-gradient(180deg,rgba(5,8,6,.45) 0%,rgba(5,8,6,.74) 42%,#050806 76%)!important}'
    + '#intro .in-grain{opacity:.1!important}'
    + '#intro .in-top{padding-top:calc(env(safe-area-inset-top,0px) + 18px)}'
    + '#intro .in-brand span{font-weight:800!important;letter-spacing:-.01em}'
    + '#intro .in-body{justify-content:flex-end!important;padding-bottom:30px}'
    + '#intro .in-kick{display:inline-flex!important;align-items:center;gap:8px;background:rgba(255,255,255,.05)!important;'
    + 'border:1px solid ' + P.accLine + '!important;border-radius:999px!important;padding:7px 14px!important;'
    + 'color:' + P.acc + '!important;font-size:11px!important;font-weight:700!important;letter-spacing:.16em!important}'
    + '#intro .in-kick i{display:none!important}'
    + '#intro .in-h{font-weight:800!important;letter-spacing:0!important;line-height:1.1!important;'
    + 'font-size:clamp(31px,8.4vw,44px)!important;margin-top:16px!important}'
    + 'html.b-en #intro .in-h{letter-spacing:-.035em!important;line-height:1.05!important}'
    + '#intro .in-p{color:#C0CAC3!important;font-size:15px!important;line-height:1.7!important;'
    + 'max-width:34ch!important;margin-top:12px!important}'
    + '#intro .in-cta{width:100%!important;min-width:0!important;justify-content:center!important;gap:10px!important;'
    + 'margin-top:22px!important;padding:0 22px!important;height:58px!important;border-radius:14px!important;'
    + 'background:' + P.btn + '!important;color:' + P.btnInk + '!important;font-weight:800!important;font-size:16.5px!important;'
    + 'box-shadow:0 16px 34px -26px rgba(0,0,0,.95)!important;border:0!important}'
    + '#intro .in-cta svg{display:none!important}'
    + '#intro .in-foot{margin-top:14px!important;font-size:11px!important;color:' + P.dim + '!important;letter-spacing:.08em}'
    + '#bstat{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:16px;width:100%}'
    + '#bstat div{background:var(--card);border:1px solid ' + P.line + ';border-radius:14px;padding:12px 8px;text-align:center}'
    + '#bstat b{display:block;font-size:20px;font-weight:800;letter-spacing:-.03em;color:' + P.ink + '}'
    + '#bstat span{font-size:9.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:' + P.mute + '}'
    + '@media(min-width:900px){'
    + '#intro .in-body{max-width:640px}'
    + '#intro .in-h{font-size:54px!important}'
    + '#intro .in-cta{width:auto!important;min-width:260px!important;align-self:flex-start!important}'
    + '#bstat{max-width:520px}'
    + '}'

    /* ---------------- ready-meals entry + screen ---------------- */
    + '#rmBtn .rmb{border-radius:16px!important;border:1px solid ' + P.line + '!important;'
    + 'background:' + P.card + '!important}'
    + '#rmBtn .rmb b{font-weight:800!important}'
    + 'html body #rm{background:' + P.bg + '!important}'
    + 'html body #rm .rm-top{background:rgba(7,10,9,.95)!important;border-bottom:1px solid ' + P.line + '!important}'
    + 'html body #rm .rm-h h2{font-weight:800!important;letter-spacing:-.02em!important;font-size:21px!important}'
    + 'html body #rm .rm-x{background:' + P.soft + '!important;border:1px solid rgba(255,255,255,.1)!important;color:' + P.ink + '!important}'
    + 'html body #rm .rm-s{background:' + P.soft + '!important;border:1px solid rgba(255,255,255,.1)!important;'
    + 'color:' + P.ink + '!important;border-radius:12px!important}'
    + 'html body #rm .rm-c button{background:' + P.soft + '!important;border:1px solid ' + P.line + '!important;'
    + 'color:' + P.mute + '!important;font-weight:700!important;padding:9px 15px!important}'
    + 'html body #rm .rm-c button.on{background:' + P.accTint + '!important;color:' + P.acc + '!important;'
    + 'border-color:' + P.accLine + '!important}'
    + 'html body #rm .rm-i{background:' + P.card + '!important;border:1px solid ' + P.line + '!important;'
    + 'border-radius:16px!important;padding:15px!important}'
    + 'html body #rm .rm-ic{background:' + P.soft + '!important;border:1px solid ' + P.line + '!important;color:' + P.acc + '!important}'
    + 'html body #rm .rm-n{font-weight:800!important;font-size:15px!important;letter-spacing:-.01em}'
    + 'html body #rm .rm-k{color:' + P.mute + '!important;font-weight:600!important}'
    + 'html body #rm .rm-i button[data-p]{background:' + P.soft + '!important;border:1px solid rgba(255,255,255,.1)!important;'
    + 'color:' + P.mute + '!important;font-weight:700!important}'
    + 'html body #rm .rm-i button[data-p].on{background:' + P.accTint + '!important;color:' + P.acc + '!important;'
    + 'border-color:' + P.accLine + '!important}'
    + 'html body #rm .rm-add{background:' + P.btn + '!important;color:' + P.btnInk + '!important;border:0!important;'
    + 'font-weight:800!important;border-radius:12px!important;min-height:42px!important;padding:0 16px!important}'
    + 'html body #rm .rm-toast{background:' + P.btn + '!important;color:' + P.btnInk + '!important;font-weight:800!important}'

    /* ---------------- five tabs, bigger targets, no overlap ---------------- */
    + '#bnav{width:min(560px,calc(100% - 20px))!important;bottom:10px!important;padding:6px!important;'
    + 'display:grid!important;grid-template-columns:repeat(5,1fr)!important;gap:2px!important;'
    + 'background:rgba(8,12,10,.94)!important;border:1px solid ' + P.line + '!important;'
    + 'border-radius:20px!important;box-shadow:0 22px 44px -24px rgba(0,0,0,.98)!important}'
    + '#bnav #b5,#bnav #b8{display:none!important}'
    + '#bnav button{min-height:56px!important;border-radius:14px!important;padding:6px 2px!important;'
    + 'font-size:11px!important;font-weight:700!important;gap:4px!important;color:' + P.mute + '!important}'
    + '#bnav button svg{width:24px!important;height:24px!important}'
    + '#bnav button.on{background:' + P.accTint + '!important;color:' + P.acc + '!important;font-weight:800!important}'
    + '#bnav button.on svg{color:' + P.acc + '!important}'
    + 'main{padding-bottom:calc(104px + env(safe-area-inset-bottom,0px))!important}'
    + '#bsheet{top:auto!important;bottom:calc(80px + env(safe-area-inset-bottom,0px))!important;'
    + 'max-height:calc(100vh - 180px)!important;overflow-y:auto!important;overscroll-behavior:contain;'
    + 'background:' + P.card + '!important;border:1px solid rgba(255,255,255,.1)!important;border-radius:18px!important}'
    + '#bsheet button{min-height:52px!important;font-size:15px!important;font-weight:700!important;'
    + 'border-radius:12px!important;color:' + P.ink + '!important}';

  var st = document.createElement('style');
  st.id = 'v71b';
  st.textContent = CSS;
  document.head.appendChild(st);

  /* ---------------- first screen: approved headline + real numbers ---------------- */
  function headline() {
    var h = document.querySelector('#intro .in-h');
    if (!h || h.getAttribute('data-bh') === '1') return;
    var lines = EN ? HEADLINE.en : HEADLINE.ar;
    h.innerHTML = '<span class="ln">' + lines[0] + '</span>'
      + '<span class="ln"><span class="gold">' + lines[1] + '</span></span>';
    h.setAttribute('data-bh', '1');
    var p = document.querySelector('#intro .in-p');
    if (p) { p.setAttribute('data-en', SUB.en); p.textContent = EN ? SUB.en : SUB.ar; }
  }

  function statStrip() {
    var body = document.querySelector('#intro .pump-after184') || document.querySelector('#intro .in-body');
    if (!body) return;
    /* v226: نفس أرقام counts.json في العربي والإنجليزي */
    var _C226 = window.PUMP_COUNTS || {};
    var meals = +_C226.meals || 0, dishes = +_C226.dishes || 0, _ex226 = +_C226.ex || 0;
    if (!meals) { try { meals = (window.RMEALS || []).length; } catch (e) {} }
    if (!dishes) { try { dishes = Object.keys(window.F || {}).length; } catch (e) {} }
    if (!_ex226) { try { _ex226 = (window.EX || []).length; } catch (e) {} }
    if (!meals || !dishes) return;
    var ex = document.getElementById('bstat');
    if (ex) { var bs = ex.querySelectorAll('b'); if (bs[0] && bs[0].textContent != meals) bs[0].textContent = meals; if (bs[2] && _ex226 && bs[2].textContent != _ex226) bs[2].textContent = _ex226; if (bs[1] && bs[1].textContent != dishes) bs[1].textContent = dishes; return; }
    var d = document.createElement('div');
    d.id = 'bstat';
    d.innerHTML = '<div><b>' + meals + '</b><span>' + T('وجبة', 'meals') + '</span></div>'
      + '<div><b>' + dishes + '</b><span>' + T('طبق', 'dishes') + '</span></div>'
      + '<div id="bstatExercises" data-pmp="1"><b>' + ((window.EX || []).length || '–') + '</b><span data-en="exercises" data-ar="تمرين">' + T('تمرين', 'exercises') + '</span></div>';
    var foot = body.querySelector('.in-foot');
    if (foot) body.insertBefore(d, foot); else body.appendChild(d);
  }

  /* ---------------- five tabs: coach and doctor move into "More" ---------------- */
  function tabs() {
    var sheet = document.getElementById('bsheet');
    if (!sheet || document.getElementById('bsCoach')) return;
    function mk(id, ar, en, call) {
      var b = document.createElement('button');
      b.id = id;
      b.setAttribute('data-en', en);
      b.textContent = EN ? en : ar;
      b.onclick = function () {
        try { call(); } catch (e) {}
        try { bMore(1); } catch (e2) {}
        setTimeout(markMore, 40);
      };
      return b;
    }
    sheet.insertBefore(mk('bsDoctor', 'دكتور', 'Doctor', function () { tab(8); }), sheet.firstChild);
    sheet.insertBefore(mk('bsCoach', 'مساعد التمرين', 'My training assistant', function () { tab(5); }), sheet.firstChild);
  }

  function markMore() {
    try {
      var open = ['v5', 'v8'].some(function (id) {
        var el = document.getElementById(id);
        return el && getComputedStyle(el).display !== 'none';
      });
      if (!open) return;
      var bm = document.getElementById('bm');
      if (!bm) return;
      var wrong = [].filter.call(document.querySelectorAll('#bnav button.on'), function (b) { return b !== bm; });
      if (!wrong.length && bm.classList.contains('on')) return;
      [].forEach.call(wrong, function (b) { b.classList.remove('on'); });
      if (!bm.classList.contains('on')) bm.classList.add('on');
    } catch (e) {}
  }

  function run() {
    headline();
    statStrip();
    tabs();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  setTimeout(run, 700);
  setTimeout(run, 2200);
  try { new MutationObserver(function () { run(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  try { new MutationObserver(markMore).observe(document.body, { attributes: true, subtree: true, attributeFilter: ['class', 'style'] }); } catch (e) {}
})();
