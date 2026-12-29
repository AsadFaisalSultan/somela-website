(function () {
  'use strict';
  document.querySelectorAll('.asd-line a').forEach(function (a) {
    var c = ASD.color(new URL(a.href).searchParams.get('color'));
    if (c) a.style.setProperty('--c', c.hex);
  });
})();
