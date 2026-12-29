/* One size choice reprices the page and is carried into every product link */
(function () {
  'use strict';
  var $ = ASD.money, bar = document.querySelector('.asd-sizebar');
  function pieceSize(product, bed) { return product === 'pillowcase-pair' ? (/king/.test(bed) ? 'king' : 'standard') : bed; }
  function draw() {
    var bed = bar.querySelector(':checked').value, size = ASD.size(bed);
    document.querySelector('[data-cases]').textContent = size.pillowcases === 1 ? 'one pillowcase' : 'two pillowcases';
    document.querySelector('[data-set-rows]').innerHTML = [1, 2, 3].map(function (n) {
      return '<tr><th scope="row">' + n + (n > 1 ? ' sets' : ' set') + '</th><td>' + (n > 1 ? $(ASD.price.perSet(bed, n)) + ' each, free pillowcase pair' : '') + '</td><td>' + $(ASD.price.sets(bed, n)) + '</td></tr>';
    }).join('');
    document.querySelectorAll('[data-piece]').forEach(function (el) { el.textContent = $(ASD.price.piece(el.dataset.piece, pieceSize(el.dataset.piece, bed))); });
    document.querySelectorAll('[data-piece-size]').forEach(function (el) { el.textContent = ASD.size(pieceSize(el.dataset.pieceSize, bed), el.dataset.pieceSize).name; });
    document.querySelectorAll('[data-link]').forEach(function (a) {
      var q = { size: pieceSize(a.dataset.link, bed) };
      if (a.dataset.color) q.color = a.dataset.color;
      a.href = ASD.productUrl(a.dataset.link, q);
    });
  }
  bar.addEventListener('change', draw);
  draw();
  // Browsers put the old size choice back when someone returns with the Back button
  window.addEventListener('pageshow', draw);
})();
