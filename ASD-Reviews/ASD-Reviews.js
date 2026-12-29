/* Review blocks: star line, review list, short quotes and the cart note.
   All of it is off when ASD_DATA.reviews.enabled is false. On Shopify the
   review app takes over. */
(function () {
  'use strict';
  var R = window.ASD_REVIEWS, D = ASD.data, esc = ASD.esc;
  if (!D.reviews.enabled || !R) return;

  var STAR = 'M10 1.3l2.6 5.5 6 .8-4.4 4.1 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.6l6-.8z';
  function stars(n) {
    var h = '';
    for (var i = 1; i <= 5; i++) h += '<svg viewBox="0 0 20 20" aria-hidden="true"' + (i > Math.round(n) ? ' class="is-off"' : '') + '><path d="' + STAR + '"/></svg>';
    return '<span class="asd-stars" role="img" aria-label="' + n + ' out of 5 stars">' + h + '</span>';
  }
  // One quiet line in the footer while the reviews are examples
  var end = document.querySelector('.asd-footer__end, .asd-news-end p');
  if (R.sample && end) end.insertAdjacentHTML('afterend', '<p class="asd-preview-note">Design preview. Reviews, ratings and review photos are examples, not from customers.</p>');
  // Articles keep their own product page and the ad's tracking tags
  var own = document.documentElement.getAttribute('data-product-page');
  var link = (own ? own + location.search : ASD.productUrl('sheet-set')) + '#reviews';

  var all = R.list.map(function (r) {
    return { stars: r[0], name: r[1], date: r[2], product: r[3], color: r[4], size: r[5], title: r[6], text: r[7], photo: r[8], topics: r[9] };
  });
  // Ad pages and articles lead with the reviews about their own subject
  var angle = (location.pathname.match(/(?:Angle|Article)-\d-([\w-]+)\.html$/) || [])[1];
  var topic = angle && { Memory: 'memory', Cool: 'cool', 'No-Iron': 'noiron', Label: 'label', 'Guest-Room': 'guest' }[angle];
  var product = new URLSearchParams(location.search).get('product') || 'sheet-set';
  function score(r) { return (r.product === product ? 2 : 0) + (topic && r.topics.indexOf(topic) > -1 ? 4 : 0); }
  var list = all.slice().sort(function (a, b) { return score(b) - score(a); });

  function when(d) { return new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); }
  function photo(r) {
    if (R.photos.indexOf(r.photo) < 0) return '';
    var n = 'review-' + String(r.photo).padStart(2, '0');
    return '<a class="asd-review__photo" href="' + ASD.image(n, 1000) + '" target="_blank" rel="noopener"><img src="' + ASD.image(n, 400) + '" width="400" height="400" loading="lazy" alt="Photo with the review from ' + esc(r.name) + '"></a>';
  }
  function card(r) {
    var item = D.products[r.product].short;
    return '<li class="asd-review">' + stars(r.stars) + (r.title ? '<h3>' + esc(r.title) + '</h3>' : '') + '<p class="asd-review__text">' + esc(r.text) + '</p>' + photo(r) +
      '<p class="asd-review__who"><strong>' + esc(r.name) + '</strong> ' + when(r.date) + '<br>' + item + ', ' + r.color + ', ' + r.size + '</p></li>';
  }

  // One line of stars, beside a price or a button
  document.querySelectorAll('[data-rating]').forEach(function (el) {
    el.innerHTML = stars(R.rating) + ' <a href="' + link + '"><strong>' + R.rating + '</strong> from ' + R.count + ' reviews</a>';
  });

  // A few reviews, for pages that are not the product page
  document.querySelectorAll('[data-quotes]').forEach(function (el) {
    var picks = list.filter(function (r) { return r.stars === 5; }).slice(0, +el.getAttribute('data-quotes'));
    el.innerHTML = '<div class="asd-container"><div class="asd-reviews__head"><h2>' + (el.getAttribute('data-title') || 'What customers say') + '</h2>' +
      '<p class="asd-rating">' + stars(R.rating) + ' <span><strong>' + R.rating + '</strong> out of 5, ' + R.count + ' reviews</span></p></div>' +
      '<ul class="asd-reviews__list">' + picks.map(card).join('') + '</ul>' +
      '<p class="asd-reviews__all"><a href="' + link + '">Read more reviews</a></p></div>';
  });

  // The full list with the score summary, on the product pages
  document.querySelectorAll('[data-reviews-app]').forEach(function (app) {
    var shown = 6, filter = 'all';
    var filters = [['all', 'All'], ['5', '5 stars'], ['4', '4 stars'], ['low', '3 stars and under']];
    if (R.photos.length) filters.splice(1, 0, ['photo', 'With photos']);
    app.innerHTML = '<div class="asd-reviews__summary"><div><p class="asd-reviews__score">' + R.rating + '</p>' + stars(R.rating) + '<p>' + R.count + ' reviews</p></div>' +
      '<ul class="asd-reviews__bars">' + R.spread.map(function (p, i) {
        return '<li><span>' + (5 - i) + ' star</span><i><b style="width:' + p + '%"></b></i><span>' + p + '%</span></li>';
      }).join('') + '</ul></div>' +
      '<div class="asd-reviews__filters">' + filters.map(function (f) { return '<button type="button" data-filter="' + f[0] + '" aria-pressed="' + (f[0] === 'all') + '">' + f[1] + '</button>'; }).join('') + '</div>' +
      '<ul class="asd-reviews__list" data-list></ul><button class="asd-btn asd-btn--plain asd-reviews__more" type="button" data-more>Show more reviews</button>';
    function draw() {
      var rows = list.filter(function (r) {
        if (filter === 'photo') return R.photos.indexOf(r.photo) > -1;
        if (filter === 'low') return r.stars <= 3;
        return filter === 'all' || r.stars === +filter;
      });
      app.querySelector('[data-list]').innerHTML = rows.slice(0, shown).map(card).join('');
      app.querySelector('[data-more]').hidden = rows.length <= shown;
    }
    app.addEventListener('click', function (e) {
      var f = e.target.closest('[data-filter]');
      if (f) {
        filter = f.getAttribute('data-filter'); shown = 6;
        app.querySelectorAll('[data-filter]').forEach(function (b) { b.setAttribute('aria-pressed', b === f); });
        draw();
      } else if (e.target.closest('[data-more]')) { shown += 6; draw(); }
    });
    draw();
  });

  // Under the total in the cart drawer and on the cart page
  function cartNote() {
    if (!ASD.cart.lines.length) return;
    var r = all.filter(function (x) { return x.name === 'Diane Castillo'; })[0] || list[0];
    document.querySelectorAll('[data-cart-root] [data-cart-foot]').forEach(function (foot) {
      if (foot.querySelector('.asd-cartproof')) return;
      foot.insertAdjacentHTML('beforeend', '<div class="asd-cartproof"><p class="asd-rating">' + stars(R.rating) + ' <span><strong>' + R.rating + '</strong> from ' + R.count + ' reviews</span></p>' +
        '<blockquote>&ldquo;' + esc(r.text) + '&rdquo; <cite>' + esc(r.name) + '</cite></blockquote></div>');
    });
  }
  document.addEventListener('asd:cart', cartNote);
  document.addEventListener('asd:open-cart', cartNote);
  cartNote();
})();
