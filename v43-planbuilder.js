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
          return '<button class="' + (d.sel[id] ? 'on' : '') + '" onclick="pbToggle(' + di + ',\'' + id + '\')">' + EXD[id][0] + '</button>';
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
