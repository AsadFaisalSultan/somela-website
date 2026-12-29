/* EXAMPLE REVIEWS for the design preview. No customer wrote any of these.
   Replace them with the real reviews before launch (on Shopify, the review app).
   While sample is true, the page footer says they are examples.

   photos: the numbers of the review pictures that are in assets/images/.
   image-generation/reviews/add-photos.cjs fills it in. */
window.ASD_REVIEWS = {
  sample: true,
  rating: 4.8,                 // owner's figure for the real reviews, to confirm with the client
  count: '5,045',              // client says 5,000+, exact number to confirm
  spread: [86, 10, 2, 1, 1],   // percent at 5, 4, 3, 2, 1 stars, made up
  photos: [],
  /* [stars, name, date, product, color, size, title, text, photo number, topics] */
  list: [
    [5, 'Debbie Kowalski', '2026-12-19', 'sheet-set', 'White', 'Queen', 'Like my moms', 'I have been looking for sheets like this for YEARS. Everything now is that slick stuff. These are like what my mom had, she hung everything out back. Washed them before using and put them on Sunday. Slept great.', 1, 'memory'],
    [5, 'J. Moreno', '2026-12-15', 'sheet-set', 'Baby Blue', 'King', '', 'Nice sheets. Cool to sleep on and they stay on the bed. Would buy again', 2, 'cool'],
    [4, 'Pat in Ohio', '2026-12-08', 'sheet-set', 'Sage Green', 'Queen', 'they wrinkle', 'Just so you know they wrinkle. It says so but I didnt think it would be that much. If I get them out of the dryer right away its not bad. The green is pretty, little more gray than I expected. Feel is very nice.', 3, 'noiron'],
    [5, 'Cindy R', '2026-12-02', 'sheet-set', 'White', 'Queen', 'hot sleeper here', 'Im 58 and I wake up roasting most nights. Not going to say sheets fixed that but I am not peeling them off me anymore. Husband has no opinion lol', 0, 'cool'],
    [5, 'Marcy', '2026-11-28', 'sheet-set', 'Pink', 'Full', 'Very pretty', 'Got the pink for the spare room. Soft looking pink, not bright. Daughter in law already asked where they are from', 4, 'guest'],
    [5, 'Bob H.', '2026-11-21', 'sheet-set', 'Gray', 'King', '', 'Wife ordered these. They are good. Fitted sheet hasnt come off yet which is more than I can say for the last ones.', 5, ''],
    [3, 'Susan Brandt', '2026-11-19', 'sheet-set', 'Sand', 'Queen', 'Ok', 'Not as soft as I was hoping. My sister has the same ones and raves about them so maybe its me. They did get better after a few washes. Color is nice.', 0, 'label'],
    [5, 'MaryJo T', '2026-11-10', 'sheet-set', 'White', 'Cal King', 'Finally fits', 'We have one of those tall mattresses with a topper on it and I fight with the corners every single week. These went on fine. That alone is worth it to me.', 6, 'label'],
    [5, 'glo p', '2026-11-04', 'sheet-set', 'Sunrise', 'Queen', '', 'love the yellow!! so cheerful. washed twice no fading', 7, ''],
    [5, 'Nancy D.', '2026-10-30', 'pillowcase-pair', 'White', 'Standard', 'Trying the pillowcases first', 'Ordered just the pillowcases to see what the fabric was like before spending on sheets. Crisp and cool. Ordering the set this week.', 8, 'cool'],
    [4, 'Kathy L', '2026-10-22', 'sheet-set', 'Nightfall', 'Queen', 'Wash it by itself first', 'Beautiful dark blue. Some color came out in the first wash so dont throw your whites in with it. Shows cat hair but everything does at my house.', 9, ''],
    [5, 'Barb Gunderson', '2026-10-17', 'sheet-set', 'White', 'Twin', 'grandkids', 'Bought two twins for when the grandkids stay over. They have been washed about a hundred times already (juice, dog, don\'t ask) and still look good.', 10, 'guest'],
    [5, 'Anonymous', '2026-10-12', 'sheet-set', 'Olive', 'King', '', 'Was worried the olive would look army. It doesn\'t. Looks really nice with our oak bed.', 11, ''],
    [2, 'Tina F.', '2026-10-06', 'sheet-set', 'Gray', 'Queen', 'not for me', 'Too stiff for my liking even after washing 3 times. I sent them back. Return was easy, they sent the label and I had my money about a week later.', 0, ''],
    [5, 'Diane Castillo', '2026-09-30', 'sheet-set', 'Baby Blue', 'Queen', 'Third set', 'This is my third. One for us, one spare and one went with my son to his new apartment. He actually texted to say thank you which never happens.', 12, 'guest'],
    [5, 'Joyce A', '2026-09-23', 'flat-sheet', 'White', 'Queen', 'For us top sheet people', 'My kids think its funny I still use a top sheet. This one has a nice deep hem that folds over the quilt. Looks the way a bed should look.', 13, 'memory'],
    [5, 'Rita N.', '2026-09-16', 'sheet-set', 'Espresso', 'Full', '', 'Hung them on the line and brought them in at supper time. Oh my. That smell and that feel. I forgot.', 14, 'memory noiron'],
    [4, 'Ellen Jacobs', '2026-09-09', 'sheet-set', 'White', 'King', 'Wash before you judge', 'Kind of stiff right out of the package and I almost sent them back. Glad I didnt. About the fourth wash they were really nice.', 0, ''],
    [5, 'Peggy O\'Neal', '2026-09-01', 'duvet-cover', 'White', 'Queen', '', 'My comforter is perfectly fine it just looked sad. This perked the whole bed up. Has ties inside so it doesnt all slide to the bottom.', 15, ''],
    [5, 'T. Washington', '2026-08-24', 'sheet-set', 'Burgundy', 'Queen', 'Gorgeous color', 'Deep wine color, looks just like the picture. Not heavy or hot which is what I was afraid of with a dark set.', 16, 'cool'],
    [5, 'Bonnie E', '2026-08-18', 'sheet-set', 'White', 'Queen', 'No chemical smell', 'Opened the package and no smell at all. I am picky about that. All cotton like it says.', 0, 'label noiron'],
    [5, 'Cheryl', '2026-08-09', 'fitted-sheet', 'Sage Green', 'Queen', '', 'replaced a fitted sheet that ripped. elastic goes all the way around. good', 17, 'label'],
    [3, 'Pam Underwood', '2026-08-01', 'sheet-set', 'Sunrise', 'Queen', 'Lighter than I thought', 'The fabric is fine, breathes well. I was expecting more of a yellow yellow. Keeping them but would get white next time.', 0, ''],
    [5, 'Donna Y.', '2026-07-21', 'sheet-set', 'Pink', 'Queen', 'for my mother', 'Got these for my mom who is 81 and complains about every sheet ever made. She said now that is a sheet. I have never heard her say that about anything.', 18, 'memory'],
    [5, 'Sandy', '2026-07-13', 'sheet-set', 'White', 'Queen', '', 'Love love love. Already ordered another set', 0, 'guest'],
    [5, 'Frank and Lou Ann', '2026-07-02', 'sheet-set', 'Gray', 'King', 'Good buy', 'Ordered two sets and got the pillowcases free. Box came in five days. So far so good, will update if anything changes.', 0, ''],
    [4, 'karen m.', '2026-06-24', 'sheet-set', 'White', 'Full', 'Nice, a bit snug', 'Good quality. Fitted sheet was snug on my mattress until it was washed, fine now. I wish there were stripes.', 0, 'label'],
    [5, 'Lorraine Petrakis', '2026-06-15', 'sheet-set', 'Baby Blue', 'Queen', 'Just like the old percale', 'I am 67 and I remember when this was just what sheets were. Had about given up. The blue is very light and fresh.', 0, 'memory']
  ]
};
