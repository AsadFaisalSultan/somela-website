/* Builds the pages. Run "node assemble.js" after editing any ASD-*.html part,
   the product page or the angle content.

   1. Shared parts: whatever sits between <!-- ASD-Name --> and <!-- /ASD-Name -->
      is replaced with ASD-Name/ASD-Name.html.
   2. Angle product pages: ASD-Product-Page.html is copied once per angle, and the
      text between <!-- slot:name --> and <!-- /slot:name --> is replaced with that
      angle's content from ASD-Angles.js. Never edit the ASD-Product-Angle files. */
const fs = require('fs'), path = require('path');
const here = __dirname;
const generated = /^ASD-Product-Angle-/;

const pages = ['index.html'];
for (const dir of fs.readdirSync(here)) {
  if (!/^ASD-.*-Page$/.test(dir)) continue;
  for (const f of fs.readdirSync(path.join(here, dir))) if (f.endsWith('.html') && !generated.test(f)) pages.push(path.join(dir, f));
}
for (const page of pages) {
  const file = path.join(here, page);
  const root = page.includes(path.sep) ? '../' : '';
  const source = fs.readFileSync(file, 'utf8');
  const product = (source.match(/<html[^>]* data-product-page="([^"]+)"/) || [])[1] || '';
  const out = source.replace(/<!-- (ASD-[\w-]+) -->[\s\S]*?<!-- \/\1 -->/g, (_, name) => {
    const part = fs.readFileSync(path.join(here, name, name + '.html'), 'utf8').trim().replaceAll('%root%', root).replaceAll('%product%', product);
    return `<!-- ${name} -->\n${part}\n<!-- /${name} -->`;
  });
  fs.writeFileSync(file, out);
  console.log('assembled', page);
}

const angles = require('./ASD-Product-Page/ASD-Angles.js');
const template = fs.readFileSync(path.join(here, 'ASD-Product-Page', 'ASD-Product-Page.html'), 'utf8');
const names = [...template.matchAll(/<!-- slot:([\w-]+) -->/g)].map(m => m[1]);
for (const angle of angles) {
  const missing = names.filter(n => !(n in angle.slots)), unknown = Object.keys(angle.slots).filter(n => !names.includes(n));
  if (missing.length || unknown.length) throw new Error(`${angle.file}: missing [${missing}] unknown [${unknown}]`);
  const out = template.replace(/<!-- slot:([\w-]+) -->[\s\S]*?<!-- \/slot:\1 -->/g, (_, name) => angle.slots[name].trim());
  fs.writeFileSync(path.join(here, 'ASD-Product-Page', angle.file + '.html'), out);
  console.log('built', angle.file);
}
