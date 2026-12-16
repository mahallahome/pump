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
