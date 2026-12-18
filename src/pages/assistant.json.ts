import type { APIRoute } from 'astro';
import { MENU_ITEMS, getCategoryById, getItemRoute } from '../data/menu';
import { BREAKFAST_ITEMS, CALC_EXTRA_MACROS, getItemAllergenEntry } from '../data/guides';
import { UK_LOCATIONS } from '../data/locations';
import { CATEGORY_COPY, type CategoryCopy } from '../data/category-copy';
import { CALCULATOR_COPY } from '../data/calculatorCopy';
import { HOME_FAQS } from '../data/homeContent';
import { GLUTEN_FREE_COPY } from '../data/guide-copy/glutenFree';
import { TAKEAWAY_COPY } from '../data/guide-copy/takeaway';
import { SECRET_MENU_COPY } from '../data/guide-copy/secretMenu';
import { ALLERGEN_COPY } from '../data/guide-copy/allergen';
import { HALAL_COPY } from '../data/guide-copy/halal';
import { SPICE_COPY } from '../data/guide-copy/spice';
import { BREAKFAST_COPY } from '../data/guide-copy/breakfast';
import { FESTIVE_COPY } from '../data/guide-copy/festive';
import { OPENING_HOURS_COPY } from '../data/guide-copy/openingHours';
import type { AssistantData } from '../lib/assistant';

// Knowledge file for the on-site Menu Helper. Every answer it gives comes from this data,
// which is built from the same sources as the pages, so it can never state a price or dish
// that the site itself does not show.

const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

const GUIDE_PAGES: [CategoryCopy, string, string][] = [
  [GLUTEN_FREE_COPY, '/nandos-gluten-free-menu/', 'Gluten free guide'],
  [TAKEAWAY_COPY, '/nandos-takeaway-menu/', 'Takeaway guide'],
  [SECRET_MENU_COPY, '/nandos-secret-menu/', 'Secret menu'],
  [ALLERGEN_COPY, '/allergen-menu/', 'Allergen menu'],
  [HALAL_COPY, '/is-nandos-halal/', 'Halal guide'],
  [SPICE_COPY, '/nandos-spice-levels/', 'Spice levels'],
  [BREAKFAST_COPY, '/breakfast-menu/', 'Breakfast menu'],
  [FESTIVE_COPY, '/christmas-festive-menu/', 'Christmas menu'],
  [OPENING_HOURS_COPY, '/nandos-opening-hours/', 'Opening hours'],
  [CALCULATOR_COPY, '/nutrition-calculator/', 'Nutrition calculator'],
];

export const GET: APIRoute = () => {
  const dishes = [
    ...MENU_ITEMS.map((item) => {
      const cat = getCategoryById(item.categoryId);
      const mac = item.macros || CALC_EXTRA_MACROS[item.id];
      const al = getItemAllergenEntry(item.id, item.allergens);
      return {
        id: item.id,
        n: item.name,
        c: cat ? cat.shortTitle : item.categoryId,
        r: getItemRoute(item),
        p: item.price,
        pn: item.priceNum,
        k: item.calories,
        pr: mac?.protein ?? 0,
        d: item.dietary || [],
        a: al.contains,
        m: al.mayContain,
        sz: (item.sizes || []).map((s) => [s.label, s.price, s.calories] as [string, string, number]),
      };
    }),
    ...BREAKFAST_ITEMS.map((b) => ({
      id: b.id,
      n: b.name,
      c: 'Breakfast (Gatwick only)',
      r: `/breakfast-menu/${b.id}/`,
      p: b.price,
      pn: b.priceNum,
      k: b.calories,
      pr: 0,
      d: b.dietary ? [b.dietary] : [],
      a: '',
      m: '',
      sz: [],
    })),
  ];

  // FAQs (kind f), guide rows (r) and tips (t) from every page that has written copy.
  const fromCopy = (copy: CategoryCopy, u: string, t: string) => [
    ...copy.faqs.map((f) => ({ q: f.question, a: plain(f.answer), u, t, k: 'f' as const })),
    ...copy.rows.map((r) => ({ q: r.h, a: plain(r.p[0]), x: r.p[1] ? plain(r.p[1]) : undefined, u, t, k: 'r' as const })),
    ...copy.tips.map((tip) => ({ q: tip.h, a: plain(tip.p), u, t, k: 't' as const })),
  ];
  const faqs = [
    ...HOME_FAQS.map((f) => ({ q: f.question, a: plain(f.answer), u: '/', t: 'Menu with prices', k: 'f' as const })),
    ...Object.entries(CATEGORY_COPY).flatMap(([id, copy]) => {
      const cat = getCategoryById(id);
      return cat ? fromCopy(copy, cat.route, cat.title) : [];
    }),
    ...GUIDE_PAGES.flatMap(([copy, u, t]) => fromCopy(copy, u, t)),
  ];

  const branches = UK_LOCATIONS.map((l) => ({
    n: l.name,
    r: `/locations/${l.slug}/`,
    c: l.city.split(',')[0].trim(),
    pc: l.postcode,
    h: l.isVerifiedHalal,
    b: l.isBreakfastBranch,
  }));

  const data: AssistantData = { dishes, faqs, branches };
  return new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
