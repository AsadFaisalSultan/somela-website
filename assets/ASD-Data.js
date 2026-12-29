/* Products, prices, offers, claims and headlines. Shopify replaces this file.
   "provisional" marks values the client still has to confirm. The question
   numbers point to CLIENT-QUESTIONS.md in the project folder. */
window.ASD_DATA = {
  store: {
    name: 'Somela',
    email: 'support@somela.co',
    replyTime: 'within one business day',              // provisional, Q5
    ships: '1 to 2 business days',                     // provisional, Q1
    arrives: '3 to 7 business days',                   // provisional, Q1
    checkoutUrl: ''                                    // set by Shopify
  },

  headlines: {
    live: 'Crisp, cool cotton sheets. Like the ones you grew up with.',
    test: ['Remember when sheets felt like this?', "They wrinkle. They're supposed to."]
  },

  // Set any of these to false and it disappears from the whole site.
  claims: {
    organic: true,
    gots: true,                                        // number wanted, Q14
    oekotex: true,                                     // number wanted, Q15
    usa: true                                          // proof wanted, Q16
  },

  reviews: { enabled: true, app: '' },                 // preview runs on sample reviews, see ASD-Reviews-Data.js

  offer: { freePillowcasesFromSets: 2 },

  colors: [
    { id: 'white', name: 'White', hex: '#f7f6f3' },
    { id: 'gray', name: 'Gray', hex: '#c9cacd' },
    { id: 'pink', name: 'Pink', hex: '#f0c8cd' },
    { id: 'sand', name: 'Sand', hex: '#dbcaaf' },
    { id: 'babyblue', name: 'Baby Blue', hex: '#c6d8ec' },
    { id: 'sage', name: 'Sage Green', hex: '#acba9e' },
    { id: 'sunrise', name: 'Sunrise', hex: '#f0d996' },
    { id: 'olive', name: 'Olive', hex: '#5f6438' },
    { id: 'burgundy', name: 'Burgundy', hex: '#6c2430' },
    { id: 'espresso', name: 'Espresso', hex: '#5b4035' },
    { id: 'nightfall', name: 'Nightfall', hex: '#262f4d' },
    { id: 'midnight', name: 'Midnight', hex: '#2e2f34' }
  ],

  // Dimensions in inches, width by length. Flat, fitted and pillowcase: provisional, Q8
  sizes: [
    { id: 'twin', name: 'Twin', mattress: '39 x 75', flat: '66 x 96', fitted: '39 x 75', pillow: '20 x 30', pillowcases: 1 },
    { id: 'full', name: 'Full', mattress: '54 x 75', flat: '81 x 96', fitted: '54 x 75', pillow: '20 x 30', pillowcases: 2 },
    { id: 'queen', name: 'Queen', mattress: '60 x 80', flat: '90 x 102', fitted: '60 x 80', pillow: '20 x 30', pillowcases: 2 },
    { id: 'king', name: 'King', mattress: '76 x 80', flat: '108 x 102', fitted: '76 x 80', pillow: '20 x 40', pillowcases: 2 },
    { id: 'calking', name: 'Cal King', mattress: '72 x 84', flat: '108 x 102', fitted: '72 x 84', pillow: '20 x 40', pillowcases: 2 }
  ],
  fittedDepth: 16,                                     // provisional, Q7

  products: {
    'sheet-set': {
      name: 'Organic cotton percale sheet set',
      short: 'Sheet set',
      // Total price for 1, 2 and 3 sets. The third column is new: provisional, Q13
      prices: {
        twin: [79, 110, 150],
        full: [89, 130, 177],
        queen: [99, 138, 189],
        king: [119, 170, 234],
        calking: [119, 170, 234]
      }
    },
    // The four pieces below are new products: provisional, Q9 to Q12
    'pillowcase-pair': {
      name: 'Percale pillowcase pair', short: 'Pillowcase pair', image: '10-product-pillowcases',
      blurb: 'Two pillowcases in the same crisp cotton as the set.',
      sizes: [{ id: 'standard', name: 'Standard', note: '20 x 30 in' }, { id: 'king', name: 'King', note: '20 x 40 in' }],
      prices: { standard: 39, king: 45 },
      includes: ['2 pillowcases'], excludes: ['Pillows', 'Sheets']
    },
    'flat-sheet': {
      name: 'Percale flat sheet', short: 'Flat sheet', image: '11-product-flat-sheet',
      blurb: 'The top sheet on its own, with a deep hem to fold back over the blanket.',
      sizes: 'bed', dim: 'flat',
      prices: { twin: 35, full: 42, queen: 49, king: 59, calking: 59 },
      includes: ['1 flat sheet'], excludes: ['Fitted sheet', 'Pillowcases']
    },
    'fitted-sheet': {
      name: 'Percale fitted sheet', short: 'Fitted sheet', image: '12-product-fitted-sheet',
      blurb: 'The bottom sheet on its own. Elastic runs all the way round.',
      sizes: 'bed', dim: 'fitted',
      prices: { twin: 35, full: 42, queen: 49, king: 59, calking: 59 },
      includes: ['1 fitted sheet'], excludes: ['Flat sheet', 'Pillowcases']
    },
    'duvet-cover': {
      name: 'Percale duvet cover', short: 'Duvet cover', image: '13-product-duvet-cover',
      blurb: 'A crisp cotton cover for the comforter you already own.',
      sizes: 'bed',
      prices: { twin: 89, full: 99, queen: 109, king: 129, calking: 129 },
      includes: ['1 duvet cover'], excludes: ['Comforter or duvet insert', 'Sheets', 'Pillowcases']
    }
  }
};
