(function () {
  'use strict';
  var header = document.querySelector('[data-header]'), menu = document.getElementById('asd-menu');
  var openBtn = header.querySelector('[data-menu-open]'), toggle = header.querySelector('[data-shop-toggle]');
  var panel = document.getElementById('asd-shop-panel'), count = header.querySelector('[data-cart-count]');
  var D = ASD.data;

  document.querySelectorAll('[data-shop-sizes]').forEach(function (ul) {
    ul.innerHTML = D.sizes.map(function (s) {
      return '<li><a href="' + ASD.productUrl('sheet-set', { size: s.id }) + '"><span>' + s.name + '</span><span>' + ASD.money(ASD.price.sets(s.id, 1)) + '</span></a></li>';
    }).join('');
  });

  // Marks the page you are on
  document.querySelectorAll('.asd-header__nav a, .asd-menu__links a, .asd-footer__links a').forEach(function (a) {
    if (a.pathname === location.pathname && !a.search && !a.hash) a.setAttribute('aria-current', 'page');
  });

  function fillPieces() {
    var ul = header.querySelector('[data-shop-pieces]');
    if (ul.children.length) return;
    ul.innerHTML = Object.keys(D.products).filter(function (k) { return D.products[k].image; }).map(function (k) {
      return '<li><a href="' + ASD.productUrl(k) + '"><img src="' + ASD.image(D.products[k].image, 640) + '" alt="" width="640" height="640">' + D.products[k].short + '</a></li>';
    }).join('');
  }
  function setPanel(open) { if (open) fillPieces(); panel.hidden = !open; toggle.setAttribute('aria-expanded', open); }
  toggle.addEventListener('click', function () { setPanel(panel.hidden); });
  document.addEventListener('click', function (e) { if (!panel.hidden && !header.contains(e.target)) setPanel(false); });
  header.addEventListener('focusout', function (e) { if (!panel.hidden && e.relatedTarget && !header.contains(e.relatedTarget)) setPanel(false); });

  function setMenu(open) {
    menu.hidden = !open;
    openBtn.setAttribute('aria-expanded', open);
    document.body.classList.toggle('asd-locked', open);
    (open ? menu.querySelector('[data-menu-close]') : openBtn).focus();
  }
  openBtn.addEventListener('click', function () { setMenu(true); });
  menu.addEventListener('click', function (e) { if (e.target === menu || e.target.closest('[data-menu-close]')) setMenu(false); });
  menu.addEventListener('keydown', function (e) { ASD.trap(menu, e); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!panel.hidden) { setPanel(false); toggle.focus(); }
    if (!menu.hidden) setMenu(false);
  });

  // Preview menu for the client call. Delete before the Shopify build.
  var preview = header.querySelector('[data-preview]');
  document.addEventListener('click', function (e) { if (!preview.contains(e.target)) preview.open = false; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') preview.open = false; });

  var cartBtn = header.querySelector('[data-cart-open]');
  cartBtn.addEventListener('click', function () { ASD.openCart(cartBtn); });
  function sync() { var n = ASD.cart.summary().count; count.textContent = n; count.classList.toggle('has-items', n > 0); }
  document.addEventListener('asd:cart', sync);
  sync();
})();
