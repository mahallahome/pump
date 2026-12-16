/* v260-restore.js — يرجعك لمكانك.
   لما تفوت من التطبيق وتيجي راجع، بيفتح على نفس التاب اللي كنت فيه
   ونفس مكان التمرير (لو الشاشة فيها ليستة). مابيفتحش أي نافذة أو فورم
   كان نصّه، ولو أول مرة تستخدم التطبيق بتبدأ عادي من الأول. */
(function () {
  'use strict';
  if (window.__pumpRestore260) return;
  window.__pumpRestore260 = 1;

  var KEY = 'pump_nav_v260';
  var MAXAGE = 12 * 60 * 60 * 1000;   /* بعد ١٢ ساعة نبدأ عادي */
  var FLOW = { 16: 1 };               /* v16 = صمم برنامجك: باني نصّه، مانرجعش له */
  var TABS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];

  var saved = read();
  var restoring = false;
  var restored = false;

  /* v373: التاب المحفوظ بيتسجّل مع صاحب الحساب — عضو راجع بحساب تاني (أو أول دخول)
     ميفتحش على «المزيد» اللي كان فاتحها كضيف، بيبدأ من «خطتي». */
  function uid() {
    try {
      var s = JSON.parse(localStorage.getItem('gymawi_sb') || 'null');
      if (!s || !s.t) return '';
      var p = String(s.t).split('.')[1];
      if (!p) return '';
      var j = JSON.parse(atob(p.replace(/-/g, '+').replace(/_/g, '/')));
      return j.sub || '';
    } catch (e) { return ''; }
  }
  function read() {
    try {
      var d = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (d && typeof d === 'object' && +d.t > 0) return d;
    } catch (e) {}
    return null;
  }
  function write(o) {
    try { o.u = uid(); localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {}
  }
  function el(n) { return document.getElementById('v' + n); }
  function activeTab() {
    for (var i = 0; i < TABS.length; i++) {
      var e = el(TABS[i]);
      if (e && !e.classList.contains('hide')) return TABS[i];
    }
    return 1;
  }
  function yNow() { return window.pageYOffset || document.documentElement.scrollTop || 0; }
  function save(y) {
    if (restoring) return;
    write({ t: activeTab(), y: Math.max(0, Math.round(y == null ? yNow() : y)), at: Date.now() });
  }

  /* أي تاب جديد بيبدأ من فوق */
  function hookTab() {
    if (typeof window.tab !== 'function' || window.tab.__v260) return;
    var orig = window.tab;
    var wrapped = function () {
      var r = orig.apply(this, arguments);
      try { save(0); } catch (e) {}
      return r;
    };
    wrapped.__v260 = 1;
    window.tab = wrapped;
  }

  /* التمرير: نسجّل آخر مكان بهدوء */
  var queued = 0;
  function onScroll() {
    if (queued) return;
    queued = setTimeout(function () {
      queued = 0;
      save();
    }, 500);
  }

  /* أول تجربة أو أسئلة لسه مفتوحة: منقربش */
  function blocked() {
    var intro = document.getElementById('intro');
    if (intro && !intro.classList.contains('gone') && intro.offsetParent !== null) return true;
    var onb = document.getElementById('onb');
    if (onb && onb.classList.contains('on')) return true;
    return false;
  }

  function canRestore() {
    if (!saved) return false;
    var cu = uid();
    if (cu && saved.u !== cu) return false;      /* v373: تاب حساب تاني أو أول دخول */
    if (!(Date.now() - (+saved.at || 0) < MAXAGE)) return false;
    var n = +saved.t;
    if (!n || n < 1 || n > 19 || FLOW[n]) return false;
    if (blocked()) return false;
    return true;
  }

  function restore() {
    if (restored) return;
    if (!canRestore()) {
      restored = true;
      /* v373: أول دخول أو حساب مختلف → «خطتي» مش آخر تاب */
      try { if (uid() && (!saved || saved.u !== uid()) && typeof window.tab === 'function') window.tab(1); } catch (e) {}
      return;
    }
    restored = true;
    restoring = true;

    var n = +saved.t;
    var y = Math.max(0, +saved.y || 0);
    var stop = false;
    ['touchstart', 'pointerdown', 'wheel', 'keydown'].forEach(function (ev) {
      window.addEventListener(ev, function () { stop = true; }, { passive: true, once: true });
    });

    var again = 0;
    function goTab() {
      try { if (typeof window.tab === 'function') window.tab(n); } catch (e) {}
    }
    goTab();

    var tries = [0, 120, 300, 600, 1100, 1800, 2600];
    tries.forEach(function (d) {
      setTimeout(function () {
        if (stop) { restoring = false; return; }
        if (blocked()) { restoring = false; return; }
        var sec = el(n);
        if (!sec || sec.classList.contains('hide')) {
          /* التطبيق لسه بيقوم أو حد قفل التاب: نحاول تاني، وبعدين نسيب الشاشة اللي هي */
          if (again < 2) { again++; goTab(); return; }
          restoring = false;
          return;
        }
        var root = document.scrollingElement || document.documentElement;
        var max = (root.scrollHeight || 0) - window.innerHeight;
        if (y <= max + 8) window.scrollTo(0, y);
        if (d === tries[tries.length - 1]) {
          restoring = false;
          save(yNow());
        }
      }, d);
    });
  }

  function boot() {
    hookTab();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pagehide', function () { save(); });
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden') save();
    });
    setTimeout(restore, 30);
  }

  if (document.readyState === 'complete') {
    boot();
  } else {
    window.addEventListener('load', boot);
  }
})();
