/* The matcher. v86-lang-fix.js calls window.__pumpNamePass(on) at the end of every pass,
   so names and the UI dictionary are applied in one place and never fight each other.
   Whole-name matching only: a name is matched when the whole text (or a whole segment
   between punctuation) is that name. No substring matching, so "تمر" can never eat "تمرين". */
(function () {
  'use strict';
  var AR = /[\u0600-\u06FF]/;
  var MAP = Object.create(null), NOTREADY = Object.create(null);
  var UNITS = {
    'بيضة': 'egg', 'بياضة': 'egg white', 'سكوب': 'scoop', 'رغيف': 'loaf', 'رغيف صغير': 'small loaf',
    'موزة': 'banana', 'تمرة': 'date', 'مثلث': 'triangle', 'كوباية': 'cup', 'كوب': 'cup',
    'فنجان': 'cup', 'علبة': 'can', 'بار': 'bar', 'قرص': 'piece', 'شريحة': 'slice', 'طبق': 'plate',
    'ورقة': 'leaf', 'حبة': 'piece', 'تفاحة': 'apple', 'برتقالة': 'orange', 'معلقة': 'spoon',
    'قطعة': 'piece', 'كيس': 'bag', 'ساندوتش': 'sandwich'
  };
  var ready = false, URE = null;

  function build() {
    if (ready) return true;
    var src = window.PUMP_EN_NAMES || [], i, p, ar, en;
    for (i = 0; i < src.length; i++) {
      p = src[i].indexOf('|');
      if (p < 1) continue;
      ar = src[i].slice(0, p); en = src[i].slice(p + 1);
      if (ar && en) MAP[ar] = en;
    }
    (window.PUMP_EN_NOTREADY || []).forEach(function (a) { NOTREADY[a] = 1; });
    var uk = Object.keys(UNITS).sort(function (a, b) { return b.length - a.length; });
    var esc = function (s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); };
    URE = new RegExp('(^|[^\\u0600-\\u06FF])(' + uk.map(esc).join('|') + ')(?![\\u0600-\\u06FF])', 'g');
    ready = true;
    return true;
  }

  /* a whole segment: exact name, or units inside it ("≈ 1.5 ساندوتش") */
  function seg(s) {
    var t = s.trim();
    if (!t || !AR.test(t)) return s;
    if (MAP[t]) return s.replace(t, MAP[t]);
    if (NOTREADY[t]) return '';
    return s.replace(URE, function (m, pre, k) { return pre + (UNITS[k] || k); });
  }

  var DELIM = /([—–·|,،;:\/\(\)\[\]]|\s{2,})/;

  function translate(s) {
    if (!s || !AR.test(s)) return s;
    var lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0];
    var core = s.slice(lead.length, s.length - tail.length);
    if (MAP[core]) return lead + MAP[core] + tail;
    if (NOTREADY[core]) return '';          /* not ready: never show it in English mode */
    var parts = s.split(DELIM);
    for (var i = 0; i < parts.length; i += 2) parts[i] = seg(parts[i]);
    return parts.join('');
  }

  /* the one call v86 makes before its word dictionary: a whole name wins over word-by-word */
  window.pumpNameTranslate = function (s) {
    if (!s || !AR.test(s) || !build()) return null;
    var t = translate(s);
    return t === s ? null : t;
  };

  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];

  window.__pumpNamePass = function (on) {
    if (!on || !build()) return;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n, v, t;
    while ((n = w.nextNode())) {
      v = n.nodeValue;
      if (!v || !AR.test(v)) continue;
      t = translate(v);
      if (t !== v) n.nodeValue = t;
    }
    var els = document.querySelectorAll('[placeholder],[title],[aria-label],[alt]');
    for (var i = 0; i < els.length; i++) {
      for (var k = 0; k < ATTRS.length; k++) {
        var a = ATTRS[k], val = els[i].getAttribute(a);
        if (!val || !AR.test(val)) continue;
        var out = translate(val);
        if (out !== val) els[i].setAttribute(a, out);
      }
    }
  };
})();
