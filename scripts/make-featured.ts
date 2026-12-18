// Builds 1200x630 featured (social/OG) images for category, allergen and nutrition pages,
// each under 100 KB, plus src/data/featured.json with the alt text for every image.
// Run: npx tsx scripts/make-featured.ts
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { MENU_CATEGORIES, MENU_ITEMS, type MenuItem } from '../src/data/menu';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = path.join(ROOT, 'public');
const OUT_DIR = path.join(PUBLIC, 'images', 'featured');
const MAX_BYTES = 100 * 1024;
const W = 1200;
const H = 630;
const PANEL = 540; // dark text panel on the left
fs.mkdirSync(OUT_DIR, { recursive: true });

const RED = '#C8102E';
const AMBER = '#F4A300';
const CHARCOAL = '#0B0B0D';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/'/g, '&#39;');

function wrap(text: string, max: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    if ((line + ' ' + word).trim().length > max && line) {
      lines.push(line);
      line = word;
    } else line = (line + ' ' + word).trim();
  }
  if (line) lines.push(line);
  return lines;
}

function pickPhotos(items: MenuItem[], n = 3): MenuItem[] {
  const seen = new Set<string>();
  const out: MenuItem[] = [];
  const ranked = [...items].sort((a, b) => (a.top10Rank ?? 99) - (b.top10Rank ?? 99));
  for (const it of ranked) {
    if (!it.image || seen.has(it.image) || !fs.existsSync(path.join(PUBLIC, it.image))) continue;
    seen.add(it.image);
    out.push(it);
    if (out.length === n) break;
  }
  return out;
}

const listNames = (names: string[]) =>
  names.length <= 1 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;

async function photoTile(src: string, w: number, h: number) {
  return sharp(path.join(PUBLIC, src)).resize(w, h, { fit: 'cover', position: 'attention' }).toBuffer();
}

async function build(slug: string, kicker: string, title: string, sub: string, photos: MenuItem[]) {
  const gap = 6;
  const rightW = W - PANEL;
  const tiles: sharp.OverlayOptions[] = [];
  if (photos.length >= 3) {
    const topH = Math.round(H * 0.56);
    const botH = H - topH - gap;
    const halfW = Math.floor((rightW - gap) / 2);
    tiles.push({ input: await photoTile(photos[0].image, rightW, topH), left: PANEL, top: 0 });
    tiles.push({ input: await photoTile(photos[1].image, halfW, botH), left: PANEL, top: topH + gap });
    tiles.push({ input: await photoTile(photos[2].image, rightW - halfW - gap, botH), left: PANEL + halfW + gap, top: topH + gap });
  } else if (photos.length > 0) {
    tiles.push({ input: await photoTile(photos[0].image, rightW, H), left: PANEL, top: 0 });
  }

  const titleLines = wrap(title, 15);
  const fontSize = titleLines.length > 3 ? 46 : 56;
  const lineH = Math.round(fontSize * 1.12);
  const titleTop = 230 - ((titleLines.length - 2) * lineH) / 2;
  const subLines = wrap(sub, 34);
  const subTop = titleTop + titleLines.length * lineH + 26;
  const font = "'Poppins', 'Segoe UI', Arial, sans-serif";

  const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="fade" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stop-color="${CHARCOAL}" stop-opacity="1"/>
        <stop offset="1" stop-color="${CHARCOAL}" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="glow" cx="0" cy="1" r="0.9">
        <stop offset="0" stop-color="${RED}" stop-opacity="0.35"/>
        <stop offset="1" stop-color="${RED}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect x="${PANEL}" y="0" width="90" height="${H}" fill="url(#fade)"/>
    <rect x="0" y="0" width="${W}" height="8" fill="${RED}"/>
    <rect x="56" y="${titleTop - fontSize - 58}" width="${kicker.length * 10.5 + 32}" height="34" rx="17" fill="${AMBER}"/>
    <text x="72" y="${titleTop - fontSize - 35}" font-family="${font}" font-size="16" font-weight="700" letter-spacing="1.5" fill="#111318">${esc(kicker.toUpperCase())}</text>
    ${titleLines
      .map((l, i) => `<text x="56" y="${titleTop + i * lineH}" font-family="${font}" font-size="${fontSize}" font-weight="800" fill="#FFFFFF">${esc(l)}</text>`)
      .join('\n    ')}
    <rect x="56" y="${subTop - 16}" width="64" height="5" rx="2.5" fill="${RED}"/>
    ${subLines
      .map((l, i) => `<text x="56" y="${subTop + 24 + i * 30}" font-family="${font}" font-size="22" font-weight="500" fill="#D7DAE0">${esc(l)}</text>`)
      .join('\n    ')}
    <text x="56" y="${H - 44}" font-family="${font}" font-size="18" font-weight="700" fill="#FFFFFF" fill-opacity="0.85">nandomenu.co.uk</text>
    <text x="56" y="${H - 20}" font-family="${font}" font-size="13" font-weight="500" fill="#FFFFFF" fill-opacity="0.5">Independent guide · Not affiliated with Nando's</text>
  </svg>`;

  const base = sharp({ create: { width: W, height: H, channels: 3, background: CHARCOAL } }).composite([
    { input: Buffer.from(`<svg width="${W}" height="${H}"><rect width="${PANEL}" height="${H}" fill="url(#g)"/><defs><radialGradient id="g" cx="0" cy="1" r="0.9"><stop offset="0" stop-color="${RED}" stop-opacity="0.35"/><stop offset="1" stop-color="${RED}" stop-opacity="0"/></radialGradient></defs></svg>`), left: 0, top: 0 },
    ...tiles,
    { input: Buffer.from(svg), left: 0, top: 0 },
  ]);
  const flat = await base.png().toBuffer();

  let quality = 80;
  let buf: Buffer;
  do {
    buf = await sharp(flat).webp({ quality, effort: 6 }).toBuffer();
    quality -= 6;
  } while (buf.length > MAX_BYTES && quality > 30);
  if (buf.length > MAX_BYTES) throw new Error(`${slug} still ${buf.length} bytes`);
  fs.writeFileSync(path.join(OUT_DIR, `${slug}.webp`), buf);
  return { bytes: buf.length, quality: quality + 6 };
}

const manifest: Record<string, { src: string; alt: string; width: number; height: number }> = {};
const report: string[] = [];

async function add(key: string, slug: string, kicker: string, title: string, sub: string, photos: MenuItem[], alt: string) {
  const r = await build(slug, kicker, title, sub, photos);
  manifest[key] = { src: `/images/featured/${slug}.webp`, alt, width: W, height: H };
  report.push(`${slug}.webp  ${(r.bytes / 1024).toFixed(1)} KB  (q${r.quality})`);
}

for (const c of MENU_CATEGORIES) {
  const items = MENU_ITEMS.filter((i) => i.categoryId === c.id);
  const photos = pickPhotos(items);
  const alt = `${c.title} UK: ${listNames(photos.map((p) => p.name))}, with prices, calories and allergens`;
  await add(c.slug, c.slug, `UK menu ${2026}`, c.title, 'Prices, calories & allergens for every dish', photos, alt);
}

const pickAcross = (ids: string[]) => ids.map((id) => MENU_ITEMS.find((i) => i.id === id)).filter((x): x is MenuItem => Boolean(x));

const allergenPhotos = pickPhotos(pickAcross(['half-chicken', 'halloumi-sticks-dip', 'sunset-burger', 'peri-salted-chips', 'spicy-rice']));
await add(
  'allergen-menu',
  'nandos-allergen-menu',
  'Allergen guide',
  "Nando's Allergen Menu",
  '14 UK allergens checked for every dish',
  allergenPhotos,
  `Nando's allergen menu UK: ${listNames(allergenPhotos.map((p) => p.name))}, with the 14 UK allergens for each dish`
);

const nutritionPhotos = pickPhotos(pickAcross(['chicken-butterfly', '4-boneless-chicken-thighs', 'long-stem-broccoli', 'half-chicken', 'spicy-rice']));
await add(
  'nandos-nutrition',
  'nandos-nutrition',
  'Nutrition',
  "Nando's Nutrition",
  'Calories, protein, carbs & fat, plus a meal finder',
  nutritionPhotos,
  `Nando's nutrition UK: ${listNames(nutritionPhotos.map((p) => p.name))}, with calories, protein, carbs and fat`
);

const calcPhotos = pickPhotos(pickAcross(['fino-pitta', 'peri-salted-chips', 'half-chicken', 'garlic-bread', 'corn-on-the-cob']));
await add(
  'nutrition-calculator',
  'nandos-calorie-calculator-uk',
  'Calculator',
  "Nando's Calorie Calculator",
  'Build your meal and see calories and macros',
  calcPhotos,
  `Nando's calorie calculator: ${listNames(calcPhotos.map((p) => p.name))}, added up into one meal`
);

const homePhotos = pickPhotos(pickAcross(['half-chicken', 'chicken-butterfly', 'sunset-burger']));
await add(
  'home',
  'nandos-menu-uk',
  `UK menu ${2026}`,
  "Nando's Menu UK With Prices",
  'Prices, calories & allergens for every dish',
  homePhotos,
  `Nando's menu UK with prices: ${listNames(homePhotos.map((p) => p.name))}, with calories and allergens for every dish`
);

// Opening hours guide: the branch count and the most common opening time come from the branch data.
const { HOURS_STATS, fmt12 } = await import('../src/data/opening-hours');
const hoursPhotos = pickPhotos(pickAcross(['half-chicken', 'grilled-chicken-wrap', 'peri-salted-chips']));
await add(
  'opening-hours',
  'nandos-opening-hours-uk',
  'Opening hours',
  "Nando's Opening Hours UK",
  `Weekly times for ${HOURS_STATS.total} branches, most open at ${fmt12(HOURS_STATS.commonOpen)}`,
  hoursPhotos,
  `Nando's opening hours UK: ${listNames(hoursPhotos.map((p) => p.name))}, with weekly times for ${HOURS_STATS.total} branches`
);

fs.writeFileSync(path.join(ROOT, 'src', 'data', 'featured.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log(report.join('\n'));

// ---------- Dish pages: one card per dish photo, keyed by the photo path ----------
const { BREAKFAST_ITEMS } = await import('../src/data/guides');
const DISH_DIR = path.join(OUT_DIR, 'dishes');
fs.mkdirSync(DISH_DIR, { recursive: true });
const dishManifest: Record<string, { src: string; alt: string; width: number; height: number }> = {};
const dishSources: { name: string; price: string; cal: string; image: string; id: string }[] = [
  ...MENU_ITEMS.map((i) => ({ name: i.name, price: i.price, cal: i.caloriesLabel, image: i.image, id: i.id })),
  ...BREAKFAST_ITEMS.map((b: any) => ({ name: b.name, price: b.price, cal: `${b.calories} kcal`, image: b.image, id: `breakfast-${b.id}` })),
];
let dishBytes = 0;
for (const d of dishSources) {
  if (!d.image || dishManifest[d.image] || !fs.existsSync(path.join(PUBLIC, d.image))) continue;
  const slug = d.id.replace(/[^a-z0-9-]/gi, '-').toLowerCase();
  const r = await build(`dishes/${slug}`, 'Menu item', `Nando's ${d.name}`, `${d.price} · ${d.cal} · allergens`, [{ image: d.image } as MenuItem]);
  dishBytes += r.bytes;
  dishManifest[d.image] = {
    src: `/images/featured/dishes/${slug}.webp`,
    alt: `Nando's ${d.name} UK dish card showing the price ${d.price} and ${d.cal}`,
    width: W,
    height: H,
  };
}
fs.writeFileSync(path.join(ROOT, 'src', 'data', 'featured-dishes.json'), JSON.stringify(dishManifest, null, 2) + '\n');
console.log(`${Object.keys(dishManifest).length} dish images → public/images/featured/dishes/ (${(dishBytes / 1024 / 1024).toFixed(1)} MB)`);

// ---------- Locations hub ----------
await add('locations-hub', 'nandos-locations-uk', 'Branch finder', "Nando's UK Locations", 'Find a branch, opening times & directions', pickPhotos(pickAcross(['half-chicken', 'chicken-butterfly', 'sunset-burger'])), "Nando's UK locations branch finder card with half chicken, chicken butterfly and sunset burger photos");
fs.writeFileSync(path.join(ROOT, 'src', 'data', 'featured.json'), JSON.stringify(manifest, null, 2) + '\n');

// ---------- Branch pages (only branches listed on /locations/) ----------
// Each card shows the branch name and postcode beside three dish photos, picked from a fixed
// pool by the branch slug so neighbouring branches do not all share one picture.
const { LISTED_LOCATIONS } = await import('../src/data/published-locations');
const LOC_DIR = path.join(OUT_DIR, 'locations');
fs.mkdirSync(LOC_DIR, { recursive: true });
const withPhoto = (ids: string[]) => pickAcross(ids).filter((i) => i.image && fs.existsSync(path.join(PUBLIC, i.image)));
const mains = withPhoto(['half-chicken', 'chicken-butterfly', 'whole-chicken', 'sunset-burger', '4-boneless-chicken-thighs', 'fino-pitta']);
const sidesPool = withPhoto(['peri-salted-chips', 'spicy-rice', 'halloumi-sticks-dip', 'corn-on-the-cob', 'garlic-bread', 'long-stem-broccoli']);
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const locManifest: Record<string, { src: string; alt: string; width: number; height: number }> = {};
let locBytes = 0;
for (const l of LISTED_LOCATIONS) {
  const h = hash(l.slug);
  const photos = [mains[h % mains.length], sidesPool[h % sidesPool.length], sidesPool[(h + 2) % sidesPool.length]];
  const r = await build(`locations/${l.slug}`, 'Branch guide', `Nando's ${l.branch}`, `Address, opening times & directions · ${l.postcode}`, photos);
  locBytes += r.bytes;
  locManifest[l.slug] = {
    src: `/images/featured/locations/${l.slug}.webp`,
    alt: `Nando's ${l.branch} (${l.postcode}) branch guide card with address, opening times and directions, beside ${listNames(photos.map((p) => p.name))}`,
    width: W,
    height: H,
  };
}
fs.writeFileSync(path.join(ROOT, 'src', 'data', 'featured-locations.json'), JSON.stringify(locManifest, null, 2) + '\n');
console.log(`${Object.keys(locManifest).length} branch images → public/images/featured/locations/ (${(locBytes / 1024 / 1024).toFixed(1)} MB), alt text → src/data/featured-locations.json`);
console.log(`${Object.keys(manifest).length} images → public/images/featured/, alt text → src/data/featured.json`);
