/* v112-ex-media.js — خانة ميديا لكل تمرين في مكتبة التمارين (إضافة بس)
   القرار: فيديو واحد لكل مجموعة عضلية بدل 62 فيديو. الخانة بتتعرض دلوقتي بالشرح
   المكتوب كإنها محتوى (مش صورة مكسورة ولا «قريب»)، ولما الكليب يتصوّر بيتحط في
   media/ex/<pose>-<n>.gif فيظهر مكان الشرح ويكون الشرح هو الكابشن تحته.
   مفيش أي لمس لمنطق التمارين: بنقرا الاسم من aria-label وندوّر على الشرح في window.EX. */
(function () {
  'use strict';
  if (window.__pumpExMedia112) return; window.__pumpExMedia112 = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }

  var CSS = ''
    + '.lzl{flex-wrap:wrap!important}'
    + '.lzl .pmv{flex:0 0 100%!important;width:100%!important;margin:10px 0 4px!important}'
    + '.lzl .pmv{margin:10px 0 0!important;border-radius:16px;overflow:hidden;'
    + 'border:1px solid rgba(233,197,101,.20);background:linear-gradient(180deg,rgba(233,197,101,.07),rgba(233,197,101,0))}'
    + '.lzl .pmv-badge{display:inline-flex;align-items:center;gap:5px;margin:10px 12px 0;padding:4px 9px;border-radius:999px;'
    + 'background:rgba(233,197,101,.14);border:1px solid rgba(233,197,101,.34);color:#f0d492;'
    + 'font-size:9.5px;font-weight:800;letter-spacing:.08em}'
    + '.lzl .pmv-cue{margin:8px 12px 12px!important;font-size:12px!important;line-height:1.85!important;color:#c9d1cc!important}'
    + '.lzl .pmv img{display:block;width:100%;height:auto;background:#0b0f0c}'
    + '.lzl .pmv-cap{margin:0!important;padding:9px 12px 11px!important;font-size:11.5px!important;line-height:1.7!important;'
    + 'color:#94a09a!important;border-top:1px solid rgba(233,197,101,.14)}'
    + 'html[data-theme="light"] .lzl .pmv{background:linear-gradient(180deg,rgba(233,197,101,.18),rgba(233,197,101,0));border-color:rgba(163,120,32,.26)}'
    + 'html[data-theme="light"] .lzl .pmv-badge{background:rgba(233,197,101,.26);border-color:rgba(163,120,32,.34);color:#5d430c}'
    + 'html[data-theme="light"] .lzl .pmv-cue{color:#33403a!important}'
    + 'html[data-theme="light"] .lzl .pmv-cap{color:#5b6b62!important;border-top-color:rgba(163,120,32,.18)}';

  function css() {
    if (document.getElementById('exmedia112')) return;
    var s = document.createElement('style');
    s.id = 'exmedia112'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function cueMap() {
    var m = {}, EX = window.EX || [];
    for (var i = 0; i < EX.length; i++) {
      var e = EX[i];
      if (!e) continue;
      var n = (e[0] || '').trim(), c = (e[5] || '').trim();
      if (n && c && !m[n]) m[n] = c;
    }
    return m;
  }

  function build() {
    css();
    var items = document.querySelectorAll('li.lzl');
    if (!items.length) return;
    var cues = cueMap();
    for (var i = 0; i < items.length; i++) {
      var li = items[i];
      if (li.querySelector('.pmv')) continue;
      var svg = li.querySelector('svg.lz');
      if (!svg) continue;
      var name = (svg.getAttribute('aria-label') || '').trim();
      var pose = (svg.getAttribute('data-k') || 'ex').replace(/[^a-z0-9-]/gi, '') || 'ex';
      var cue = cues[name] || cues[(li.querySelector('b') ? li.querySelector('b').textContent : '').trim()] || '';
      if (!cue) continue;   /* مفيش شرح مكتوب ⇒ مفيش خانة، عشان ميبقاش فيه صندوق فاضي */
      var src = 'media/ex/' + pose + '-' + (i + 1) + '.gif';

      var box = document.createElement('div');
      box.className = 'pmv';
      box.innerHTML =
        '<img alt="' + name.replace(/"/g, '') + '" loading="lazy" src="' + src + '" hidden>'
        + '<span class="pmv-badge">' + T('حركة', 'Movement') + '</span>'
        + '<p class="pmv-cue">' + cue + '</p>';
      li.appendChild(box);

      (function (img, cueEl, text) {
        img.onload = function () {
          img.hidden = false;
          cueEl.className = 'pmv-cap';
          cueEl.textContent = text;
        };
        img.onerror = function () { img.remove(); };
      })(box.querySelector('img'), box.querySelector('.pmv-cue'), cue);
    }
  }

  function boot() {
    build();
    setTimeout(build, 1200);
    setTimeout(build, 3200);
    document.addEventListener('click', function () { setTimeout(build, 220); }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
