import { getItemsByCategory, type MenuCategory, type MenuItem } from './menu';
import { CALC_EXTRA_MACROS, getItemAllergenEntry } from './guides';

export interface AllergenFilterOption {
  key: string;
  label: string;
  rx: RegExp;
}

export interface ItemAllergenMeta {
  contains: string;
  mayContain: string;
  isNone: boolean;
  isUnknown: boolean;
  keys: string[];
}

export const ALLERGEN_CATALOG: AllergenFilterOption[] = [
  { key: 'gluten', label: 'No Gluten', rx: /\bgluten\b|\bwheat\b|\bbarley\b|\bspelt\b/i },
  { key: 'milk', label: 'No Milk / Dairy', rx: /\bmilk\b|\bcheese\b|\bbutter\b/i },
  { key: 'eggs', label: 'No Eggs', rx: /\beggs?\b/i },
  { key: 'soya', label: 'No Soya', rx: /\bsoya\b/i },
  { key: 'mustard', label: 'No Mustard', rx: /\bmustard\b/i },
  { key: 'sesame', label: 'No Sesame', rx: /\bsesame\b/i },
  { key: 'nuts', label: 'No Nuts', rx: /\bnuts?\b|\bpeanuts?\b|\balmonds?\b|\bcashews?\b/i },
  { key: 'sulphites', label: 'No Sulphites', rx: /\bsulphites?\b/i },
  { key: 'celery', label: 'No Celery', rx: /\bcelery\b/i },
];

/** Return merged macro data for an item using item.macros or CALC_EXTRA_MACROS. */
export function getItemMacros(item: MenuItem) {
  return item.macros ?? CALC_EXTRA_MACROS[item.id] ?? null;
}

/** Return protein grams for an item (0 when unlisted). */
export function getItemProtein(item: MenuItem): number {
  return getItemMacros(item)?.protein ?? 0;
}

/** Return grams of protein per GBP 1 for an item. */
export function getProteinPerPound(item: MenuItem): number {
  const prot = getItemProtein(item);
  return prot > 0 && item.priceNum > 0 ? Number((prot / item.priceNum).toFixed(2)) : 0;
}

/** Extract normalized allergen flags and raw ingredient warnings for an item. */
export function extractItemAllergenMeta(item: MenuItem): ItemAllergenMeta {
  const alg = getItemAllergenEntry(item.id, item.allergens);
  const raw = alg.contains || '';
  const lower = raw.toLowerCase();
  const isNone = lower === 'none' || lower.startsWith('none ');
  const isUnknown = lower.includes('vary') || lower.includes('varies') || lower.includes('check');
  const keys = isNone ? [] : ALLERGEN_CATALOG.filter((a) => a.rx.test(raw)).map((a) => a.key);
  return { contains: raw, mayContain: alg.mayContain, isNone, isUnknown, keys };
}

/** Format a category-appropriate value metric (per-person cost, protein/£1, or size range). */
export function formatItemValueMetric(categoryId: string, item: MenuItem): string {
  if (categoryId === 'platters' && item.serves && item.priceNum > 0) {
    if (item.serves.includes('4 to 6')) {
      return `£${(item.priceNum / 6).toFixed(2)} to £${(item.priceNum / 4).toFixed(2)} / person`;
    }
    if (item.serves.includes('2 to 3')) {
      return `£${(item.priceNum / 3).toFixed(2)} to £${(item.priceNum / 2).toFixed(2)} / person`;
    }
    if (item.serves.includes('2')) {
      return `£${(item.priceNum / 2).toFixed(2)} / person`;
    }
  }
  const prot = getItemProtein(item);
  if (prot > 0 && item.priceNum > 0) {
    return `${(prot / item.priceNum).toFixed(1)}g prot / £1`;
  }
  if (item.sizes && item.sizes.length > 1) {
    const first = item.sizes[0];
    const last = item.sizes[item.sizes.length - 1];
    return `${item.sizes.length} sizes (${first.price} to ${last.price})`;
  }
  return '—';
}

/** Build category price range, highlight picks, filters and allergen data. */
export function buildCategoryAnalytics(category: MenuCategory) {
  const items = getItemsByCategory(category.id);
  const priced = items.filter((i) => i.priceNum > 0);
  const minPrice = priced.length ? Math.min(...priced.map((i) => i.priceNum)) : 0;
  const maxPrice = priced.length ? Math.max(...priced.map((i) => i.priceNum)) : 0;
  const priceRange =
    priced.length === 0
      ? 'Varies'
      : minPrice === maxPrice
        ? `£${minPrice.toFixed(2)}`
        : `£${minPrice.toFixed(2)} to £${maxPrice.toFixed(2)}`;

  const cals = items.map((i) => i.calories);
  const minCal = cals.length ? Math.min(...cals) : 0;
  const maxCal = cals.length ? Math.max(...cals) : 0;

  const cheapestItem = priced.length ? [...priced].sort((a, b) => a.priceNum - b.priceNum)[0] : items[0];
  const nonZeroCalItems = items.filter((i) => i.calories > 0);
  const lightestItem = (nonZeroCalItems.length ? nonZeroCalItems : items).reduce(
    (best, cur) => (cur.calories < best.calories ? cur : best),
    (nonZeroCalItems.length ? nonZeroCalItems : items)[0]
  );

  const useAltSecondHighlight = lightestItem.id === cheapestItem.id && items.length > 1;
  const secondHighlight = useAltSecondHighlight
    ? (() => {
        const heartiest = [...items].filter((i) => i.id !== cheapestItem.id).sort((a, b) => b.calories - a.calories)[0] || items[0];
        return { label: 'Heartiest Plate', item: heartiest, meta: `${heartiest.caloriesLabel} · ${heartiest.price}` };
      })()
    : { label: 'Lightest Calorie Pick', item: lightestItem, meta: `${lightestItem.caloriesLabel} · ${lightestItem.price}` };

  const topProteinItem = [...items].sort((a, b) => getItemProtein(b) - getItemProtein(a))[0];
  const showProteinPick = Boolean(topProteinItem && getItemProtein(topProteinItem) > 0);

  const topProteinValueItem = [...items].sort((a, b) => getProteinPerPound(b) - getProteinPerPound(a))[0];
  // Protein-per-£ only means something for savoury mains/starters, not desserts, drinks or dips
  const proteinRelevant = !['desserts', 'drinks', 'dips'].includes(category.id);
  const showProteinValuePick =
    proteinRelevant &&
    (Boolean(topProteinValueItem && getProteinPerPound(topProteinValueItem) >= 1 && topProteinValueItem.id !== topProteinItem?.id) ||
      Boolean(topProteinValueItem && getProteinPerPound(topProteinValueItem) >= 2));

  const hasUnder7Mix = items.some((i) => i.priceNum > 0 && i.priceNum <= 7) && items.some((i) => i.priceNum > 7);
  const filterDefs = [
    { key: 'vegan', label: 'Vegan', match: (i: MenuItem) => i.dietary?.includes('vegan') },
    { key: 'veg', label: 'Vegetarian', match: (i: MenuItem) => i.dietary?.includes('veg') || i.dietary?.includes('vegan') },
    { key: 'gf', label: 'Gluten-Free*', match: (i: MenuItem) => i.dietary?.includes('gf') },
    { key: 'protein', label: 'High Protein', match: (i: MenuItem) => i.dietary?.includes('protein') },
    { key: 'under450', label: 'Under 450 kcal', match: (i: MenuItem) => i.calories > 0 && i.calories <= 450 },
    ...(hasUnder7Mix ? [{ key: 'under7', label: 'Under £7', match: (i: MenuItem) => i.priceNum > 0 && i.priceNum <= 7 }] : []),
  ].filter((f) => items.some(f.match));

  const allergenMetaById = Object.fromEntries(items.map((item) => [item.id, extractItemAllergenMeta(item)]));
  const presentAllergenKeys = new Set(items.flatMap((i) => allergenMetaById[i.id].keys));
  const allergenFilterDefs = ALLERGEN_CATALOG.filter((a) => presentAllergenKeys.has(a.key)).map(({ key, label }) => ({ key, label }));

  return {
    items,
    priceRange,
    minCal,
    maxCal,
    cheapestItem,
    secondHighlight,
    topProteinItem,
    showProteinPick,
    topProteinValueItem,
    showProteinValuePick,
    filterDefs,
    allergenMetaById,
    allergenFilterDefs,
    valueMetricMap: Object.fromEntries(items.map((item) => [item.id, formatItemValueMetric(category.id, item)])),
  };
}
