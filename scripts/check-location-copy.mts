// Checks the generated branch page copy (src/data/location-copy.ts) against the owner's writing rules.
// Run: npx tsx scripts/check-location-copy.mts
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const { getAllLocationCopy, wordCount } = await import(pathToFileURL(resolve(root, 'src/data/location-copy.ts')).href);
const { UK_LOCATIONS } = await import(pathToFileURL(resolve(root, 'src/data/locations.ts')).href);

const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
const sentences = (s: string) => plain(s).split(/(?<=[.?!])\s+(?=[A-Z0-9£])/).filter(Boolean);

const all: Map<string, any> = getAllLocationCopy();
const seen = new Map<string, string>();
const problems: string[] = [];
let totalWords = 0;
let minWords = Infinity;
let maxWords = 0;

for (const loc of UK_LOCATIONS) {
  const c = all.get(loc.slug);
  const p = (m: string) => problems.push(`${loc.slug}: ${m}`);
  if (!c) { p('no copy'); continue; }
  c.problems.forEach((m: string) => p(m));

  const blocks: string[] = [c.intro, ...c.sections.flatMap((s: any) => s.p)];
  const faqText = c.faqs.map((f: any) => f.a);
  const words = blocks.reduce((n, b) => n + wordCount(b), 0) + faqText.reduce((n: number, a: string) => n + wordCount(a), 0);
  totalWords += words; minWords = Math.min(minWords, words); maxWords = Math.max(maxWords, words);

  const iw = wordCount(c.intro);
  if (iw < 50 || iw > 60) p(`intro ${iw} words`);
  if (c.sections.length < 6 || c.sections.length > 9) p(`${c.sections.length} sections`);
  for (const s of c.sections) {
    const w = s.p.reduce((n: number, x: string) => n + wordCount(x), 0);
    if (w < 50 || w > 60) p(`"${s.h}" ${w} words`);
    if (/[,:"“”]/.test(s.h)) p(`heading has banned punctuation: ${s.h}`);
    s.p.forEach((x: string) => { if (wordCount(x) > 55) p(`paragraph over 55 words in "${s.h}"`); });
  }
  if (c.faqs.length < 3 || c.faqs.length > 5) p(`${c.faqs.length} FAQs`);
  c.faqs.forEach((f: any) => { if (wordCount(f.a) > 45) p(`FAQ answer over 45 words: ${f.q}`); });

  const body = [...blocks, ...faqText];
  for (const b of body) {
    if (/\s[-–—]\s|—|–/.test(plain(b))) p(`dash in: ${b.slice(0, 60)}`);
    for (const s of sentences(b)) {
      const n = s.split(/\s+/).length;
      if (n < 10 || n > 15) p(`sentence ${n} words: ${s}`);
      const prev = seen.get(s);
      if (prev && prev !== loc.slug) p(`sentence repeated from ${prev}: ${s}`);
      seen.set(s, loc.slug);
    }
  }
  const joined = body.join(' ');
  const homeLinks = (joined.match(/\]\(\/\)/g) || []).length;
  if (homeLinks !== 1) p(`${homeLinks} home links`);
  const brand = (plain(joined).match(/Nando['’]s/g) || []).length;
  if (brand > 5) p(`Nando's used ${brand} times`);
  if (/\bthe nando['’]s (?!app\b|website\b)/i.test(plain(joined))) p('stuffing phrase "the Nando\'s"');
  if (/only 13|HFA/i.test(joined)) p('banned halal wording');
}

// Hub page (/locations/): same rules, hand-written sentences with live numbers.
{
  const hubMod = await import(pathToFileURL(resolve(root, 'src/data/locations-hub-copy.ts')).href);
  const c = hubMod.LOCATIONS_HUB_COPY;
  const p = (m: string) => problems.push(`HUB: ${m}`);
  const iw = wordCount(c.intro);
  if (iw < 48 || iw > 50) p(`intro ${iw} words (48 to 50)`);
  let words = iw;
  // Owner's local SEO prompt (2026-12-15): every block 50 to 55 words, FAQ answers 50 to 55 words.
  const blocks = [hubMod.HUB_SEARCH, hubMod.HUB_EXPLORE, ...hubMod.HUB_EXPLORE.nations, hubMod.HUB_POPULAR, ...hubMod.HUB_POPULAR.cities, ...c.sections];
  for (const s of blocks) {
    const w = s.p.reduce((n: number, x: string) => n + wordCount(x), 0);
    words += w;
    if (w < 50 || w > 55) p(`"${s.h}" ${w} words (50 to 55)`);
    if (/["“”]|—|–/.test(s.h)) p(`heading punctuation: ${s.h}`);
  }
  c.faqs.forEach((f: any) => { words += wordCount(f.a); if (wordCount(f.a) < 50 || wordCount(f.a) > 55) p(`FAQ ${wordCount(f.a)} words (50 to 55): ${f.q}`); });
  const body = [c.intro, ...blocks.flatMap((s: any) => s.p), ...c.faqs.map((f: any) => f.a)];
  for (const b of body) {
    if (/—|–|\s-\s/.test(plain(b))) p(`dash: ${b.slice(0, 50)}`);
    for (const s of sentences(b)) {
      const n = s.split(/\s+/).length;
      if (n < 10 || n > 15) p(`sentence ${n} words: ${s}`);
      if (seen.has(s)) p(`sentence repeated from ${seen.get(s)}: ${s}`);
    }
  }
  const joined = plain(body.join(' '));
  if ((body.join(' ').match(/\]\(\/\)/g) || []).length !== 1) p('needs exactly 1 home link');
  if (/only 13|HFA|verified|real-time|best seller|most ordered/i.test(joined)) p('banned wording');
  console.log(`hub words: ${words}`);
}

// Researched articles (src/data/location-articles.ts): owner's local SEO prompt rules.
// `--file src/data/location-articles/batch-2.ts` checks only that batch file and prints only its problems.
const fileIdx = process.argv.indexOf('--file');
const onlyFile = fileIdx > -1 ? process.argv[fileIdx + 1] : '';
if (onlyFile) problems.length = 0;
{
  const mod = await import(pathToFileURL(resolve(root, onlyFile || 'src/data/location-articles.ts')).href);
  const LOCATION_ARTICLES = mod.LOCATION_ARTICLES ?? Object.values(mod).find((v) => v && typeof v === 'object') ?? {};
  const slugs = new Set(UK_LOCATIONS.map((l: any) => l.slug));
  const seenArticle = new Map<string, string>();
  for (const [slug, a] of Object.entries<any>(LOCATION_ARTICLES)) {
    const p = (m: string) => problems.push(`ARTICLE ${slug}: ${m}`);
    for (const x of [a.intro, ...a.sections.flatMap((s: any) => s.p), ...a.faqs.map((f: any) => f.a)]) {
      for (const s of sentences(x)) {
        const k = s.toLowerCase();
        const prev = seenArticle.get(k);
        if (prev && prev !== slug) p(`sentence also used on ${prev}: ${s}`);
        else seenArticle.set(k, slug);
      }
    }
    if (!slugs.has(slug)) p('slug not in branch list');
    const iw = wordCount(a.intro);
    if (iw < 48 || iw > 50) p(`intro ${iw} words (48 to 50)`);
    if (a.sections.length !== 10) p(`${a.sections.length} H2 sections (needs 10)`);
    if (a.faqs.length !== 3) p(`${a.faqs.length} FAQs (needs 3)`);
    for (const s of a.sections) {
      const w = s.p.reduce((n: number, x: string) => n + wordCount(x), 0);
      if (w < 50 || w > 55) p(`"${s.h}" ${w} words (50 to 55)`);
      const hw = s.h.split(/\s+/).length;
      if (hw < 5 || hw > 12) p(`heading ${hw} words: ${s.h}`);
      // The prompt's fixed outline uses commas, colons and question marks; only quotes and dashes are banned.
      if (/["“”]|—|–|\s-\s/.test(s.h)) p(`heading punctuation: ${s.h}`);
    }
    for (const f of a.faqs) {
      const w = wordCount(f.a);
      if (w < 50 || w > 55) p(`FAQ "${f.q}" ${w} words (50 to 55)`);
      if (/[,"“”]/.test(f.q)) p(`FAQ question punctuation: ${f.q}`);
    }
    const body = [a.intro, ...a.sections.flatMap((s: any) => s.p), ...a.faqs.map((f: any) => f.a)];
    for (const b of body) {
      if (/—|–|\s-\s/.test(plain(b))) p(`dash: ${b.slice(0, 50)}`);
      for (const s of sentences(b)) {
        const n = s.split(/\s+/).length;
        if (n < 10 || n > 15) p(`sentence ${n} words: ${s}`);
      }
    }
    const kw = plain(body.join(' ')).split(a.keyword).length - 1;
    if (kw < 1 || kw > 2) p(`keyword "${a.keyword}" in body ${kw} times (1 to 2)`);
    if (!plain(a.intro).includes(a.keyword)) p('keyword missing from intro');
    if (/only 13|HFA|verified|real-time|best seller|most ordered/i.test(plain(body.join(' ')))) p('banned wording');
  }
  console.log(`articles: ${Object.keys(LOCATION_ARTICLES).length}`);
}
if (onlyFile) {
  console.log(`problems: ${problems.length}`);
  problems.forEach((x) => console.log(' -', x));
  process.exit(0);
}

console.log(`branches:${UK_LOCATIONS.length}, words per page: min ${minWords}, avg ${Math.round(totalWords / UK_LOCATIONS.length)}, max ${maxWords}`);
console.log(`problems: ${problems.length}`);
problems.slice(0, 60).forEach((x) => console.log(' -', x));
