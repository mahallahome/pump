/* v77-intro.js — first screen: the hero photo covers the full screen again (pre-v71 crop and gradient).
   Text, buttons and their order stay exactly as they are now. */
(function () {
  var CSS = [
    '#intro .in-bg{position:absolute!important;top:-10px!important;right:-10px!important;bottom:-10px!important;left:-10px!important;width:auto!important;height:auto!important;-webkit-mask-image:none!important;mask-image:none!important;overflow:hidden}',
    '#intro .in-bg img{width:100%!important;height:100%!important;object-fit:cover!important;object-position:50% 34%!important;filter:saturate(.93) contrast(1.07) brightness(.96)!important}',
    '#intro .in-veil{background:radial-gradient(120% 90% at 50% 45%,rgba(0,0,0,0) 42%,rgba(0,0,0,.45) 100%),radial-gradient(88% 34% at 50% 103%,rgba(233,197,101,.16),rgba(233,197,101,0) 70%),linear-gradient(to top,#040705 0%,rgba(4,7,5,.96) 22%,rgba(4,7,5,.62) 44%,rgba(4,7,5,.1) 64%,rgba(4,7,5,.72) 100%)!important}'
  ].join('\n');
  function add() {
    if (document.getElementById('v77i')) return;
    var s = document.createElement('style');
    s.id = 'v77i';
    s.textContent = CSS;
    document.head.appendChild(s);
  }
  if (document.head) add(); else document.addEventListener('DOMContentLoaded', add);
})();
