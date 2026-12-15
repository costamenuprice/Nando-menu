// Checks every dish article in src/data/item-copy against the owner's rules (2026-12-10).
// Run: npx tsx scripts/check-item-copy.mts
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const { ITEM_COPY } = await import(pathToFileURL(resolve(root, 'src/data/item-copy/index.ts')).href);
const { MENU_ITEMS } = await import(pathToFileURL(resolve(root, 'src/data/menu.ts')).href);

const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
const words = (s: string) => plain(s).split(/\s+/).filter(Boolean);
const sentences = (s: string) =>
  plain(s)
    .replace(/\.\.\.ish/g, 'ish')
    .split(/(?<=[.?!])\s+(?=[A-Z0-9£"'\[])/)
    .filter(Boolean);
const count = (hay: string, needle: string) =>
  needle ? (hay.toLowerCase().match(new RegExp(needle.toLowerCase().replace(/[.*+?^${}()|[\]\\/]/g, '\\$&'), 'g')) || []).length : 0;
const DASH = /[–—]|\s-\s/;
const BAD_HEADING = /[,:"“”]/;
const HOME_ANCHOR = /\[[^\]]*\]\(\/\)/g;
const STUFFED = /\bthe nando's (?!app\b|website\b)/i;

const seen = new Map<string, string>();
const anchors = new Map<string, string>();
let totalProblems = 0;

function checkSentences(id: string, label: string, text: string, bad: string[]) {
  for (const sent of sentences(text)) {
    const k = words(sent).length;
    if (k < 10 || k > 15) bad.push(`${label} sentence ${k}: ${sent}`);
    if (seen.has(sent)) bad.push(`REPEAT (${seen.get(sent)}): ${sent}`);
    seen.set(sent, id);
  }
}

for (const [id, c] of Object.entries(ITEM_COPY) as [string, any][]) {
  const bad: string[] = [];
  const item = MENU_ITEMS.find((m: any) => m.id === id);
  if (!item) bad.push('no menu item with this id');
  // Dishes with very thin data (kids drinks, desserts) may use 5 sections rather than filler.
  if (c.sections.length < 5 || c.sections.length > 9) bad.push(`sections ${c.sections.length} (need 5 to 9)`);
  if (c.faqs.length < 3 || c.faqs.length > 5) bad.push(`faqs ${c.faqs.length} (need 3 to 5)`);
  if (c.title && c.title.length > 60) bad.push(`title ${c.title.length} chars`);
  for (const h of [c.h1 ?? '', ...c.sections.map((s: any) => s.h)]) if (BAD_HEADING.test(h)) bad.push(`heading has , : or quotes: ${h}`);

  const introN = words(c.intro).length;
  if (introN < 50 || introN > 60) bad.push(`intro: ${introN} words`);
  if (DASH.test(c.intro)) bad.push('intro dash');
  checkSentences(id, 'intro', c.intro, bad);

  const bodyParts: string[] = [c.intro];
  c.sections.forEach((s: any, i: number) => {
    const text = s.p.join(' ');
    const n = words(text).length;
    if (n > 60 || n < 50) bad.push(`S${i + 1} "${s.h}": ${n} words`);
    for (const p of s.p) if (words(p).length > 55) bad.push(`S${i + 1} paragraph over 55 words`);
    if (DASH.test(s.h) || DASH.test(text)) bad.push(`S${i + 1} dash`);
    for (const x of [...(s.list ?? []), ...(s.table ? s.table.rows.flat() : [])]) if (DASH.test(x)) bad.push(`S${i + 1} dash in list/table`);
    bodyParts.push(text);
    checkSentences(id, `S${i + 1}`, text, bad);
  });
  c.faqs.forEach((f: any, i: number) => {
    const ss = sentences(f.a);
    const n = words(f.a).length;
    if (ss.length < 2 || ss.length > 3) bad.push(`FAQ${i + 1} ${ss.length} sentences`);
    if (n > 45) bad.push(`FAQ${i + 1} ${n} words`);
    if (DASH.test(f.q) || DASH.test(f.a)) bad.push(`FAQ${i + 1} dash`);
    bodyParts.push(f.a);
    checkSentences(id, `FAQ${i + 1}`, f.a, bad);
  });

  const body = plain(bodyParts.join(' '));
  const total = words(body).length;
  // About 600 words; dishes with thin data may run shorter rather than add filler.
  const minTotal = c.sections.length <= 5 ? 400 : 450;
  if (total < minTotal || total > 700) bad.push(`total ${total} words (aim for about 600)`);
  const kw = count(body, c.keyword);
  if (kw < 1 || kw > 2) bad.push(`main keyword x${kw}`);
  if (!plain(c.intro).toLowerCase().includes(c.keyword.toLowerCase())) bad.push('main keyword missing from intro');
  for (const s of c.secondary) {
    const k = count(body, s);
    if (k !== 1) bad.push(`secondary "${s}" x${k}`);
  }
  const brand = count(body, "Nando's");
  if (brand > 5) bad.push(`"Nando's" x${brand} (stuffing, max 5)`);
  if (STUFFED.test(body)) bad.push(`stuffed phrase: ${body.match(STUFFED)?.[0]}`);
  if (item) {
    // Size notes in brackets, such as "(300ml)" or "(5% ABV)", are not part of the name in prose.
    const name = item.name.replace(/\s*\([^)]*\)/g, '').trim();
    const nameHits = count(body, name);
    // One-word names such as "Chips" are also ordinary words, so they get a looser cap.
    const nameMax = name.split(/\s+/).length === 1 ? 5 : 2;
    if (nameHits < 1 || nameHits > nameMax) bad.push(`item name "${name}" x${nameHits}`);
    const priceHits = count(body, item.price);
    if (priceHits < 1 || priceHits > 2) bad.push(`price ${item.price} x${priceHits}`);
    const kcal = String(item.calories.toLocaleString('en-GB'));
    const kcalHits = count(body, `${kcal} kcal`);
    if (kcalHits < 1 || kcalHits > 2) bad.push(`calories ${kcal} kcal x${kcalHits}`);
  }
  const homeLinks = bodyParts.join(' ').match(HOME_ANCHOR) || [];
  if (homeLinks.length !== 1) bad.push(`home page links x${homeLinks.length}`);
  else {
    // Anchors rotate: the same anchor may not be used by two dishes in a row.
    const a = homeLinks[0].replace(/\(\/\)$/, '').toLowerCase();
    if (anchors.get('last') === a) bad.push(`home anchor same as previous dish: ${homeLinks[0]}`);
    anchors.set('last', a);
  }

  console.log(`${id}: ${bad.length ? bad.length + ' problem(s)' : 'OK'} (${total} words)`);
  for (const b of bad) console.log('  ' + b);
  totalProblems += bad.length;
}
console.log(`\nitems: ${Object.keys(ITEM_COPY).length}, problems: ${totalProblems}`);
process.exitCode = totalProblems ? 1 : 0;
