/* Content for the five ad angle product pages. assemble.js puts it into the
   slots of ASD-Product-Page.html. Layout, prices and offers stay shared.
   On Shopify each entry becomes one product template. */
const base = '../assets/images/';
const photo = (slot, big, w, h, alt, extra) => `<img src="${base}${slot}-${big}.webp" srcset="${base}${slot}-640.webp 640w, ${base}${slot}-${big}.webp ${big}w" ${extra} width="${w}" height="${h}" alt="${alt}">`;
const price = (key, text) => `<span data-set-price="${key}">${text}</span>`;

const head = a => `<title>${a.title} | Somela</title>
<meta name="description" content="${a.description}">
<meta name="robots" content="noindex, follow">
<link rel="canonical" href="ASD-Product-Page.html">
<meta property="og:type" content="product">
<meta property="og:site_name" content="Somela">
<meta property="og:title" content="${a.title}">
<meta property="og:description" content="${a.description}">`;

const why = a => `  <section class="asd-why" aria-labelledby="why-title">
    <div class="asd-container asd-why__grid">
      <div class="asd-why__photo">${photo(a.photo[0], a.photo[1], 1500, 1000, a.photo[2], 'sizes="(min-width: 990px) 54vw, 100vw" loading="lazy"')}</div>
      <div class="asd-why__words">
        <h2 id="why-title">${a.heading}</h2>
        ${a.words}
      </div>
    </div>
  </section>`;

const fold = (q, a) => `<details class="asd-fold" open><summary>${q}</summary><div>
          ${a}
        </div></details>`;

const angle = a => ({
  file: a.file,
  slots: {
    head: head(a),
    stage: photo(a.lead.slot, a.lead.big, 1200, 1200, a.lead.alt, 'data-stage-image sizes="(min-width: 990px) 56vw, 100vw" fetchpriority="high"'),
    headline: a.headline,
    blurb: a.blurb,
    why: why(a.why),
    'close-title': a.closeTitle,
    wrinkle: `        <h2 id="honest-title">${a.wrinkle[0]}</h2>\n        <p class="asd-lead">${a.wrinkle[1]}</p>\n        <p>${a.wrinkle[2]}</p>`,
    question: fold(a.question[0], a.question[1]),
    options: `<script type="application/json" data-angle>\n${JSON.stringify({ lead: a.lead, sets: a.sets, compare: a.compare })}\n</script>`
  }
});

module.exports = [
  angle({
    file: 'ASD-Product-Angle-1-Memory',
    title: 'Cotton percale sheets like the ones you grew up with',
    description: 'Plain, crisp cotton percale, the kind that used to come in off the line. Queen set $99 with free shipping.',
    lead: { slot: '05-clothesline-square', big: 1100, label: 'On the line', alt: 'White cotton pegged on a clothesline in the sun', cap: 'Cotton on the line, the way it used to be done.' },
    headline: 'The sheets you remember from wash day',
    blurb: 'Plain cotton percale, crisp and cool, the kind that used to come in off the line. They crease like the old ones did too.',
    why: {
      photo: ['17-folding-news', 1500, 'Hands folding a crisp white cotton sheet on a wooden table'],
      heading: 'The same plain weave your mother folded',
      words: `<p class="asd-lead">One thread over, one thread under. That's percale, and it's what gives a clean sheet its snap.</p>
        <p>Polyester blends and no-iron finishes saved a lot of ironing. They also changed how a bed feels when you get in. We went back to cotton with no finish on it.</p>`
    },
    closeTitle: 'Look at it the way she would have',
    wrinkle: ['They crease, like hers did', 'She shook them out, pulled them tight and smoothed them with the flat of her hand. That still works.', "Take them out of the dryer while they're a touch damp, or off the line before they're bone dry. By the second night they've settled."],
    question: ['Are they really like the old ones?', "<p>They're the same kind of cloth: cotton, one thread over and one under, with no wrinkle finish on it. We can't promise they'll match the exact sheets in your memory, so wash them, sleep on them, and send them back if they don't feel right.</p>"],
    sets: ['For one bed', 'One on, one in the wash', 'And one for the closet'],
    compare: [['All cotton, no polyester', 1, 1, 0], ['Creases like old cotton sheets', 1, 0, 0], ['No wrinkle-free resin', 1, 0, 1], ['Certified organic', 1, 0, 0], ['Smooth straight from the dryer', 0, 1, 1]]
  }),

  angle({
    file: 'ASD-Product-Angle-2-Cool',
    title: 'Cool cotton percale sheets for warm sleepers',
    description: 'Light, matte cotton percale that lets air through. Queen set $99 with free shipping, and you can send them back washed.',
    lead: { slot: '22-set-by-window', big: 1500, label: 'By the window', alt: 'A folded white sheet set on a table by a window', cap: 'White, in morning light.' },
    headline: 'Cool sheets for people who sleep warm',
    blurb: "Light cotton percale that lets air through and doesn't cling. Cool when you get in, and cool again when you turn over.",
    why: {
      photo: ['01-bed-wide', 1500, 'White cotton sheets and a pillow in window light'],
      heading: 'Why this weave feels cooler',
      words: `<p class="asd-lead">Percale is an open, even weave with no shine. It's light, and air passes through it.</p>
        <div class="asd-why__weaves">
          <figure><img src="${base}weave-percale.svg" width="276" height="276" loading="lazy" alt="Drawing of percale: every thread goes over one and under one"><figcaption><strong>Percale</strong> Light and matte</figcaption></figure>
          <figure><img src="${base}weave-sateen.svg" width="276" height="276" loading="lazy" alt="Drawing of sateen: threads float over several others"><figcaption><strong>Sateen</strong> Heavier, holds more warmth</figcaption></figure>
        </div>`
    },
    closeTitle: 'What you feel at three in the morning',
    wrinkle: ['The creases are part of it', "Cotton with nothing holding it flat will wrinkle. It also sits lightly on you, which is why warm sleepers put up with the creases.", "Smooth them with your hands when you make the bed. If you'd rather have them flat, a no-iron sheet will suit you better."],
    question: ['Will these stop night sweats?', "<p>No sheet can do that. What percale does is let air through, and cotton takes up a little damp, which polyester barely does. If you wake up soaked, or it's new for you, please talk to your doctor.</p>"],
    sets: ['For one bed', 'A fresh one for a warm week', 'And the guest bed'],
    compare: [['All cotton, no polyester', 1, 1, 0], ['The fiber takes up moisture', 1, 1, 0], ['Percale weave', 1, 'Some', 0], ['No wrinkle-free resin', 1, 0, 1], ['Smooth straight from the dryer', 0, 1, 1]]
  }),

  angle({
    file: 'ASD-Product-Angle-3-No-Iron',
    title: 'Cotton percale sheets with no wrinkle finish',
    description: 'Organic cotton percale with no wrinkle-free resin, no softener and no stain repellent. Queen set $99, free shipping.',
    lead: { slot: '04-crumple-hand', big: 1050, label: 'Creased', alt: 'White cotton sheet lying in deep creases', cap: 'What cotton does when nothing is holding it flat.' },
    headline: 'Sheets that wrinkle, because we left the finish off',
    blurb: "Organic cotton with no wrinkle-free resin on it. They come out of the dryer creased, and that's how you can tell.",
    why: {
      photo: ['08-hem-detail', 1000, 'The hem of a plain cotton flat sheet, softly creased'],
      heading: 'Four things we leave off',
      words: `<dl class="asd-carelabel">
          <div><dt>Resin</dt><dd>It holds no-iron cotton flat.</dd></div>
          <div><dt>Softener</dt><dd>It coats the cotton to make it feel silky.</dd></div>
          <div><dt>Brightener</dt><dd>It makes white look whiter than the cotton is.</dd></div>
          <div><dt>Repellent</dt><dd>It keeps stains off, and stays on the cloth.</dd></div>
        </dl>`
    },
    closeTitle: 'What you get when nothing is added',
    wrinkle: ['Same cotton, two finishes', 'A no-iron finish links the cotton fibers together so they stay put. Without it, cotton folds where you fold it.', "To check a sheet you own, squeeze a corner in your fist for ten seconds and let go. If it springs back smooth, read the package. The weave and the blend matter too, so treat it as a clue."],
    question: ['Are no-iron sheets dangerous?', `<p>We don't say that. Some no-iron finishes contain formaldehyde. When the US Government Accountability Office tested 180 textiles in 2010, most came in under the strictest limits it looked at. We'd still rather leave it off something you spend eight hours a night on.</p>
          <p>Source: <a href="https://www.gao.gov/products/GAO-10-875">Formaldehyde in Textiles, GAO-10-875</a></p>`],
    sets: ['For one bed', 'One on, one in the wash', 'And the guest bed'],
    compare: [['No wrinkle-free resin', 1, 0, 1], ['All cotton, no polyester', 1, 1, 0], ['Certified organic', 1, 0, 0], ['Maker lists what was left out', 1, 0, 0], ['Smooth straight from the dryer', 0, 1, 1]]
  }),

  angle({
    file: 'ASD-Product-Angle-4-Label',
    title: 'Cotton sheets with a straight answer to every question',
    description: 'Fiber, weave, finish, mattress depth and returns, all in plain words. Organic cotton percale, Queen set $99.',
    lead: { slot: '02-set-laid-out', big: 1200, label: "What's in it", alt: 'A flat sheet, a fitted sheet and two pillowcases laid out on a wood floor', cap: 'One flat sheet, one fitted sheet, two pillowcases. Twin comes with one.' },
    headline: 'Cotton sheets with nothing in the small print',
    blurb: "What they're made of, how they're woven, how deep they fit and how you send them back. It's all on this page.",
    why: {
      photo: ['19-store-shelf', 1400, 'A store shelf full of sheet sets in plastic bags'],
      heading: 'Five checks, answered',
      words: `<dl class="asd-carelabel">
          <div><dt>Fiber</dt><dd>100% organic cotton</dd></div>
          <div><dt>Weave</dt><dd>Percale, crisp and matte</dd></div>
          <div><dt>Finish</dt><dd>No resin, softener, brightener or repellent</dd></div>
          <div><dt>Depth</dt><dd>Mattresses up to 16 inches</dd></div>
          <div><dt>Returns</dt><dd>Any time, even after washing</dd></div>
        </dl>`
    },
    closeTitle: "What the package won't let you touch",
    wrinkle: ["And here's the catch", 'They wrinkle. Cotton with no finish on it comes out of the dryer creased, and we would rather you heard it from us.', "Smooth them over the bed while they're a touch damp and they settle in a night or two. If you want them flat every time, buy no-iron."],
    question: ['How do I check the sheets I already own?', '<p>Find the sewn-in label on the fitted sheet. "Cotton rich" and "cotton blend" both mean polyester is in there. Then squeeze a corner in your fist for ten seconds. Plain cotton stays creased.</p>'],
    sets: ['Try one first', 'One on, one in the wash', 'And the guest bed'],
    compare: [['All cotton, no polyester', 1, 1, 0], ['Certified organic', 1, 0, 0], ['Maker lists what was left out', 1, 0, 0], ['Can go back after washing', 1, 'Some', 'Some'], ['Smooth straight from the dryer', 0, 1, 1]]
  }),

  angle({
    file: 'ASD-Product-Angle-5-Guest-Room',
    title: 'Cotton percale sheets for your bed and the guest bed',
    description: 'Two Queen sets of crisp cotton percale for $138, with a free pillowcase pair and free shipping. 12 colors.',
    lead: { slot: '18-guest-room', big: 1500, label: 'Guest room', alt: 'A wooden bed made up in white with a quilt at the foot, by a sunny window', cap: 'A guest room ready for company. Bed, quilt and pillows not included.' },
    headline: "Sheets you'd be glad to give a guest",
    blurb: `Crisp, cool cotton for your bed and theirs. One Queen set is ${price('queen:1', '$99')}, two are ${price('queen:2', '$138')}, and the second set brings free pillowcases.`,
    why: {
      photo: ['22-set-by-window', 1500, 'A folded white sheet set tied with cotton tape, on a table by a window'],
      heading: 'The good sheets should not live on one bed',
      words: `<p class="asd-lead">Guest beds tend to get the set that retired from yours. Your visitors notice, and they're too polite to say so.</p>
        <p>Buying two Queen sets together brings each one down to $69. White or Sand is the safe choice if you don't know their taste, and the free pillowcases cover the extra pillow somebody always asks for.</p>`
    },
    closeTitle: 'What your guests will notice',
    wrinkle: ['Make the bed the day before', 'These come out of the dryer creased. Give them a night on the bed and the folds ease out before anybody arrives.', "Smooth them with your hands while they're a touch damp. If you want a sharp edge, iron the top hem and the pillowcases and leave the rest."],
    question: ['What if the two beds are different sizes?', "<p>Add each size to your cart. The lower price per set is for sets of the same size, so two different sizes are charged at the single set price. You still get the free pillowcase pair with any two sets.</p>"],
    sets: ['For one bed', 'Yours and the guest bed', 'And the pullout'],
    compare: [['All cotton, no polyester', 1, 1, 0], ['Certified organic', 1, 0, 0], ['Can go back after washing', 1, 'Some', 'Some'], ['No wrinkle-free resin', 1, 0, 1], ['Smooth straight from the dryer', 0, 1, 1]]
  })
];
