// Parses every JSON-LD block in dist/, reports parse errors and counts schema types.
// Run after a build: node scripts/schema-check.mjs
import fs from 'node:fs';
import path from 'node:path';

const dist = process.argv[2] || 'dist';
const types = {};
const errors = [];
const problems = [];
let pages = 0;

(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    if (!p.endsWith('.html')) continue;
    pages++;
    const html = fs.readFileSync(p, 'utf8');
    for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
      let data;
      try { data = JSON.parse(m[1]); } catch (err) { errors.push(`${path.relative(dist, p)}: ${err.message}`); continue; }
      const nodes = data['@graph'] || [data];
      for (const n of nodes) {
        types[n['@type']] = (types[n['@type']] || 0) + 1;
        if (n['@type'] === 'MenuItem') {
          if (!n.name || !n.url) problems.push(`${path.relative(dist, p)}: MenuItem missing name/url`);
          const offers = [].concat(n.offers || []);
          for (const o of offers) if (!(Number(o.price) > 0) || o.priceCurrency !== 'GBP') problems.push(`${path.relative(dist, p)}: bad offer ${JSON.stringify(o)}`);
        }
        if (n['@type'] === 'ItemList' && n.numberOfItems !== n.itemListElement?.length) problems.push(`${path.relative(dist, p)}: ItemList count mismatch`);
      }
    }
  }
})(dist);

console.log('pages', pages);
console.log('schema types:', Object.entries(types).map(([k, v]) => `${k}×${v}`).join(', '));
console.log('JSON parse errors:', errors.length, errors.slice(0, 5));
console.log('problems:', problems.length, problems.slice(0, 5));
