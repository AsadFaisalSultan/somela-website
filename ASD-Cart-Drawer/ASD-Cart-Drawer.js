/* Draws the cart. The drawer and the cart page share this markup:
   anything with [data-cart-root] gets filled and kept in step. */
(function () {
  'use strict';
  var D = ASD.data, S = D.store, $ = ASD.money;
  var drawer = document.getElementById('asd-cart'), opener = null;

  function options(selected) {
    return D.colors.map(function (c) { return '<option value="' + c.id + '"' + (c.id === selected ? ' selected' : '') + '>' + c.name + '</option>'; }).join('');
  }
  function row(item, name, image) {
    var l = item.line, label = name + ', ' + ASD.color(l.color).name;
    return '<div class="asd-cart__line"><img src="' + image + '" alt="" width="76" height="76"><div><p class="asd-cart__name">' + name + '</p>' +
      '<button class="asd-textbtn" type="button" data-remove="' + item.index + '" aria-label="Remove ' + label + '">Remove</button></div>' +
      '<div class="asd-step"><button type="button" data-qty="' + item.index + '" data-to="' + (l.qty - 1) + '" aria-label="One less ' + label + '">&minus;</button><span aria-label="Quantity">' + l.qty + '</span>' +
      '<button type="button" data-qty="' + item.index + '" data-to="' + (l.qty + 1) + '" aria-label="One more ' + label + '">+</button></div></div>';
  }
  function sizeName(id) { return ASD.size(id).name; }

  function body(s) {
    if (!ASD.cart.lines.length) {
      return '<div class="asd-cart__empty"><p class="asd-lead">Nothing in here yet.</p><p>A Queen set is $' + ASD.price.sets('queen', 1) + ' with free shipping.</p>' +
        '<a class="asd-btn asd-btn--buy" href="' + ASD.productUrl('sheet-set') + '">Shop the sheet set</a></div>';
    }
    var h = '';
    s.groups.forEach(function (g) {
      h += '<div class="asd-cart__group"><div class="asd-cart__head"><span>' + g.count + ' ' + sizeName(g.size) + (g.count > 1 ? ' sheet sets' : ' sheet set') + '</span><span>' + $(g.total) + '</span></div>' +
        (g.count > 1 ? '<p class="asd-cart__sub">' + (g.total % g.count ? 'About ' : '') + $(g.perSet) + ' a set</p>' : '') +
        g.lines.map(function (i) { return row(i, ASD.color(i.line.color).name, ASD.image('06-stack-' + i.line.color, 160)); }).join('') + '</div>';
    });
    s.pieces.forEach(function (i) {
      var p = D.products[i.line.product];
      h += '<div class="asd-cart__group"><div class="asd-cart__head"><span>' + p.short + ', ' + ASD.size(i.line.size, i.line.product).name + '</span><span>' + $(i.total) + '</span></div>' +
        row(i, ASD.color(i.line.color).name, ASD.image(p.image, 160)) + '</div>';
    });
    if (s.gift) {
      h += '<div class="asd-cart__gift"><div class="asd-cart__line"><img src="' + ASD.image('10-product-pillowcases', 160) + '" alt="" width="64" height="64"><div><p class="asd-cart__name">Pillowcase pair</p><p class="asd-cart__sub">' + ASD.color(s.gift.color).name + ', ' + s.gift.size + '. Comes with 2 or more sets.</p></div><span class="asd-cart__free">Free</span></div></div>';
    }
    return h + offers(s);
  }

  function offers(s) {
    var h = '', g = s.groups[0];
    if (g && g.count < 3) {
      var extra = ASD.price.sets(g.size, g.count + 1) - g.total;
      var used = g.lines[g.lines.length - 1].line.color, next = used === 'babyblue' ? 'white' : 'babyblue';
      h += '<div class="asd-cart__offer"><p class="asd-label">' + (g.count === 1 ? 'A second ' : 'A third ') + sizeName(g.size) + ' set is ' + $(extra) + ' more' + (s.sets === 1 ? ', and a pillowcase pair comes free' : '') + '</p>' +
        '<div class="asd-cart__pick"><select class="asd-select" aria-label="Color for the extra set" data-offer-color>' + options(next) + '</select><button class="asd-btn asd-btn--plain" type="button" data-offer="sheet-set" data-size="' + g.size + '">Add set</button></div></div>';
    }
    if (!s.pieces.some(function (i) { return i.line.product === 'pillowcase-pair'; })) {
      var size = s.first && /king/.test(s.first.size) ? 'king' : 'standard', c = ASD.cart.lines[0].color;
      h += '<div class="asd-cart__offer"><p class="asd-label">' + (s.gift ? 'Another' : 'Extra') + ' pillowcase pair, ' + $(ASD.price.piece('pillowcase-pair', size)) + '</p>' +
        '<div class="asd-cart__pick"><select class="asd-select" aria-label="Color for the pillowcases" data-offer-color>' + options(c) + '</select><button class="asd-btn asd-btn--plain" type="button" data-offer="pillowcase-pair" data-size="' + size + '">Add pair</button></div></div>';
    }
    return h ? '<div class="asd-cart__more">' + h + '</div>' : '';
  }

  function foot(s) {
    if (!ASD.cart.lines.length) return '';
    return (s.saved ? '<p class="asd-cart__saved">You save ' + $(s.saved) + ' buying them together.</p>' : '') +
      '<p class="asd-cart__total"><span>Total</span><span>' + $(s.total) + '</span></p>' +
      '<p class="asd-cart__note">Free shipping. Arrives in ' + S.arrives + '. Send it back any time, washed or not, for your money back.</p>' +
      '<button class="asd-btn asd-btn--buy asd-btn--block" type="button" data-checkout>Check out</button><p class="asd-cart__status" role="status" data-checkout-status></p>' +
      '<a class="asd-cart__foot-link" href="' + ASD.root + 'ASD-Cart-Page/ASD-Cart-Page.html">See the full cart</a>';
  }

  function render() {
    var s = ASD.cart.summary(), had = document.activeElement, key = had && had.dataset && had.dataset.qty ? [had.dataset.qty, had.getAttribute('aria-label')] : null;
    document.querySelectorAll('[data-cart-root]').forEach(function (r) {
      r.querySelector('[data-cart-body]').innerHTML = body(s);
      r.querySelector('[data-cart-foot]').innerHTML = foot(s);
      if (key) { var again = [].find.call(r.querySelectorAll('[data-qty]'), function (b) { return b.getAttribute('aria-label') === key[1]; }); if (again) again.focus(); }
      else if (drawer.hidden && had && had !== document.body && !had.isConnected && r.contains(r.querySelector('[data-cart-body][tabindex]'))) r.querySelector('[data-cart-body]').focus({ preventScroll: true });
      else if (!drawer.hidden && !drawer.contains(document.activeElement)) drawer.querySelector('[data-cart-close]').focus();
    });
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-qty],[data-remove],[data-offer],[data-checkout]');
    if (!t) return;
    if (t.dataset.qty) ASD.cart.setQty(+t.dataset.qty, +t.dataset.to);
    else if (t.dataset.remove) ASD.cart.setQty(+t.dataset.remove, 0);
    else if (t.dataset.offer) ASD.cart.add(t.dataset.offer, t.dataset.size, t.parentNode.querySelector('select').value, 1);
    else if (S.checkoutUrl) location.href = S.checkoutUrl;
    else t.parentNode.querySelector('[data-checkout-status]').textContent = 'Checkout opens here once this site is running on Shopify.';
  });

  function set(open) {
    drawer.hidden = !open;
    document.body.classList.toggle('asd-locked', open);
    if (open) drawer.querySelector('[data-cart-close]').focus();
    else if (opener) opener.focus();
  }
  document.addEventListener('asd:open-cart', function (e) { opener = e.detail.from; render(); set(true); });
  drawer.addEventListener('click', function (e) { if (e.target === drawer || e.target.closest('[data-cart-close]')) set(false); });
  document.addEventListener('keydown', function (e) { if (drawer.hidden) return; if (e.key === 'Escape') set(false); else ASD.trap(drawer, e); });
  document.addEventListener('asd:cart', render);
  render();
})();
