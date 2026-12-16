/* v123-overflow.js — الشاشة الرئيسية كانت بتطلع بسكرول أفقي على 390px:
   كروت العضلات (.pcards) أطفالها أوسع من الحاوية، فالورقة كلها بتتمدد.
   بنخلي الشريط يسكرول جوه نفسه، وبنسد أي فايض على مستوى الصفحة. */
(function () {
  if (window.__pumpOverflow123) return; window.__pumpOverflow123 = 1;
  function css() {
    if (document.getElementById('ovf123css')) return;
    var st = document.createElement('style');
    st.id = 'ovf123css';
    st.textContent =
      'html,body{max-width:100%;overflow-x:hidden}' +
      '.pcards{overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;scrollbar-width:none;max-width:100%}' +
      '.pcards::-webkit-scrollbar{display:none;width:0;height:0}' +
      '.pcards>*{flex:0 0 auto}' +
      '.grid,.grid label,.stline,.dh,.card{min-width:0}' +
      '.dh{flex-wrap:wrap}' +
      '.stline{flex-wrap:wrap;white-space:normal}' +
      'img,svg,canvas,video{max-width:100%}';
    document.head.appendChild(st);
  }
  function sweep() {
    // أي عنصر لسه خارج عرض الشاشة؟ بنلمّه جوه حدوده (إضافة بس، مفيش حذف)
    var vw = window.innerWidth || document.documentElement.clientWidth;
    var els = document.querySelectorAll('body *');
    for (var i = 0; i < els.length; i++) {
      var el = els[i], r;
      try { r = el.getBoundingClientRect(); } catch (e) { continue; }
      if (r.width === 0 || r.height === 0) continue;
      if (r.right > vw + 1 && el.style.maxWidth !== '100%' && !el.closest('.pcards')) {
        el.style.maxWidth = '100%';
      }
    }
  }
  function boot() { css(); sweep(); setTimeout(sweep, 900); setTimeout(sweep, 2500); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
