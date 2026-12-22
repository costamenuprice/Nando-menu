import sharp from 'sharp';
import { MENU_CATEGORIES, MENU_ITEMS, getTop10Items } from './menu';

// Share the hero selection with the static image endpoint.
const picks = getTop10Items();
export const heroMain = picks[0];
export const heroChips = [picks[1], picks[3], picks[4]].filter(Boolean);
export const orbitCats = MENU_CATEGORIES.map((c) => ({
  c,
  img: MENU_ITEMS.find((i) => i.categoryId === c.id && i.image)?.image,
})).filter((o): o is typeof o & { img: string } => Boolean(o.img));
export const rainImages = [
  ...new Set(
    ['drinks', 'desserts', 'chicken', 'sides', 'burgers', 'drinks', 'desserts', 'starter', 'dips', 'salads']
      .flatMap((cat, n) => MENU_ITEMS.filter((i) => i.categoryId === cat && i.image).slice(n > 5 ? 1 : 0, n > 5 ? 2 : 1))
      .map((i) => i.image)
      .filter((src) => src !== heroMain?.image),
  ),
].slice(0, 10);

const thumbs = new Set([...rainImages, ...heroChips.map(i => i.image), ...orbitCats.map(o => o.img)]);
const cards = new Set(MENU_ITEMS.filter(i => i.homepage !== false).map(i => i.image));
export const variants = new Map<string, { src: string; width: number; square: boolean }>();
export const cardSrcsets = new Map<string, string>();
const thumbnails = new Map<string, string>();
export const thumbnail = (src: string) => thumbnails.get(src) ?? src;

// Keep the public originals for high density displays, modals and dish pages.
for (const src of new Set([...cards, ...thumbs])) {
  const name = src?.match(/^\/images\/menu\/([\w-]+)\.webp$/)?.[1];
  if (!src || !name) continue;
  const { width, height } = await sharp('public' + src).metadata();
  if (thumbs.has(src) && Math.min(width, height) >= 160) {
    const file = name + '-thumb';
    variants.set(file, { src, width: 160, square: true });
    thumbnails.set(src, '/images/home/' + file + '.webp');
  }
  if (cards.has(src) && width > 400) {
    const file = name + '-360';
    variants.set(file, { src, width: 360, square: false });
    cardSrcsets.set(src, `/images/home/${file}.webp 360w, ${src} ${width}w`);
  }
}
