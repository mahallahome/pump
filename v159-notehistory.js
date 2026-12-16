/* v159-notehistory.js — تاريخ الملاحظات والأوسمة لكل تمرين (آخر ٧ أيام)
   بيضيف سطر قابل للفتح تحت بلوك الملاحظة في تاب «تمريني»: كل يوم ووسمه وملاحظته.
   إضافة بس: بيقرا من pump_setnotes وpump_settags اللي v156/v157 بيكتبوهم. */
(function () {
  'use strict';
  if (window.__pumpNoteHist) return; window.__pumpNoteHist = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function todayKey() {
    try { if (typeof window.today === 'function') return String(window.today()); } catch (e) {}
    var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function load(k) { try { var o = JSON.parse(localStorage.getItem(k) || '{}'); return (o && typeof o === 'object') ? o : {}; } catch (e) { return {}; } }
  var TAGNAME = { w: ['تسخين', 'Warm-up'], d: ['درة', 'Drop'], f: ['للفشل', 'To failure'] };

  var CSS = ''
    + '.nhBox{margin:8px 0 0}'
    + '.nhBox summary{font-size:12px;color:#9d968a;cursor:pointer;list-style:none}'
    + '.nhBox summary::-webkit-details-marker{display:none}'
    + '.nhBox .nhRow{font-size:12px;color:#b9b2a4;line-height:1.9;margin:6px 0 0}'
    + '.nhBox .nhRow b{color:#e2b24e;font-weight:800}'
    + '.nhBox .nhDay{color:#8d8d8d;font-weight:800}'
    + '.nhBox .nhUT{display:block;width:100%;box-sizing:border-box;margin:2px 0 0;padding:0!important;border:0!important;background:transparent!important;box-shadow:none!important;color:#cfc8ba!important;font:inherit!important;font-size:12px!important;line-height:1.8;text-align:start!important;direction:inherit;text-overflow:ellipsis;height:auto!important;min-height:0!important;border-radius:0!important}';

  function css() {
    if (document.getElementById('nhCss')) return;
    var s = document.createElement('style'); s.id = 'nhCss'; s.textContent = CSS; document.head.appendChild(s);
  }

  function rows(exId) {
    var notes = load('pump_setnotes'), tags = load('pump_settags');
    var t = todayKey(), days = [];
    for (var i = 0; i < 7; i++) {
      var d = new Date(t + 'T00:00:00'); d.setDate(d.getDate() - i);
      var p = function (n) { return (n < 10 ? '0' : '') + n; };
      days.push(d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()));
    }
    var out = [];
    days.forEach(function (dk) {
      var k = dk + '|' + exId;
      var ns = notes[k] || [], ts = tags[k] || [];
      if (!ns.length && !ts.length) return;
      var byN = {};
      ts.forEach(function (x) { byN[x.n] = (byN[x.n] || []).concat((x.t || []).map(function (kk) { var q = TAGNAME[kk]; return q ? T(q[0], q[1]) : ''; }).filter(Boolean)); });
      var setNos = Object.keys(byN).map(Number);
      ns.forEach(function (x) { if (setNos.indexOf(x.n) < 0) setNos.push(x.n); });
      setNos.sort(function (a, b) { return a - b; });
      var parts = setNos.map(function (n) {
        var tg = (byN[n] || []).join(' + ');
        var nt = (ns.filter(function (x) { return x.n === n; })[0] || {}).t || '';
        var head = T('مجموعة ' + n, 'Set ' + n) + (tg ? ' · ' + tg : '');
        if (!nt) return head;
        var s2 = String(nt).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
        return head + '<input readonly class="nhUT" value="' + s2 + '" title="' + s2 + '">';
      });
      if (parts.length) out.push('<div class="nhRow"><span class="nhDay">' + dk.slice(5) + '</span><br>' + parts.join('<br>') + '</div>');
    });
    return out.join('');
  }

  function attach(card, exId) {
    if (!card || card.querySelector('.nhBox')) return;
    var html = rows(exId);
    if (!html) return;
    var d = document.createElement('details');
    d.className = 'nhBox';
    d.innerHTML = '<summary>' + T('ملاحظات وأوسمة آخر ٧ أيام', 'Notes and tags, last 7 days') + '</summary>' + html;
    card.appendChild(d);
  }

  function mount() {
    css();
    var v7 = document.getElementById('v7');
    if (!v7) return;
    var ins = v7.querySelectorAll('input[id^="w_"]');
    for (var i = 0; i < ins.length; i++) {
      var id = (ins[i].id || '').slice(2);
      var card = ins[i].closest ? ins[i].closest('.card') : null;
      if (!card || !id) continue;
      attach(card, id);
      var box = card.querySelector('.nhBox');
      if (box) {
        var want = '<summary>' + T('ملاحظات وأوسمة آخر ٧ أيام', 'Notes and tags, last 7 days') + '</summary>' + rows(id);
        if (box.innerHTML !== want) box.innerHTML = want;
      }
    }
  }

  function boot() {
    mount();
    var n = 0;
    var iv = setInterval(function () { n++; mount(); if (n > 240) clearInterval(iv); }, 700);
    document.addEventListener('click', function () { setTimeout(mount, 400); }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
