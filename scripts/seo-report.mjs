// SEO report for the built site. Run after `npm run build`:  node scripts/seo-report.mjs
// Reads every page in dist/, groups them by type and writes reports/seo-report.md.
import { readFileSync, readdirSync, statSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIST = join(ROOT, 'dist');
const SITE = 'https://nandosmenue.co.uk';

const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const pages = walk(DIST).filter((f) => f.endsWith('index.html') || f.endsWith('404.html'));

const sitemapUrls = new Set();
for (const f of readdirSync(DIST).filter((f) => /^sitemap-\d+\.xml$/.test(f))) {
  for (const m of readFileSync(join(DIST, f), 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)) sitemapUrls.add(m[1]);
}

const MENU_CATS = new Set(['snack-menu', 'starter-menu', 'peri-peri-chicken', 'burgers-pittas-wraps', 'salads-bowls', 'platters', 'veggie-vegan', 'kids-menu', 'sides-menu', 'sauces', 'desserts', 'drinks', 'sides', 'kids', 'dips']);
const typeOf = (path) => {
  const parts = path.split('/').filter(Boolean);
  if (!parts.length) return 'Home';
  if (parts[0] === 'locations') return parts.length === 1 ? 'Locations hub' : 'Branch page';
  if (parts.length === 2) return 'Dish page';
  if (parts.length === 1 && (MENU_CATS.has(parts[0]) || /menu$/.test(parts[0]) && !/allergen|gluten|breakfast|festive|takeaway|secret/.test(parts[0]))) return 'Menu category';
  return 'Guide or other';
};

const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&');
const text = (h) => h.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
const attr = (h, re) => (h.match(re) || [])[1] ?? '';

const rows = [];
for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  const rel = '/' + relative(DIST, file).split(sep).join('/').replace(/index\.html$/, '');
  const noindex = /<meta name="robots" content="noindex/.test(html);
  const redirect = /http-equiv="refresh"/.test(html);
  const title = decode(attr(html, /<title>([\s\S]*?)<\/title>/));
  const desc = decode(attr(html, /<meta name="description" content="([^"]*)"/));
  const banned = /[-–—:,"“”]/.test(title) || /[-–—:,"“”]/.test(desc);
  const canonical = attr(html, /<link rel="canonical" href="([^"]*)"/);
  const ogImage = attr(html, /<meta property="og:image" content="([^"]*)"/);
  const ogAlt = /property="og:image:alt"/.test(html);
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  const h2 = (html.match(/<h2[\s>]/g) || []).length;
  const main = (html.match(/<main[\s\S]*?<\/main>/) || [html])[0];
  const words = text(main).split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length;
  const imgs = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  const noAlt = imgs.filter((i) => !/\balt=/.test(i)).length;
  const ld = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap((m) => {
    try {
      const j = JSON.parse(m[1]);
      return (Array.isArray(j) ? j : [j]).flatMap((x) => (x['@graph'] ? x['@graph'] : [x])).map((x) => x['@type']);
    } catch {
      return ['PARSE_ERROR'];
    }
  });
  const ogLocal = ogImage.startsWith(SITE) ? join(DIST, ogImage.slice(SITE.length)) : '';
  rows.push({
    path: rel, type: typeOf(rel), noindex, redirect, title, desc, banned, canonical, ogImage, ogAlt, h1, h2, words, imgs: imgs.length, noAlt, ld,
    ogMissing: ogLocal ? !existsSync(ogLocal) : false,
    inSitemap: sitemapUrls.has(SITE + rel),
    canonicalOk: canonical === SITE + rel,
  });
}

const indexable = rows.filter((r) => !r.noindex && !r.redirect);
const issues = [];
for (const r of indexable) {
  const p = (m) => issues.push(`${r.path}: ${m}`);
  if (r.banned) p('title or description has a dash, quote, colon or comma');
  if (!r.title) p('no title');
  else if (r.title.length > 60) p(`title ${r.title.length} chars (over 60)`);
  if (!r.desc) p('no meta description');
  else if (r.desc.length < 70 || r.desc.length > 160) p(`description ${r.desc.length} chars`);
  if (r.h1 !== 1) p(`${r.h1} H1 tags`);
  if (!r.canonicalOk) p(`canonical is ${r.canonical || 'missing'}`);
  if (!r.inSitemap) p('not in sitemap');
  if (!r.ogImage) p('no og:image');
  if (r.ogMissing) p(`og:image file missing (${r.ogImage})`);
  if (r.noAlt) p(`${r.noAlt} images without alt attribute`);
  if (r.ld.includes('PARSE_ERROR')) p('JSON-LD parse error');
}
for (const r of rows.filter((r) => r.noindex && r.inSitemap)) issues.push(`${r.path}: noindex page is in the sitemap`);

const dupTitles = Object.entries(indexable.reduce((m, r) => ((m[r.title] = [...(m[r.title] || []), r.path]), m), {})).filter(([, v]) => v.length > 1);
const dupDesc = Object.entries(indexable.reduce((m, r) => ((m[r.desc] = [...(m[r.desc] || []), r.path]), m), {})).filter(([, v]) => v.length > 1);

const types = [...new Set(rows.map((r) => r.type))];
const avg = (a) => (a.length ? Math.round(a.reduce((s, x) => s + x, 0) / a.length) : 0);
const pct = (n, d) => (d ? `${Math.round((100 * n) / d)}%` : '0%');
const table = types.map((t) => {
  const all = rows.filter((r) => r.type === t);
  const ix = all.filter((r) => !r.noindex && !r.redirect);
  const ldTypes = [...new Set(ix.flatMap((r) => r.ld))].filter(Boolean).join(', ');
  const ogCustom = ix.filter((r) => r.ogImage && !/nandos-peri-peri-menu-uk\.webp$/.test(r.ogImage)).length;
  return `| ${t} | ${all.length} | ${ix.length} | ${all.length - ix.length} | ${avg(ix.map((r) => r.title.length))} | ${avg(ix.map((r) => r.desc.length))} | ${avg(ix.map((r) => r.words))} | ${pct(ogCustom, ix.length)} | ${ldTypes} |`;
});

const date = new Date().toISOString().slice(0, 10);
const md = `# SEO report: nandosmenue.co.uk

Built ${date} from \`dist/\` by \`node scripts/seo-report.mjs\`.

## Summary

- Pages built: **${rows.length}**
- Indexable pages: **${indexable.length}**
- Noindex pages: **${rows.filter((r) => r.noindex).length}** (branches waiting for their article, redirects and 404)
- URLs in sitemap: **${sitemapUrls.size}**
- Problems found: **${issues.length}**
- Duplicate titles: **${dupTitles.length}**, duplicate descriptions: **${dupDesc.length}**

## By page type

| Type | Built | Indexable | Noindex | Avg title | Avg description | Avg words in main | Own OG image | Schema types |
|---|---|---|---|---|---|---|---|---|
${table.join('\n')}

## Problems

${issues.length ? issues.map((i) => `- ${i}`).join('\n') : 'None.'}

## Duplicate titles

${dupTitles.length ? dupTitles.map(([t, v]) => `- "${t}": ${v.join(', ')}`).join('\n') : 'None.'}

## Duplicate descriptions

${dupDesc.length ? dupDesc.slice(0, 30).map(([t, v]) => `- "${t.slice(0, 80)}...": ${v.length} pages`).join('\n') : 'None.'}

## Checks per indexable page

Title present and 60 characters or less; meta description 70 to 160 characters; exactly one H1; canonical equals the page URL;
page is in the sitemap; og:image set and its file exists; every <img> has an alt attribute; JSON-LD parses.
`;
mkdirSync(join(ROOT, 'reports'), { recursive: true });
writeFileSync(join(ROOT, 'reports', 'seo-report.md'), md);
console.log(`pages ${rows.length}, indexable ${indexable.length}, sitemap ${sitemapUrls.size}, problems ${issues.length}, dup titles ${dupTitles.length}, dup desc ${dupDesc.length}`);
console.log(table.join('\n'));
issues.slice(0, 40).forEach((i) => console.log(' -', i));
