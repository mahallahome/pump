(function () {
  // Tempo pill only makes sense while an exercise accordion is really open.
  function shown(d) {
    if (!d.getClientRects().length) return false;
    for (var p = d.parentElement && d.parentElement.closest('details'); p; p = p.parentElement && p.parentElement.closest('details')) {
      if (!p.open) return false;
    }
    return true;
  }
  function sync() {
    var any = false, l = document.querySelectorAll('details[open]');
    for (var i = 0; i < l.length; i++) { if (shown(l[i])) { any = true; break; } }
    document.body.classList.toggle('no-tempo', !any);
  }
  document.addEventListener('toggle', sync, true);
  document.addEventListener('click', function () { setTimeout(sync, 60); }, true);
  setInterval(sync, 500);
  sync();
})();
