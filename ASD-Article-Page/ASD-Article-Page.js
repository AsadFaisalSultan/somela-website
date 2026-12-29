(function () {
  'use strict';
  var prices = window.ASD_DATA.products['sheet-set'].prices;
  document.querySelectorAll('[data-set-price]').forEach(function (el) { var k = el.dataset.setPrice.split(':'); el.textContent = '$' + prices[k[0]][k[1] - 1]; });

  // Ad tracking tags on this page's address travel on to the product page
  if (location.search) document.querySelectorAll('a[href*="ASD-Product-"]').forEach(function (a) {
    var url = new URL(a.href), here = new URLSearchParams(location.search);
    here.forEach(function (v, k) { url.searchParams.set(k, v); });
    a.href = url.href;
  });

  // Phone bar: after the opening, and out of the way while a product card is on screen
  var bar = document.querySelector('[data-news-sticky]'), head = document.querySelector('.asd-news-head'), seen = new Set(), past = false;
  function draw() { bar.hidden = !past || seen.size > 0; }
  new IntersectionObserver(function (en) { past = !en[0].isIntersecting && en[0].boundingClientRect.top < 0; draw(); }).observe(head);
  var cards = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); }); draw(); });
  document.querySelectorAll('.asd-news-card').forEach(function (c) { cards.observe(c); });
})();
