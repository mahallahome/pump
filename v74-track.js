/* v74-track.js — تتبع زوار مجهول (بند 5): صفحات، بحث من غير نتيجة، نقطة الخروج.
   مفيش أي بيانات شخصية: السيرفر بيبني بصمة من IP + المتصفح + اليوم، والعميل بيبعت الحدث بس.
   بيستثني متصفحاتنا: لو المتصفح متعلّم كصاحب الحساب أو أدمن مش بيبعت حاجة. */
(function () {
  'use strict';
  if (window.__pumpTrack) return; window.__pumpTrack = 1;
  var CFG = window.GCFG || {};
  var URL_ = CFG.url || 'https://gipkthnbydelqnfwpjao.supabase.co';
  var KEY = CFG.anon || '';
  if (!KEY) return;

  function owner() {
    try { return localStorage.getItem('pump_owner') === '1' || localStorage.getItem('gymawi_noc') === '1'; }
    catch (e) { return false; }
  }
  function send(kind, path, query, depth) {
    if (owner()) return;
    try {
      fetch(URL_ + '/rest/v1/rpc/log_event', {
        method: 'POST', keepalive: true,
        headers: { apikey: KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_kind: kind, p_path: path || '', p_query: query || '', p_depth: depth || 0 })
      }).catch(function () {});
    } catch (e) {}
  }
  function where() {
    var t = '';
    try {
      var b = document.querySelector('#bnav button.on, #bnav button[aria-current="true"]');
      t = b ? (b.innerText || '').trim().slice(0, 40) : '';
    } catch (e) {}
    var h = (location.hash || '').replace(/^#/, '').slice(0, 60);
    return (t ? t : 'home') + (h ? '/' + h : '');
  }

  var last = '';
  function view() {
    var p = where();
    if (p === last) return;
    last = p;
    send('view', p);
  }
  window.addEventListener('load', function () { setTimeout(view, 1200); });
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('#bnav button') : null;
    if (b) setTimeout(view, 900);
  }, true);

  var tmr = null;
  function hasResults(input) {
    /* a search found something when a result row in the same screen actually contains the
       typed words. Looking for "any .card" counted the page's own static cards, so a real
       search with results was logged as a miss. */
    var q = (input.value || '').trim().toLowerCase();
    if (q.length < 2) return true;
    var scope = input.closest('section') || input.closest('main') || document.body;
    var nodes = scope.querySelectorAll('.rm-i, .fd-i, li, [data-id], .row, .card');
    for (var i = 0; i < nodes.length; i++) {
      var t = (nodes[i].textContent || '').toLowerCase();
      if (t && t.indexOf(q) > -1) return true;
    }
    return false;
  }
  document.addEventListener('input', function (e) {
    var el = e.target;
    if (!el || !el.tagName || el.tagName !== 'INPUT') return;
    var ph = (el.getAttribute('placeholder') || '') + ' ' + (el.getAttribute('aria-label') || '');
    if (!(el.type === 'search' || /ابحث|search/i.test(ph))) return;
    var q = (el.value || '').trim();
    if (tmr) clearTimeout(tmr);
    if (q.length < 2) return;
    tmr = setTimeout(function () {
      if (!hasResults(el)) send('search_miss', where(), q);
    }, 1400);
  }, true);

  var maxDepth = 0;
  window.addEventListener('scroll', function () {
    try {
      var d = Math.round(100 * (window.scrollY + window.innerHeight) / Math.max(1, document.body.scrollHeight));
      if (d > maxDepth) maxDepth = Math.min(100, d);
    } catch (e) {}
  }, { passive: true });
  window.addEventListener('pagehide', function () { send('exit', where(), '', maxDepth); });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') send('exit', where(), '', maxDepth);
  });
})();
