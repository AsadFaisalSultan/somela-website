/* Builds an email from the form and hands it to the visitor's mail app.
   On Shopify the form posts to the store's contact form instead. */
(function () {
  'use strict';
  var form = document.querySelector('[data-contact]'), after = form.querySelector('[data-after]'), email = ASD.data.store.email;
  var hints = {
    'Size or color': "Tell us your mattress size and depth if you're asking about fit.",
    'My order': 'What would you like to know or change?',
    'A return': "Which pieces are coming back? You don't have to give a reason, though we do like to know.",
    'Something else': 'Take as much room as you need.'
  };
  function topic() { return form.elements.topic.value; }
  function draw() {
    form.querySelector('[data-hint]').textContent = hints[topic()];
    form.querySelector('[data-order]').hidden = !/order|return/.test(topic());
  }
  form.addEventListener('change', draw);

  var asked = new URLSearchParams(location.search).get('about');
  if (asked === 'return') form.querySelector('[value="A return"]').checked = true;
  if (asked === 'order') form.querySelector('[value="My order"]').checked = true;
  draw();
  window.addEventListener('pageshow', draw);

  function check(field) {
    var bad = !field.value.trim(), error = document.getElementById(field.id + '-e');
    error.hidden = !bad;
    if (bad) field.setAttribute('aria-invalid', 'true'); else field.removeAttribute('aria-invalid');
    return !bad;
  }
  form.addEventListener('input', function (e) { if (e.target.getAttribute('aria-invalid')) check(e.target); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var required = [form.elements.name, form.elements.message], wrong = required.filter(function (f) { return !check(f); });
    if (wrong.length) { wrong[0].focus(); return; }
    var order = form.querySelector('[data-order]').hidden ? '' : form.elements.order.value.trim();
    var body = form.elements.message.value.trim() + '\n\n' + form.elements.name.value.trim() + (order ? '\nOrder number: ' + order : '');
    location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(topic() + (order ? ', order ' + order : '')) + '&body=' + encodeURIComponent(body);
    after.textContent = 'Your email should be open now. If nothing happened, write to ' + email + ' from any email you use.';
  });

  document.querySelector('[data-copy]').addEventListener('click', function () {
    var said = document.querySelector('[data-copied]'), link = document.querySelector('[data-address]');
    function select() { getSelection().selectAllChildren(link); said.textContent = 'Selected. Press copy.'; }
    if (navigator.clipboard) navigator.clipboard.writeText(email).then(function () { said.textContent = 'Copied.'; }, select); else select();
  });
})();
