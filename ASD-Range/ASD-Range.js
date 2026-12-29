(function () {
  'use strict';
  var track = document.querySelector('[data-range]'), bar = document.querySelector('[data-range-bar]');
  if (!track) return;
  function sync() {
    var max = track.scrollWidth - track.clientWidth;
    if (max <= 0) return;
    var w = track.clientWidth / track.scrollWidth * 100;
    bar.style.width = w + '%';
    bar.style.marginLeft = track.scrollLeft / max * (100 - w) + '%';
  }
  track.addEventListener('scroll', sync, { passive: true });
  new ResizeObserver(sync).observe(track);
})();
