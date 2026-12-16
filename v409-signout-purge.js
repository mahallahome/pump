/* v409-signout-purge.js — خصوصية: عند تسجيل الخروج أو تبديل المستخدم، شات المساعد وأسئلته
   مش بيفضلوا على الجهاز. البيانات على السيرفر زي ما هي؛ اللي بيتمسح هو نسخة الجهاز
   الخاصة بالحساب اللي خرج: pump_coach_log_<uid>، pump_coach_thread_<uid>، pump_assist_chat،
   وأي مفتاح شات/أسئلة تابع لنفس الـuid. مفيش لمس لأي حاجة تانية (الخطة والسجل مش هنا). */
(function () {
  'use strict';
  if (window.__pumpPurge409) return; window.__pumpPurge409 = 1;

  function uidOfSession(raw) {
    try {
      var s = raw ? JSON.parse(raw) : JSON.parse(localStorage.getItem('gymawi_sb') || 'null');
      if (!s || !s.t) return '';
      var p = String(s.t).split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      while (p.length % 4) p += '=';
      return JSON.parse(atob(p)).sub || '';
    } catch (e) { return ''; }
  }

  /* مفتاح تابع للحساب؟ (شات/أسئلة بس) */
  function isAcctChatKey(k, uid) {
    if (!k) return false;
    var chatish = /(coach|assist|chat|ask|question)/i.test(k);
    if (!chatish) return false;
    if (!uid) return true;                        /* من غير uid: أي مفتاح شات */
    return k.indexOf(uid) >= 0;
  }

  function purge(uid, why) {
    var gone = [];
    /* v418: مفتاح الضيف (من غير uid) — رسالة الترحيب الافتراضية بتفضل بعد الخروج */
    ['pump_coach_log_', 'pump_coach_thread_', 'pump_coach_log', 'pump_coach_thread'].forEach(function (k) {
      try { if (localStorage.getItem(k) !== null) { localStorage.removeItem(k); gone.push(k); } } catch (e) {}
      try { if (sessionStorage.getItem(k) !== null) { sessionStorage.removeItem(k); gone.push('s:' + k); } } catch (e) {}
    });
    try {
      for (var i = localStorage.length - 1; i >= 0; i--) {
        var k = localStorage.key(i);
        if (isAcctChatKey(k, uid)) { localStorage.removeItem(k); gone.push(k); }
      }
    } catch (e) {}
    try {
      for (var j = sessionStorage.length - 1; j >= 0; j--) {
        var sk = sessionStorage.key(j);
        if (isAcctChatKey(sk, uid)) { sessionStorage.removeItem(sk); gone.push('s:' + sk); }
      }
    } catch (e) {}
    try { window.__pumpPurge409Last = { uid: String(uid).slice(0, 8), why: why, keys: gone.length, at: Date.now() }; } catch (e) {}
    return gone.length;
  }

  /* ١) أي مسح لجلسة الدخول = خروج: نمسح شات الحساب اللي كان داخل */
  try {
    var ri = localStorage.removeItem;
    if (typeof ri === 'function' && !ri.__pump409) {
      var w = function (k) {
        if (k === 'gymawi_sb') { try { purge(uidOfSession(), 'signout'); } catch (e) {} }
        return ri.apply(this, arguments);
      };
      w.__pump409 = 1;
      localStorage.removeItem = w;
    }
  } catch (e) {}

  /* ٢) تبديل المستخدم: جلسة جديدة بـuid مختلف → نمسح شات الحساب القديم */
  try {
    var si = localStorage.setItem;
    if (typeof si === 'function' && !si.__pump409s) {
      var w2 = function (k, v) {
        try {
          if (k === 'gymawi_sb') {
            var before = uidOfSession(), after = uidOfSession(v);
            if (before && after && before !== after) purge(before, 'switch');
          }
        } catch (e) {}
        return si.apply(this, arguments);
      };
      w2.__pump409s = 1;
      localStorage.setItem = w2;
    }
  } catch (e) {}

  /* ٣) أي زر خروج بيمسح الجلسة من غير ما يعدّي على removeItem (احتياطي) */
  document.addEventListener('click', function (ev) {
    try {
      var t = ev.target;
      var txt = (t && (t.getAttribute && (t.getAttribute('onclick') || '')) || '') + ' ' + ((t && t.textContent) || '');
      if (!/خروج|logout|sign\s?out|تسجيل الخروج/i.test(txt)) return;
      var u = uidOfSession();
      setTimeout(function () { if (u && !localStorage.getItem('gymawi_sb')) purge(u, 'click'); }, 800);
    } catch (e) {}
  }, true);
})();
