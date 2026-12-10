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
