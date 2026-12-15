// SEO summary per page type (home, category, dish, location, guide). Run after a build: node scripts/seo-types.mjs
import fs from 'node:fs';
import path from 'node:path';

const dist = process.argv[2] || 'dist';
const categories = new Set(
  fs.readdirSync(dist, { withFileTypes: true })
    .filter((e) => e.isDirectory() && fs.existsSync(path.join(dist, e.name, 'index.html')))
    .filter((e) => fs.readdirSync(path.join(dist, e.name), { withFileTypes: true }).some((c) => c.isDirectory()))
    .map((e) => e.name)
);

const typeOf = (rel) => {
  const parts = rel.split('/').filter(Boolean);
  if (parts.length === 0) return 'home';
  if (parts[0] === 'locations') return parts.length === 1 ? 'locations hub' : 'location';
  if (parts[0] === 'blog') return 'blog';
  if (categories.has(parts[0])) return parts.length === 1 ? 'category' : 'dish';
  return 'guide/other';
};

const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    e.isDirectory() ? walk(p) : p.endsWith('index.html') && files.push(p);
  }
})(dist);

const stats = {};
for (const f of files) {
  const rel = '/' + path.relative(dist, f).replace(/\\/g, '/').replace(/index\.html$/, '');
  const type = typeOf(rel);
  const h = fs.readFileSync(f, 'utf8');
  const s = (stats[type] ||= { n: 0, words: [], titleLen: [], descLen: [], schema: {}, noOg: 0, noOgImg: 0, imgNoAlt: 0, h2: [], links: [], sample: rel, texts: [] });
  s.n++;
  const t = (h.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  const d = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  s.titleLen.push(t.length);
  s.descLen.push(d.length);
  if (!/property="og:title"/.test(h)) s.noOg++;
  if (!/property="og:image"/.test(h)) s.noOgImg++;
  for (const m of h.matchAll(/"@type"\s*:\s*"([A-Za-z]+)"/g)) s.schema[m[1]] = (s.schema[m[1]] || 0) + 1;
  const main = (h.match(/<main[\s\S]*<\/main>/) || [h])[0]
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/g, ' ')
    .replace(/\s+/g, ' ');
  s.words.push(main.split(' ').filter(Boolean).length);
  s.h2.push((h.match(/<h2[\s>]/g) || []).length);
  s.links.push(((h.match(/<main[\s\S]*<\/main>/) || [''])[0].match(/href="\/[^"]*"/g) || []).length);
  if (s.texts.length < 40) s.texts.push(main);
}

const avg = (a) => Math.round(a.reduce((x, y) => x + y, 0) / a.length);
const min = (a) => Math.min(...a);
// Rough template-similarity: share of 8-word shingles a page shares with the other sampled pages of its type.
const shingles = (txt) => {
  const w = txt.toLowerCase().split(' ');
  const out = new Set();
  for (let i = 0; i + 8 <= w.length; i += 4) out.add(w.slice(i, i + 8).join(' '));
  return out;
};
for (const [type, s] of Object.entries(stats)) {
  let sim = '-';
  if (s.texts.length > 2) {
    const sets = s.texts.map(shingles);
    const counts = new Map();
    sets.forEach((set) => set.forEach((x) => counts.set(x, (counts.get(x) || 0) + 1)));
    const shared = sets.map((set) => [...set].filter((x) => counts.get(x) > sets.length / 2).length / Math.max(set.size, 1));
    sim = Math.round((shared.reduce((a, b) => a + b, 0) / shared.length) * 100) + '%';
  }
  console.log(`\n## ${type}: ${s.n} pages (e.g. ${s.sample})`);
  console.log(`  words avg ${avg(s.words)} (min ${min(s.words)}) | h2 avg ${avg(s.h2)} | internal links avg ${avg(s.links)}`);
  console.log(`  title len avg ${avg(s.titleLen)} (max ${Math.max(...s.titleLen)}) | desc len avg ${avg(s.descLen)} (min ${min(s.descLen)})`);
  console.log(`  missing og:title ${s.noOg} | missing og:image ${s.noOgImg} | template-shared text ~${sim}`);
  console.log(`  schema: ${Object.entries(s.schema).map(([k, v]) => `${k}×${v}`).join(', ')}`);
}
