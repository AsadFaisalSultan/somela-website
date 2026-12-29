/* Shared behaviour: lookups, prices, the cart and the links between pages.
   Everything that touches money goes through ASD.price or ASD.cart, so those
   two objects are what gets swapped for Shopify. */
(function () {
  'use strict';
  var D = window.ASD_DATA;
  var root = document.documentElement.getAttribute('data-root') || '';

  function byId(list, id) { return list.find(function (x) { return x.id === id; }); }
  function money(n) { return '$' + (Number.isInteger(n) ? n : n.toFixed(2)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var price = {
    // Cheapest total for any number of sets in one size, built from the 1, 2 and 3 set prices
    sets: function (size, count) {
      var p = D.products['sheet-set'].prices[size], best = [0];
      for (var i = 1; i <= count; i++) {
        best[i] = Math.min.apply(null, [1, 2, 3].filter(function (n) { return n <= i; }).map(function (n) { return best[i - n] + p[n - 1]; }));
      }
      return best[count];
    },
    perSet: function (size, count) { return Math.floor(price.sets(size, count) / count); },
    saving: function (size, count) { return count * price.sets(size, 1) - price.sets(size, count); },
    piece: function (product, size) { return D.products[product].prices[size]; }
  };

  function sizesFor(product) {
    var s = D.products[product].sizes;
    return Array.isArray(s) ? s : D.sizes;
  }

  var KEY = 'asd-cart';
  var cart = {
    lines: [],
    load: function () {
      try { cart.lines = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { cart.lines = []; }
      cart.lines = cart.lines.filter(function (l) {
        return D.products[l.product] && byId(D.colors, l.color) && byId(sizesFor(l.product), l.size) && l.qty > 0;
      });
    },
    save: function () {
      try { localStorage.setItem(KEY, JSON.stringify(cart.lines)); } catch (e) { /* private window: cart lasts for this page */ }
      document.dispatchEvent(new CustomEvent('asd:cart'));
    },
    add: function (product, size, color, qty) {
      var line = cart.lines.find(function (l) { return l.product === product && l.size === size && l.color === color; });
      if (line) line.qty = Math.min(20, line.qty + (qty || 1));
      else cart.lines.push({ product: product, size: size, color: color, qty: qty || 1 });
      cart.save();
    },
    setQty: function (index, qty) {
      if (qty < 1) cart.lines.splice(index, 1);
      else cart.lines[index].qty = Math.min(20, qty);
      cart.save();
    },
    summary: function () {
      var groups = {}, pieces = [], sets = 0, count = 0, total = 0, saved = 0, first = null;
      cart.lines.forEach(function (l, i) {
        count += l.qty;
        if (l.product === 'sheet-set') {
          first = first || l;
          sets += l.qty;
          (groups[l.size] = groups[l.size] || { size: l.size, count: 0, lines: [] }).lines.push({ index: i, line: l });
          groups[l.size].count += l.qty;
        } else {
          var t = price.piece(l.product, l.size) * l.qty;
          total += t;
          pieces.push({ index: i, line: l, total: t });
        }
      });
      var setGroups = Object.keys(groups).map(function (k) {
        var g = groups[k];
        g.total = price.sets(k, g.count);
        g.saving = price.saving(k, g.count);
        g.perSet = price.perSet(k, g.count);
        total += g.total; saved += g.saving;
        return g;
      });
      var gift = null;
      if (sets >= D.offer.freePillowcasesFromSets) {
        gift = { color: first.color, size: /king/.test(first.size) ? 'King' : 'Standard' };
      }
      return { groups: setGroups, pieces: pieces, sets: sets, count: count + (gift ? 1 : 0), total: total, saved: saved, gift: gift, first: first };
    }
  };

  window.ASD = {
    data: D, root: root, price: price, cart: cart, money: money, esc: esc,
    color: function (id) { return byId(D.colors, id); },
    size: function (id, product) { return byId(product ? sizesFor(product) : D.sizes, id); },
    sizesFor: sizesFor,
    image: function (slot, width) { return root + 'assets/images/' + slot + '-' + width + '.webp'; },
    productUrl: function (product, params) {
      var q = new URLSearchParams(Object.assign({ product: product }, params || {}));
      return root + 'ASD-Product-Page/ASD-Product-Page.html?' + q;
    },
    openCart: function (from) { document.dispatchEvent(new CustomEvent('asd:open-cart', { detail: { from: from } })); },
    swatches: function (name, selected) {
      return D.colors.map(function (c) {
        return '<label class="asd-swatch" style="--c:' + c.hex + '" title="' + c.name + '"><input type="radio" name="' + name + '" value="' + c.id + '" aria-label="' + c.name + '"' + (c.id === selected ? ' checked' : '') + '><span></span></label>';
      }).join('');
    },
    // Keeps Tab inside an open drawer
    trap: function (panel, e) {
      if (e.key !== 'Tab') return;
      var f = [].filter.call(panel.querySelectorAll('a[href], button:not([disabled]), input, select, summary'), function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  };

  cart.load();
  window.addEventListener('storage', function (e) { if (e.key === KEY) { cart.load(); document.dispatchEvent(new CustomEvent('asd:cart')); } });

  // Claims switched off in the data file are taken out of the page
  document.addEventListener('DOMContentLoaded', function () {
    Object.keys(D.claims).forEach(function (k) {
      if (!D.claims[k]) document.querySelectorAll('[data-claim="' + k + '"]').forEach(function (el) { el.remove(); });
    });
    if (!D.reviews.enabled) document.querySelectorAll('[data-reviews]').forEach(function (el) { el.remove(); });
  });
})();
