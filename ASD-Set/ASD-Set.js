(function () {
  'use strict';
  var root = document.getElementById('prices');
  if (!root) return;
  var D = ASD.data, color = 'babyblue', size = 'queen', count = 1, $ = ASD.money;
  var photo = root.querySelector('[data-set-photo]'), link = root.querySelector('[data-set-link]');

  root.querySelector('[data-set-swatches]').innerHTML = ASD.swatches('set-color', color);
  root.querySelector('[data-set-prices]').innerHTML = D.sizes.map(function (s) {
    return '<tr><th scope="row">' + s.name + '<small>' + s.mattress + ' in</small></th>' + [1, 2, 3].map(function (n) {
      var each = ASD.price.perSet(s.id, n);
      return '<td><label><input type="radio" name="set-price" value="' + s.id + ':' + n + '" aria-label="' + n + ' ' + s.name + (n > 1 ? ' sets, ' : ' set, ') + $(ASD.price.sets(s.id, n)) + '"' + (s.id === size && n === count ? ' checked' : '') + '>' +
        '<span>' + $(ASD.price.sets(s.id, n)) + '</span>' + (n > 1 ? '<small>' + $(each) + ' each</small>' : '') + '</label></td>';
    }).join('') + '</tr>';
  }).join('');

  function update() {
    var s = ASD.size(size), c = ASD.color(color).name, total = $(ASD.price.sets(size, count));
    root.querySelector('[data-set-summary]').textContent = count === 1
      ? 'One ' + s.name + ' set in ' + c + ', ' + total + '. Free shipping.'
      : (count === 2 ? 'Two ' : 'Three ') + s.name + ' sets in ' + c + ', ' + total + '. A matching pillowcase pair comes free.';
    root.querySelector('[data-set-color]').textContent = c;
    link.href = ASD.productUrl('sheet-set', { size: size, color: color, sets: count });
  }
  root.addEventListener('change', function (e) {
    if (e.target.name === 'set-price') { var v = e.target.value.split(':'); size = v[0]; count = +v[1]; }
    if (e.target.name === 'set-color') {
      color = e.target.value;
      photo.srcset = ASD.image('06-stack-' + color, 640) + ' 640w, ' + ASD.image('06-stack-' + color, 1200) + ' 1200w';
      photo.src = ASD.image('06-stack-' + color, 1200);
      photo.alt = ASD.color(color).name + ' sheet set, folded and tied';
    }
    update();
  });
  root.querySelector('[data-set-add]').addEventListener('click', function (e) {
    ASD.cart.add('sheet-set', size, color, count);
    ASD.openCart(e.currentTarget);
  });
  update();
})();
