/* جيماوي — قايمة المشتريات (auto weekly shopping list) v34
   Storage: localStorage 'gymawi_shop' = {gen:'YYYY-MM-DD', items:{name:grams}, checked:{name:1}, custom:[name]}
   Feeds off weekGen(): every time a weekly plan is generated, the list refreshes (checks kept by item name).
*/
var SHKEY = 'gymawi_shop';
var SHMSG = '';

function shT(ar, en) { return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar; }

function shLoad() {
    try {
        var d = JSON.parse(localStorage.getItem(SHKEY) || 'null');
        if (d && typeof d === 'object') {
            if (!d.items) d.items = {};
            if (!d.checked) d.checked = {};
            if (!Array.isArray(d.custom)) d.custom = [];
            return d;
        }
    } catch (e) {}
    return { gen: '', items: {}, checked: {}, custom: [] };
}

function shSave(d) { try { localStorage.setItem(SHKEY, JSON.stringify(d)); } catch (e) {} }

function shEsc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/* classify a food name into a shopping aisle */
function shCat(name) {
    var n = String(name || '');
    if (/فراخ|صدور|لحم|مفروم|بيض|سمك|تونة|سلمون|جمبري|حمام|ديك رومي|بوري|قاروص|زبادي|زبادى|جبن|جبنة|قريش|بياض|استيك|كبدة|بروتين|واي|سردين|كباب|كفتة|هوت دوج|chicken|meat|beef|egg\b|fish|tuna|salmon|shrimp|yogurt|cheese|cottage|quark|protein|whey|casein|sardine|kebab|liver|turkey|hot dog|kofta|steak|tilapia|omelet|omelette|pigeon|sea bass/i.test(n)) return 0;
    if (/رز|أرز|ارز|مكرونة|مكرونه|شوفان|عيش|توست|بطاطس|بطاطا|فول|عدس|حمص|فاصوليا|كينوا|بليلة|دقيق|شعيرية|برغل|فريك|ذرة|كورن فليكس|طعمية|لوبيا|rice|pasta|oat|bread|toast|potato|lentil|chickpea|bean|quinoa|flour|bulgur|corn flake|koshari|ful |falafel|freekeh|peas\b/i.test(n)) return 1;
    if (/زيت|زيتون|سمن|زبدة|مكسرات|لوز|عين جمل|فول سوداني|تمر|عسل|أفوكادو|افوكادو|طحينة|\boil|olive|butter|nuts|almond|peanut|date|honey|avocado|tahini/i.test(n)) return 2;
    if (/خضار|طماطم|خيار|خس|جزر|بروكلي|سبانخ|فلفل|بصل|تفاح|موز|برتقال|فراولة|عنب|رمان|جرجير|كوسة|باذنجان|ليمون|جوافة|ملوخية|كنتالوب|بطيخ|مانجا|مانجو|كمثرى|vegetable|salad|tomato|cucumber|lettuce|carrot|broccoli|spinach|pepper|onion|apple|banana|orange|strawberr|grape|pomegranate|lemon|guava|molokhia|cantaloupe|watermelon|mango|pear|zucchini|eggplant/i.test(n)) return 3;
    return 4;
}

var SHCATS = [
    ['بروتينات 🥩', 'Protein 🥩'],
    ['نشويات وكارب 🍚', 'Carbs 🍚'],
    ['دهون وصوصات 🫒', 'Fats & extras 🫒'],
    ['خضار وفاكهة 🥦', 'Veggies & fruit 🥦'],
    ['أخرى', 'Other']
];

/* scrape the freshly generated week shopping list from the weekly tab DOM */
function shRefreshFromWeek() {
    var wk = $('wk');
    if (!wk) return;
    var dets = wk.querySelectorAll('details');
    var last = dets[dets.length - 1];
    if (!last) return;
    var lis = last.querySelectorAll('li');
    if (!lis.length) return;
    var items = {};
    lis.forEach(function(li) {
        var t = (li.textContent || '').trim();
        var m = /^(.*):\s*(\d+)\s*جم\s*$/.exec(t);
        if (m) items[m[1].trim()] = +m[2];
    });
    if (!Object.keys(items).length) return;
    var d = shLoad();
    d.gen = ckDay();
    d.items = items;
    /* keep checks only for items still on the list */
    var ck = {};
    Object.keys(items).forEach(function(n) { if (d.checked[n]) ck[n] = 1; });
    d.checked = ck;
    shSave(d);
    SHMSG = shT('القايمة اتحدثت مع خطة الأسبوع الجديدة ✅', 'List refreshed with the new week ✅');
}

function shToggle(n) {
    var d = shLoad();
    if (d.checked[n]) delete d.checked[n];
    else d.checked[n] = 1;
    shSave(d);
    shDraw();
}

function shAddCustom() {
    var inp = $('shnew'), v = inp ? inp.value.trim() : '';
    if (!v) return;
    var d = shLoad();
    if (d.custom.indexOf(v) < 0) d.custom.push(v);
    shSave(d);
    shDraw();
}

function shDelCustom(i) {
    var d = shLoad();
    d.custom.splice(i, 1);
    shSave(d);
    shDraw();
}

function shClearChecked() {
    var d = shLoad();
    d.checked = {};
    shSave(d);
    SHMSG = shT('اتمسحت العلامات.', 'Checkmarks cleared.');
    shDraw();
}

function shFmtG(g) {
    return g >= 1000 ? (Math.round(g / 100) / 10) + shT(' كجم', ' kg') : g + shT(' جم', ' g');
}

function shDraw() {
    var box = $('shbox');
    if (!box) return;
    var d = shLoad();
    var names = Object.keys(d.items).sort(function(a, b) { return shCat(a) - shCat(b) || (a < b ? -1 : 1); });
    var html = '';

    html += '<div class="card"><h2>' + shT('مشترياتي 🛒', 'My shopping list 🛒') + '</h2>' +
        '<p class="sub">' + shT('بتتعمل لوحدها من خطة أسبوعك، وعلّم على اللي اشتريته.', 'Built automatically from your weekly plan — check off what you bought.') + '</p>';
    if (!names.length) {
        html += '<p class="sub">' + shT('لسه مفيش قايمة — اعمل خطة أسبوع الأول من تبويبة «أسبوعي» وهتلاقي المشتريات هنا جاهزة.', 'No list yet — generate a weekly plan from the Weekly tab and your shopping list appears here.') + '</p>' +
            '<button class="btn" onclick="tab(6)">' + shT('روح لخطة الأسبوع', 'Go to the weekly plan') + '</button>';
    }
    html += '</div>';

    if (names.length) {
        var doneCount = 0, total = names.length + d.custom.length;
        names.forEach(function(n) { if (d.checked[n]) doneCount++; });
        d.custom.forEach(function(n) { if (d.checked[n]) doneCount++; });
        html += '<div class="card"><div class="dh"><h2>' + shT('قايمة الأسبوع', "This week's list") + '</h2><span class="note">' + doneCount + '/' + total + '</span></div>' +
            '<div class="note" style="margin-bottom:8px">' + shT('اتعملت يوم ', 'Generated ') + d.gen + '</div>';
        for (var c = 0; c < SHCATS.length; c++) {
            var catNames = names.filter(function(n) { return shCat(n) === c; });
            if (!catNames.length) continue;
            html += '<h3 style="margin:10px 0 4px">' + shT(SHCATS[c][0], SHCATS[c][1]) + '</h3>';
            catNames.forEach(function(n) {
                var ck = d.checked[n];
                html += '<div class="it" style="cursor:pointer' + (ck ? ';opacity:.5;text-decoration:line-through' : '') + '" onclick="shToggle(\'' + shEsc(n).replace(/'/g, "\\'") + '\')">' +
                    '<div>' + shEsc(n) + '</div><div class="r"><span class="tag">' + shFmtG(d.items[n]) + '</span> ' + (ck ? '✅' : '◻️') + '</div></div>';
            });
        }
        if (d.custom.length) {
            html += '<h3 style="margin:10px 0 4px">' + shT('ضفتها بنفسي', 'My additions') + '</h3>';
            d.custom.forEach(function(n, i) {
                var ck = d.checked[n];
                html += '<div class="it" style="cursor:pointer' + (ck ? ';opacity:.5;text-decoration:line-through' : '') + '" onclick="shToggle(\'' + shEsc(n).replace(/'/g, "\\'") + '\')">' +
                    '<div>' + shEsc(n) + '</div><div class="r">' + (ck ? '✅' : '◻️') + ' <button class="x" onclick="event.stopPropagation();shDelCustom(' + i + ')">×</button></div></div>';
            });
        }
        html += '<div class="row" style="margin-top:10px">' +
            '<input id="shnew" placeholder="' + shT('ضيف حاجة ناقصة…', 'Add something missing…') + '">' +
            '<button class="btn sm" style="flex:0 0 auto" onclick="shAddCustom()">' + shT('ضيف', 'Add') + '</button></div>';
        if (doneCount) html += '<button class="btn out" onclick="shClearChecked()">' + shT('امسح العلامات', 'Clear checkmarks') + '</button>';
        html += '</div>';
    }

    html += '<div class="note" style="text-align:center">' + SHMSG + '</div>';
    SHMSG = '';
    box.innerHTML = html;
}

/* integration: wrap weekGen, tab(), wipe(), boot */
(function() {
    if (typeof weekGen === 'function') {
        var _wg = weekGen;
        weekGen = function() {
            _wg.apply(this, arguments);
            try { shRefreshFromWeek(); } catch (e) {}
            shDraw();
        };
    }
    var _tab = tab;
    tab = function(n) {
        _tab(n);
        var v13 = $('v13');
        if (v13) v13.className = n === 13 ? '' : 'hide';
        var bm = $('bm');
        if (n === 13 && bm) bm.className = 'on';
        if (n === 13) shDraw();
    };
    var _wipe = wipe;
    wipe = function() {
        _wipe.apply(this, arguments);
        try { localStorage.removeItem(SHKEY); } catch (e) {}
        shDraw();
    };
    window.addEventListener('load', function() { shDraw(); });
})();
