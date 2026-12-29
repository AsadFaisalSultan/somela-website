/* One template for the sheet set, the single pieces and the angle pages.
   ?product= picks the product, ?size= ?color= ?sets= preselect choices.
   Each page carries its own options (first photo, set labels, comparison rows)
   in the [data-angle] block. */
(function () {
  'use strict';
  var D = ASD.data, S = D.store, $ = ASD.money, q = new URLSearchParams(location.search);
  var key = D.products[q.get('product')] ? q.get('product') : 'sheet-set';
  var P = D.products[key], isSet = key === 'sheet-set', bed = P.sizes === undefined || P.sizes === 'bed', sizes = isSet ? D.sizes : ASD.sizesFor(key);
  function $q(s) { return document.querySelector(s); }
  var A = JSON.parse($q('[data-angle]').textContent);
  function has(list, id) { return list.some(function (x) { return x.id === id; }); }

  var state = {
    size: has(sizes, q.get('size')) ? q.get('size') : (bed ? 'queen' : 'standard'),
    colors: [ASD.color(q.get('color')) ? q.get('color') : 'white'],
    sets: isSet && /^[123]$/.test(q.get('sets')) ? +q.get('sets') : 1
  };
  // Second and third sets start in the first color until someone changes them
  function setColor(i) { return state.colors[i] || state.colors[0]; }
  function size() { return ASD.size(state.size, isSet ? null : key); }
  function total() { return isSet ? ASD.price.sets(state.size, state.sets) : ASD.price.piece(key, state.size); }

  /* Gallery */
  var chartIcon = '<span class="is-chart"><svg viewBox="0 0 48 40" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><rect x="3" y="13" width="42" height="20" rx="3"/><path d="M3 24c6 3 10 3 14 0M3 4h42M3 1v6M45 1v6"/></svg></span>';
  // The page's own first photo comes before the color photo
  var stackAt = isSet && A.lead ? 1 : 0;
  function slides() {
    var name = ASD.color(state.colors[0]).name, stack = { slot: '06-stack-' + state.colors[0], big: 1200, label: isSet ? 'The set' : name, alt: name + ' sheet set, folded and tied', cap: isSet ? name + ', folded the way it ships.' : name + ', shown here on a full sheet set.' };
    var common = [
      { slot: '03-weave-macro', big: 1200, label: 'The weave', alt: 'Cotton threads magnified, crossing one over and one under', cap: 'The weave, magnified. One thread over, one under.' },
      { slot: '05-clothesline-square', big: 1100, label: 'On the line', alt: 'White cotton pegged on a clothesline in the sun', cap: 'Dried on the line, if you have one.' }
    ];
    if (!isSet) return [{ slot: P.image, big: ({ '10-product-pillowcases': 940, '12-product-fitted-sheet': 920, '11-product-flat-sheet': 1060 })[P.image] || 1200, label: P.short, alt: P.short + ' in white', cap: P.short + ', shown in White.' }, stack].concat(common, [{ chart: true, label: 'Sizes', cap: 'All sizes in inches.' }]);
    var rest = [stack,
      { slot: '02-set-laid-out', big: 1200, label: "What's in it", alt: 'A flat sheet, a fitted sheet and two pillowcases laid out on a wood floor', cap: 'One flat sheet, one fitted sheet, two pillowcases. Twin comes with one.' },
      { slot: '01-hero-bed', big: 1200, label: 'On the bed', alt: 'White cotton sheets and a pillow, creased, in window light', cap: 'On the bed after a night. No iron was involved.' },
      common[0],
      { slot: '04-crumple-hand', big: 1050, label: 'Creased', alt: 'A corner of the sheet lying in creases', cap: 'What happens when you grab a handful. It stays like this until you smooth it.' },
      common[1],
      { slot: '06-colors-stack', big: 1200, label: '12 colors', alt: 'Sheet sets in all twelve colors', cap: 'All 12 colors. Screens differ, so expect a small shift.' },
      { chart: true, label: 'Sizes', cap: 'All sizes in inches.' }];
    return A.lead ? [A.lead].concat(rest.filter(function (s) { return s.slot !== A.lead.slot; })) : rest;
  }
  var current = 0, img = $q('[data-stage-image]'), chartPane = $q('[data-stage-sizes]');
  function show(i) {
    var list = slides(), s = list[i]; current = i;
    chartPane.hidden = !s.chart; img.hidden = !!s.chart;
    if (!s.chart) {
      img.srcset = ASD.image(s.slot, 640) + ' 640w, ' + ASD.image(s.slot, s.big) + ' ' + s.big + 'w';
      img.src = ASD.image(s.slot, s.big); img.alt = s.alt;
    }
    $q('[data-caption]').textContent = s.cap;
    document.querySelectorAll('[data-thumbs] button').forEach(function (b, n) { b.setAttribute('aria-current', n === i); });
  }
  function drawThumbs() {
    $q('[data-thumbs]').innerHTML = slides().map(function (s, i) {
      return '<li><button type="button" data-slide="' + i + '">' + (s.chart ? chartIcon : '<img src="' + ASD.image(s.slot, 160) + '" alt="" width="160" height="160">') + s.label + '</button></li>';
    }).join('');
  }
  $q('[data-thumbs]').addEventListener('click', function (e) { var b = e.target.closest('[data-slide]'); if (b) show(+b.dataset.slide); });

  /* Buy box */
  // Small pictures: a pile per set in its chosen color, a bed or pillow drawn to scale per size
  function pile(n) {
    var out = '';
    for (var i = 0; i < n; i++) out += '<img src="' + ASD.image('06-stack-' + setColor(i), 160) + '" width="160" height="160" alt="">';
    return '<span class="asd-pile asd-pile--' + n + '" aria-hidden="true">' + out + '</span>';
  }
  function sizeDrawing(s) {
    var d = (s.mattress || s.note).split(' x ').map(parseFloat), k = s.mattress ? 0.5 : 0.95;
    var w = s.mattress ? d[0] * k : d[1] * k, h = s.mattress ? d[1] * k : d[0] * k, x = (44 - w) / 2, y = 43 - h, out = '';
    if (s.mattress) {
      var n = s.pillowcases, pw = (w - 3 * (n + 1)) / n;
      for (var i = 0; i < n; i++) out += '<rect x="' + (x + 3 + i * (pw + 3)) + '" y="' + (y + 3) + '" width="' + pw + '" height="8" rx="2.5"/>';
      out += '<path d="M' + x + ' ' + (y + 16) + 'h' + w + '"/>';
    }
    return '<svg viewBox="0 0 44 44" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (s.mattress ? 2.5 : 6) + '"/>' + out + '</svg>';
  }
  function drawBox() {
    var items;
    if (isSet) {
      var n = state.sets, p = size().pillowcases * n;
      items = [['11-product-flat-sheet', n + ' flat sheet' + (n > 1 ? 's' : '')], ['12-product-fitted-sheet', n + ' fitted sheet' + (n > 1 ? 's' : '')],
        [p > 1 ? '10-product-pillowcases' : '10-one-pillowcase', p + ' pillowcase' + (p > 1 ? 's' : '')]];
      if (n > 1) items.push(['10-product-pillowcases', 'Plus 2 free pillowcases']);
    } else items = [[P.image, P.includes[0]]];
    $q('[data-box]').innerHTML = items.map(function (i) { return '<li><img src="' + ASD.image(i[0], 160) + '" srcset="' + ASD.image(i[0], 160) + ' 160w, ' + ASD.image(i[0], 640) + ' 640w" sizes="130px" width="160" height="160" alt="">' + i[1] + '</li>'; }).join('');
  }
  function drawSets() {
    if (!isSet) return;
    $q('[data-sets]').innerHTML = [1, 2, 3].map(function (n) {
      var on = n === state.sets, save = ASD.price.saving(state.size, n), colors = '';
      if (on && n > 1) {
        for (var i = 0; i < n; i++) {
          colors += '<label style="--c:' + ASD.color(setColor(i)).hex + '">Set ' + (i + 1) + '<i></i><select class="asd-select" data-set-color="' + i + '">' + D.colors.map(function (c) { return '<option value="' + c.id + '"' + (c.id === setColor(i) ? ' selected' : '') + '>' + c.name + '</option>'; }).join('') + '</select></label>';
        }
        colors = '<div class="asd-set-option__colors">' + colors + '<p class="asd-set-option__gift">The free pillowcases go in your cart by themselves.</p></div>';
      }
      return '<div class="asd-set-option">' + (n === 2 ? '<em class="asd-tag">Better value</em>' : '') + '<label><input type="radio" name="sets" value="' + n + '"' + (on ? ' checked' : '') + '>' +
        pile(n) + '<b>' + n + (n > 1 ? ' sets' : ' set') + '</b><b>' + $(ASD.price.sets(state.size, n)) + '</b>' +
        '<span>' + A.sets[n - 1] + '</span><span>' + $(ASD.price.perSet(state.size, n)) + ' a set</span>' +
        (n > 1 ? '<span class="asd-set-option__free">Save ' + $(save) + ', and get a free pillowcase pair</span>' : '') + '</label>' + colors + '</div>';
    }).join('');
  }

  function chart() {
    var head, row, note = '';
    if (key === 'pillowcase-pair') { head = ['Size', 'Each pillowcase']; row = function (s) { return [s.note]; }; note = 'Standard fits standard and queen pillows. King fits king pillows.'; }
    else if (key === 'duvet-cover') { head = ['Size', 'For a mattress of']; row = function (s) { return [s.mattress]; }; note = 'Pick the size that matches your mattress.'; }
    else if (P.dim) { head = ['Size', P.short, 'For a mattress of']; row = function (s) { return [s[P.dim], s.mattress]; }; }
    else { head = ['Size', 'Flat', 'Fitted', 'Pillow']; row = function (s) { return [s.flat, s.fitted, s.pillow]; }; }
    return '<table class="asd-chart"><thead><tr>' + head.map(function (h) { return '<th scope="col">' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      sizes.map(function (s) { return '<tr' + (s.id === state.size ? ' class="is-chosen"' : '') + '><th scope="row">' + s.name + '</th>' + row(s).map(function (v) { return '<td>' + v + '</td>'; }).join('') + '</tr>'; }).join('') +
      '</tbody></table>' + (note ? '<p class="asd-chart__note">' + note + '</p>' : '');
  }

  function update() {
    var s = size(), t = $(total()), n = state.sets;
    $q('[data-price]').textContent = t;
    $q('[data-price-note]').textContent = isSet ? 'for ' + ['one', 'two', 'three'][n - 1] + ' ' + s.name + (n > 1 ? ' sets' : ' set') + ', free shipping' : s.name + ', free shipping';
    $q('[data-color-name]').textContent = ASD.color(state.colors[0]).name;
    $q('[data-size-name]').textContent = s.name;
    $q('[data-add]').textContent = 'Add to cart, ' + t;
    drawBox();
    $q('[data-sticky-price]').textContent = t;
    $q('[data-sticky-text]').textContent = s.name + (isSet ? ', ' + n + (n > 1 ? ' sets' : ' set') : ', ' + ASD.color(state.colors[0]).name);
    $q('[data-chart]').innerHTML = chartPane.innerHTML = chart();
    drawSets();
  }

  function setup() {
    $q('[data-swatches]').innerHTML = ASD.swatches('color', state.colors[0]);
    var box = $q('[data-sizes]'); box.dataset.count = sizes.length;
    box.innerHTML = sizes.map(function (s) {
      return '<label class="asd-choice"><input type="radio" name="size" value="' + s.id + '"' + (s.id === state.size ? ' checked' : '') + '><span>' + sizeDrawing(s) + s.name + '<small>' + (s.mattress || s.note.replace(' in', '')) + '</small></span></label>';
    }).join('');
    $q('[data-delivery]').textContent = 'Ships in ' + S.ships + ', arrives in ' + S.arrives + '. Free.';
    $q('[data-reply]').textContent = S.replyTime;
    var fit = $q('[data-fit]');
    if (isSet || key === 'fitted-sheet') fit.innerHTML = 'The fitted sheet fits mattresses up to ' + D.fittedDepth + ' inches deep. <a href="#size">Check yours</a>';
    else if (key === 'pillowcase-pair') fit.textContent = 'Standard also fits queen pillows.';
    else fit.textContent = 'Sizes are for your mattress, in inches.';
    if (!isSet) {
      document.title = P.name + ' | Somela';
      $q('meta[name="description"]').content = P.blurb + ' Organic cotton percale in 12 colors, free shipping.';
      $q('[data-product-schema]').textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Product', name: P.name, brand: { '@type': 'Brand', name: S.name }, description: P.blurb, offers: { '@type': 'AggregateOffer', priceCurrency: 'USD', lowPrice: Math.min.apply(null, Object.values(P.prices)), highPrice: Math.max.apply(null, Object.values(P.prices)), availability: 'https://schema.org/InStock' } });
      $q('[data-title]').textContent = P.name; $q('[data-name]').hidden = true;
      $q('[data-blurb]').textContent = P.blurb + ' Crisp, matte and cool, and it creases like cotton should.';
      $q('[data-back]').hidden = false;
      $q('[data-sets-field]').hidden = true;
      $q('[data-excludes]').textContent = P.excludes.join(', ');
      $q('[data-excludes-row]').hidden = false;
      if (key !== 'fitted-sheet') $q('[data-bed-only]').hidden = true;
      var own = [].find.call(document.querySelectorAll('[data-range] li'), function (li) { return li.innerHTML.indexOf('product=' + key + '"') > -1; });
      if (own) {
        own.querySelector('a').href = ASD.productUrl('sheet-set');
        own.querySelector('img').src = ASD.image('06-stack-white', 640); own.querySelector('img').alt = 'White sheet set, folded and tied';
        own.querySelector('.asd-range__name').textContent = 'The full sheet set';
        own.querySelector('.asd-range__name').nextElementSibling.textContent = 'From ' + $(ASD.price.sets('twin', 1));
      }
      document.getElementById('range-title').textContent = 'Goes with';
    }
    drawThumbs(); show(q.get('color') ? stackAt : 0); update();
  }

  $q('[data-buy-form]').addEventListener('change', function (e) {
    var t = e.target, refocus = null;
    if (t.name === 'color') { state.colors[0] = t.value; drawThumbs(); show(isSet ? stackAt : 1); }
    if (t.name === 'size') state.size = t.value;
    if (t.name === 'sets') { state.sets = +t.value; refocus = '[name="sets"]:checked'; }
    if (t.dataset.setColor) {
      var i = +t.dataset.setColor;
      state.colors[i] = t.value; refocus = '[data-set-color="' + i + '"]';
      if (i === 0) { $q('[name="color"][value="' + t.value + '"]').checked = true; drawThumbs(); show(stackAt); }
    }
    update();
    if (refocus) $q(refocus).focus({ preventScroll: true });
  });

  function add(from) {
    if (isSet) for (var i = 0; i < state.sets; i++) ASD.cart.add(key, state.size, setColor(i), 1);
    else ASD.cart.add(key, state.size, state.colors[0], 1);
    ASD.openCart(from);
  }
  $q('[data-buy-form]').addEventListener('submit', function (e) { e.preventDefault(); add($q('[data-add]')); });
  $q('[data-sticky-add]').addEventListener('click', function (e) { add(e.currentTarget); });

  /* Phone bar shows once the main button has scrolled away */
  var sticky = $q('[data-sticky]');
  new IntersectionObserver(function (en) { sticky.hidden = en[0].isIntersecting || en[0].boundingClientRect.top > 0; }).observe($q('[data-add]'));

  /* Mattress depth */
  var depth = $q('[data-depth]');
  function drawDepth() {
    var d = +depth.value, max = D.fittedDepth, fits = d <= max, k = 8.2, floor = 232, h = d * k, top = floor - h;
    var drop = Math.min(h + (fits ? 0 : -1), max * k), end = top + Math.min(drop, h), L = 22, R = 448;
    $q('[data-depth-out]').textContent = d;
    $q('[data-depth-answer]').textContent = d > max ? 'Too deep. Ours stops at ' + max + ' inches, so the corners would pull off. Please look for a deep pocket sheet.'
      : d >= max - 1 ? 'It fits, with nothing to spare. If you add a topper later, measure again.'
      : 'It fits. The elastic tucks under with ' + (max - d) + ' inches to spare.';
    var m = $q('[data-mattress]'); m.setAttribute('y', top); m.setAttribute('height', h);
    $q('[data-seams]').setAttribute('d', 'M30 ' + (top + h * 0.82) + 'H440');
    var bottom = fits ? floor : end;
    $q('[data-sheet]').setAttribute('d', 'M' + L + ' ' + bottom + 'V' + (top - 2) + 'Q' + L + ' ' + (top - 9) + ' ' + (L + 10) + ' ' + (top - 9) + 'H' + (R - 10) + 'Q' + R + ' ' + (top - 9) + ' ' + R + ' ' + (top - 2) + 'V' + bottom + 'Q' + (R - 60) + ' ' + (bottom - 16) + ' ' + (R - 120) + ' ' + (bottom - 5) + 'T' + (R - 230) + ' ' + (bottom - 5) + 'T' + (L + 70) + ' ' + (bottom - 7) + 'Q' + (L + 25) + ' ' + (bottom - 14) + ' ' + L + ' ' + bottom + 'Z');
    var e = ''; for (var x = L + 8; x < R - 4; x += 15) e += 'M' + x + ' ' + (bottom - 22) + 'l3 9'; $q('[data-elastic]').setAttribute('d', e);
    $q('[data-measure]').setAttribute('d', 'M462 ' + top + 'H502M462 ' + floor + 'H502M482 ' + top + 'V' + (top + h / 2 - 15) + 'M482 ' + (top + h / 2 + 13) + 'V' + floor);
    var t = $q('[data-measure-text]'); t.setAttribute('y', top + h / 2 + 7); t.textContent = d + ' in';
  }
  depth.addEventListener('input', drawDepth);

  /* Comparison. The marks are stitches: two for yes, a cross stitch for no. */
  var yes = '<svg viewBox="0 0 30 30" role="img" aria-label="Yes"><path d="M5 16.5l6.5 7M13.5 22.5 25.5 7" stroke="#1D4A86" stroke-width="4" stroke-linecap="round"/></svg>';
  var no = '<svg viewBox="0 0 30 30" role="img" aria-label="No"><path d="M8 8l14 14M22 8l-5.5 5.5M13.5 16.5 8 22" stroke="#5F7688" stroke-width="3" stroke-linecap="round"/></svg>';
  $q('[data-compare]').innerHTML = A.compare.map(function (r) { return '<tr><th scope="row">' + r[0] + '</th>' + r.slice(1).map(function (v) { return '<td>' + (v === 1 ? yes : v === 0 ? no : v) + '</td>'; }).join('') + '</tr>'; }).join('');

  // Prices inside the page's own text
  document.querySelectorAll('[data-set-price]').forEach(function (el) { var k = el.dataset.setPrice.split(':'); el.textContent = $(ASD.price.sets(k[0], +k[1])); });

  setup(); drawDepth();
  if (location.hash && document.querySelector(location.hash)) document.querySelector(location.hash).scrollIntoView();
})();
