import { MENU_ITEMS, type MenuItem } from './menu';

/** Value-for-money figures, all calculated from the prices and nutrition listed on this site. */

const round2 = (n: number) => Math.round(n * 100) / 100;
export const formatGbp = (n: number) => `£${n.toFixed(2)}`;

/** The most common price of a regular side (excluding regional duplicates). */
export const REGULAR_SIDE_PRICE: number = (() => {
  const counts = new Map<number, number>();
  for (const s of MENU_ITEMS) {
    if (s.categoryId !== 'sides' || s.regional || s.priceNum <= 0 || s.priceNum >= 5) continue;
    counts.set(s.priceNum, (counts.get(s.priceNum) || 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? 0;
})();

export interface MealSaving {
  label: string;
  sides: number;
  comboPrice: number;
  separatePrice: number;
  saving: number;
}

/**
 * Compares "with N regular sides" options against the same dish on its own
 * plus N regular sides bought separately.
 */
export function getMealSavings(item: MenuItem): MealSaving[] {
  const sizes = item.sizes || [];
  const solo = sizes.find((s) => /on its own/i.test(s.label) && !/^10\b/.test(s.label)) || sizes[0];
  if (!solo || !REGULAR_SIDE_PRICE) return [];
  const out: MealSaving[] = [];
  for (const s of sizes) {
    const m = s.label.match(/(\d)\s+Regular Sides?/i);
    if (!m) continue;
    const n = Number(m[1]);
    const separatePrice = round2(solo.priceNum + n * REGULAR_SIDE_PRICE);
    const saving = round2(separatePrice - s.priceNum);
    if (saving > 0.04) out.push({ label: s.label, sides: n, comboPrice: s.priceNum, separatePrice, saving });
  }
  return out;
}
