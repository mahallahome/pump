/* جيماوي — تتبع التقدم (Progress: weight, measurements, photos) v31
   Storage: localStorage 'gymawi_prog' =
     { weight:[{d:'YYYY-MM-DD',kg}], meas:{part:[{d,v}]}, photos:[{id,d,kind,img}] }
*/
var PGKEY = 'gymawi_prog';
var PGPARTS = [
    ['neck', 'رقبة', 'Neck'],
    ['chest', 'صدر', 'Chest'],
    ['arm', 'ذراع', 'Arm'],
    ['waist', 'خصر', 'Waist'],
    ['hip', 'ورك', 'Hip'],
    ['thigh', 'فخذ', 'Thigh']
];
var PGMPICK = 'waist';
var PGVIEW = '';
var PGMSG = '';

function pgT(ar, en) { return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar; }

function pgLoad() {
    try {
        var d = JSON.parse(localStorage.getItem(PGKEY) || 'null');
        if (d && typeof d === 'object') {
            if (!Array.isArray(d.weight)) d.weight = [];
            if (!d.meas || typeof d.meas !== 'object') d.meas = {};
            if (!Array.isArray(d.photos)) d.photos = [];
            return d;
        }
    } catch (e) {}
    return { weight: [], meas: {}, photos: [] };
}

function pgSave(d) {
    try {
        localStorage.setItem(PGKEY, JSON.stringify(d));
        return true;
    } catch (e) {
        PGMSG = pgT('المساحة على جهازك خلصت — امسح صور قديمة وحاول تاني.', 'Device storage is full — delete old photos and try again.');
        return false;
    }
}

function pgEsc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function pgPartName(key) {
    for (var i = 0; i < PGPARTS.length; i++) if (PGPARTS[i][0] === key) return pgT(PGPARTS[i][1], PGPARTS[i][2]);
    return key;
}

/* ---------- weight ---------- */
function pgAddWeight() {
    var kg = parseFloat(($('pgw') || {}).value);
    var day = (($('pgwd') || {}).value) || ckDay();
    if (!(kg > 20 && kg < 400)) {
        PGMSG = pgT('اكتب وزن صحيح بالكيلو.', 'Enter a valid weight in kg.');
        pgDraw();
        return;
    }
    var d = pgLoad();
    d.weight = d.weight.filter(function(w) { return w.d !== day; });
    d.weight.push({ d: day, kg: Math.round(kg * 10) / 10 });
    d.weight.sort(function(a, b) { return a.d < b.d ? -1 : 1; });
    if (pgSave(d)) PGMSG = pgT('اتسجّل ✅', 'Saved ✅');
    pgDraw();
}

function pgDelWeight(day) {
    var d = pgLoad();
    d.weight = d.weight.filter(function(w) { return w.d !== day; });
    pgSave(d);
    pgDraw();
}

function pgWStats() {
    var w = pgLoad().weight;
    if (!w.length) return null;
    var first = w[0], last = w[w.length - 1], min = 1e9;
    w.forEach(function(p) { if (p.kg < min) min = p.kg; });
    return { first: first, last: last, min: min, change: Math.round((last.kg - first.kg) * 10) / 10, n: w.length };
}

/* ---------- measurements ---------- */
function pgPickMeas(k) { PGMPICK = k; pgDraw(); }

function pgAddMeas() {
    var v = parseFloat(($('pgmv') || {}).value);
    var day = (($('pgmd') || {}).value) || ckDay();
    if (!(v > 10 && v < 300)) {
        PGMSG = pgT('اكتب مقاس صحيح بالسنتيمتر.', 'Enter a valid measurement in cm.');
        pgDraw();
        return;
    }
    var d = pgLoad();
    if (!Array.isArray(d.meas[PGMPICK])) d.meas[PGMPICK] = [];
    d.meas[PGMPICK] = d.meas[PGMPICK].filter(function(m) { return m.d !== day; });
    d.meas[PGMPICK].push({ d: day, v: Math.round(v * 10) / 10 });
    d.meas[PGMPICK].sort(function(a, b) { return a.d < b.d ? -1 : 1; });
    if (pgSave(d)) PGMSG = pgT('اتسجّل ✅', 'Saved ✅');
    pgDraw();
}

function pgDelMeas(part, day) {
    var d = pgLoad();
    d.meas[part] = (d.meas[part] || []).filter(function(m) { return m.d !== day; });
    pgSave(d);
    pgDraw();
}

function pgMeasLatest() {
    var d = pgLoad(), out = {};
    PGPARTS.forEach(function(p) {
        var arr = d.meas[p[0]] || [];
        if (arr.length) out[p[0]] = arr[arr.length - 1];
    });
    return out;
}

/* ---------- photos ---------- */
var PGPHOTOKIND = 'progress';

function pgPhotoBtn(kind) {
    PGPHOTOKIND = kind;
    var inp = $('pgfile');
    if (inp) inp.click();
}

function pgPhotoChosen(input) {
    var f = input.files && input.files[0];
    if (!f) return;
    var reader = new FileReader();
    reader.onload = function() {
        var img = new Image();
        img.onload = function() {
            var max = 900, w = img.width, h = img.height;
            var sc = Math.min(1, max / Math.max(w, h));
            var cw = Math.round(w * sc), ch = Math.round(h * sc);
            var cv = document.createElement('canvas');
            cv.width = cw; cv.height = ch;
            cv.getContext('2d').drawImage(img, 0, 0, cw, ch);
            var url;
            try { url = cv.toDataURL('image/jpeg', 0.65); } catch (e) { url = null; }
            if (!url) {
                PGMSG = pgT('الصورة دي مش متاحة.', 'Could not read this photo.');
                pgDraw();
                return;
            }
            var d = pgLoad();
            d.photos.push({ id: 'p' + Date.now(), d: ckDay(), kind: PGPHOTOKIND, img: url });
            if (pgSave(d)) PGMSG = pgT('الصورة اتحفظت على جهازك ✅', 'Photo saved on your device ✅');
            pgDraw();
        };
        img.onerror = function() {
            PGMSG = pgT('الصورة دي مش متاحة.', 'Could not read this photo.');
            pgDraw();
        };
        img.src = reader.result;
    };
    reader.readAsDataURL(f);
    input.value = '';
}

function pgDelPhoto(id) {
    var d = pgLoad();
    d.photos = d.photos.filter(function(p) { return p.id !== id; });
    pgSave(d);
    if (PGVIEW === id) PGVIEW = '';
    pgDraw();
}

function pgViewPhoto(id) { PGVIEW = PGVIEW === id ? '' : id; pgDraw(); }

function pgKindName(k) {
    return k === 'before' ? pgT('قبل', 'Before') : k === 'after' ? pgT('بعد', 'After') : pgT('تقدم', 'Progress');
}

/* ---------- chart ---------- */
function pgChart(pts, unit) {
    var pts2 = pts.slice(-30);
    if (pts2.length < 2) return '<div class="note">' + pgT('سجّل مرتين على الأقل عشان يظهر خط التقدم.', 'Log at least twice to see the progress line.') + '</div>';
    var W = 320, H = 110, max = -1e9, min = 1e9;
    pts2.forEach(function(p) { if (p.v > max) max = p.v; if (p.v < min) min = p.v; });
    if (min === max) min = max - 1;
    var path = '', dots = '';
    pts2.forEach(function(p, i) {
        var x = 16 + i * ((W - 32) / (pts2.length - 1));
        var y = H - 24 - (p.v - min) / (max - min) * (H - 44);
        path += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
        dots += '<circle class="wp" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3"><title>' + p.d + ': ' + p.v + unit + '</title></circle>';
    });
    function shortD(ds) { return ds.slice(8, 10) + '/' + ds.slice(5, 7); }
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;display:block"><path class="wl" d="' + path + '"/>' + dots +
        '<text x="16" y="14" class="tx" style="direction:ltr">' + max + unit + '</text>' +
        '<text x="' + (W - 16) + '" y="14" text-anchor="end" class="tx" style="direction:ltr">' + min + unit + '</text>' +
        '<text x="16" y="' + (H - 6) + '" class="tx" style="direction:ltr">' + shortD(pts2[0].d) + '</text>' +
        '<text x="' + (W - 16) + '" y="' + (H - 6) + '" text-anchor="end" class="tx" style="direction:ltr">' + shortD(pts2[pts2.length - 1].d) + '</text></svg>';
}

/* ---------- draw ---------- */
function pgDraw() {
    var box = $('pgbox');
    if (!box) return;
    var d = pgLoad(), today = ckDay();
    var st = pgWStats();
    var html = '';

    /* header */
    html += '<div class="card"><h2>' + pgT('تقدمي 📈', 'My progress 📈') + '</h2>' +
        '<p class="sub">' + pgT('وزنك ومقاساتك وصورك قبل وبعد — كلها على جهازك بس.', 'Your weight, measurements and before/after photos — all stored on your device only.') + '</p>' +
        '<div class="stats" style="grid-template-columns:repeat(3,1fr)">' +
        '<div class="p"><b>' + (st ? st.last.kg : '—') + '</b><span>' + pgT('الوزن الحالي (كجم)', 'current weight (kg)') + '</span></div>' +
        '<div><b>' + (st ? (st.change > 0 ? '+' : '') + st.change : '—') + '</b><span>' + pgT('التغير من البداية', 'change from start') + '</span></div>' +
        '<div><b>' + d.photos.length + '</b><span>' + pgT('صورة', 'photos') + '</span></div>' +
        '</div></div>';

    /* weight card */
    html += '<div class="card"><h2>' + pgT('الوزن ⚖️', 'Weight ⚖️') + '</h2>';
    html += '<div class="row" style="margin-bottom:8px;align-items:center">' +
        '<input id="pgw" inputmode="decimal" placeholder="' + pgT('الوزن (كجم)', 'Weight (kg)') + '">' +
        '<input id="pgwd" type="date" value="' + today + '">' +
        '<button class="btn sm" style="flex:0 0 auto" onclick="pgAddWeight()">' + pgT('سجّل', 'Add') + '</button></div>';
    if (st) {
        html += pgChart(d.weight.map(function(p) { return { d: p.d, v: p.kg }; }), pgT(' كجم', ' kg'));
        html += '<div class="note" style="margin-top:6px">' + pgT('البداية: ', 'Start: ') + st.first.kg + pgT(' كجم (', ' kg (') + st.first.d + ')' +
            ' · ' + pgT('أقل وزن: ', 'Lowest: ') + st.min + pgT(' كجم', ' kg') + ' · ' + st.n + pgT(' تسجيلة', ' entries') + '</div>';
        var recent = d.weight.slice(-8).reverse();
        recent.forEach(function(p) {
            html += '<div class="it"><div><b>' + p.kg + pgT(' كجم', ' kg') + '</b><br><em>' + p.d + '</em></div>' +
                '<div class="r"><button class="x" onclick="pgDelWeight(\'' + p.d + '\')">×</button></div></div>';
        });
    } else {
        html += '<div class="note">' + pgT('سجّل وزنك أول مرة عشان نبدأ نرسم خط التقدم.', 'Log your weight once to start the progress line.') + '</div>';
    }
    html += '</div>';

    /* measurements card */
    html += '<div class="card"><h2>' + pgT('المقاسات 📏', 'Measurements 📏') + '</h2>';
    html += '<div class="chips" style="flex-wrap:wrap;margin-bottom:8px">' + PGPARTS.map(function(p) {
        return '<button class="chip' + (PGMPICK === p[0] ? ' on' : '') + '" onclick="pgPickMeas(\'' + p[0] + '\')">' + pgT(p[1], p[2]) + '</button>';
    }).join('') + '</div>';
    html += '<div class="row" style="margin-bottom:8px;align-items:center">' +
        '<input id="pgmv" inputmode="decimal" placeholder="' + pgT('المقاس (سم)', 'Size (cm)') + '">' +
        '<input id="pgmd" type="date" value="' + today + '">' +
        '<button class="btn sm" style="flex:0 0 auto" onclick="pgAddMeas()">' + pgT('سجّل', 'Add') + '</button></div>';
    var latest = pgMeasLatest(), hasAny = Object.keys(latest).length;
    if (hasAny) {
        html += '<div class="stats" style="grid-template-columns:repeat(3,1fr);margin-bottom:8px">' + PGPARTS.filter(function(p) { return latest[p[0]]; }).map(function(p) {
            return '<div><b>' + latest[p[0]].v + '</b><span>' + pgT(p[1], p[2]) + '</span></div>';
        }).join('') + '</div>';
        var arr = d.meas[PGMPICK] || [];
        if (arr.length) {
            html += '<h3 style="margin:6px 0 4px">' + pgPartName(PGMPICK) + '</h3>' +
                pgChart(arr.map(function(m) { return { d: m.d, v: m.v }; }), pgT(' سم', ' cm'));
            arr.slice(-6).reverse().forEach(function(m) {
                html += '<div class="it"><div><b>' + m.v + pgT(' سم', ' cm') + '</b><br><em>' + m.d + '</em></div>' +
                    '<div class="r"><button class="x" onclick="pgDelMeas(\'' + PGMPICK + '\',\'' + m.d + '\')">×</button></div></div>';
            });
        }
    } else {
        html += '<div class="note">' + pgT('اختار مقاس وسجّله كل أسبوعين مثلًا.', 'Pick a measurement and log it every couple of weeks.') + '</div>';
    }
    html += '</div>';

    /* photos card */
    html += '<div class="card"><h2>' + pgT('صور قبل وبعد 📸', 'Before & after photos 📸') + '</h2>' +
        '<p class="sub">' + pgT('الصور بتتصغّر وتتحفظ على جهازك بس — مش بتترفع لأي سيرفر.', 'Photos are compressed and stored on your device only — never uploaded.') + '</p>';
    html += '<input type="file" id="pgfile" accept="image/*" style="display:none" onchange="pgPhotoChosen(this)">';
    html += '<div class="row" style="margin-bottom:8px">' +
        '<button class="btn sm out" onclick="pgPhotoBtn(\'before\')">+ ' + pgT('قبل', 'Before') + '</button>' +
        '<button class="btn sm out" onclick="pgPhotoBtn(\'after\')">+ ' + pgT('بعد', 'After') + '</button>' +
        '<button class="btn sm out" onclick="pgPhotoBtn(\'progress\')">+ ' + pgT('تقدم', 'Progress') + '</button></div>';

    /* compare: first before vs latest after */
    var befores = d.photos.filter(function(p) { return p.kind === 'before'; });
    var afters = d.photos.filter(function(p) { return p.kind === 'after'; });
    if (befores.length && afters.length) {
        var b = befores[0], a = afters[afters.length - 1];
        html += '<div class="row" style="align-items:stretch;margin-bottom:8px">' +
            '<div style="flex:1;text-align:center"><div class="note">' + pgT('قبل', 'Before') + ' · ' + b.d + '</div>' +
            '<img src="' + b.img + '" style="width:100%;border-radius:12px;border:1px solid var(--line)" onclick="pgViewPhoto(\'' + b.id + '\')"></div>' +
            '<div style="flex:1;text-align:center"><div class="note">' + pgT('بعد', 'After') + ' · ' + a.d + '</div>' +
            '<img src="' + a.img + '" style="width:100%;border-radius:12px;border:1px solid var(--line)" onclick="pgViewPhoto(\'' + a.id + '\')"></div></div>';
    }

    if (d.photos.length) {
        html += '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">';
        d.photos.slice().reverse().forEach(function(p) {
            html += '<div style="position:relative">' +
                '<img src="' + p.img + '" style="width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:10px;border:1px solid var(--line);cursor:pointer" onclick="pgViewPhoto(\'' + p.id + '\')">' +
                '<div class="note" style="font-size:10px;text-align:center">' + pgKindName(p.kind) + ' · ' + p.d + '</div>' +
                '<button class="x" style="position:absolute;top:4px;inset-inline-end:4px;background:rgba(0,0,0,.55);color:#fff" onclick="pgDelPhoto(\'' + p.id + '\')">×</button></div>';
        });
        html += '</div>';
        if (PGVIEW) {
            var vp = null;
            d.photos.forEach(function(p) { if (p.id === PGVIEW) vp = p; });
            if (vp) html += '<div style="margin-top:10px;text-align:center"><div class="note">' + pgKindName(vp.kind) + ' · ' + vp.d + '</div>' +
                '<img src="' + vp.img + '" style="width:100%;border-radius:12px;border:1px solid var(--line)" onclick="pgViewPhoto(\'' + vp.id + '\')"></div>';
        }
    }
    html += '</div>';

    html += '<div class="note" id="pgmsg" style="text-align:center">' + PGMSG + '</div>';
    PGMSG = '';
    box.innerHTML = html;
}

/* ---- integration: tab(), wipe(), boot ---- */
(function() {
    var _tab = tab;
    tab = function(n) {
        _tab(n);
        var v10 = $('v10');
        if (v10) v10.className = n === 10 ? '' : 'hide';
        var bm = $('bm');
        if (n === 10 && bm) bm.className = 'on';
        if (n === 10) pgDraw();
    };
    var _wipe = wipe;
    wipe = function() {
        _wipe.apply(this, arguments);
        try { localStorage.removeItem(PGKEY); } catch (e) {}
        PGVIEW = '';
        pgDraw();
    };
    window.addEventListener('load', function() { pgDraw(); });
})();
