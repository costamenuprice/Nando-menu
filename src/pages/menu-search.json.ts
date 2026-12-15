import type { APIRoute } from 'astro';
import { MENU_ITEMS, getCategoryById, getItemRoute } from '../data/menu';
import { BREAKFAST_ITEMS, CALC_EXTRA_MACROS } from '../data/guides';

export const GET: APIRoute = () => {
  const mainEntries = MENU_ITEMS.map((item) => {
    const cat = getCategoryById(item.categoryId);
    const mac = item.macros || CALC_EXTRA_MACROS[item.id];
    return {
      id: item.id,
      n: item.name,
      c: cat ? cat.shortTitle : item.categoryId,
      r: getItemRoute(item),
      p: item.price,
      pn: item.priceNum,
      k: item.caloriesLabel,
      kn: item.calories,
      pr: mac?.protein ?? 0,
      i: item.image,
      d: (item.dietary || []).join(','),
      t: item.top10Rank || 0,
    };
  });

  const breakfastEntries = BREAKFAST_ITEMS.map((b) => ({
    id: b.id,
    n: b.name,
    c: 'Breakfast',
    r: `/breakfast-menu/${b.id}/`,
    p: b.price,
    pn: b.priceNum,
    k: `${b.calories} kcal`,
    kn: b.calories,
    pr: 0,
    i: b.image,
    d: b.dietary || '',
    t: 0,
  }));

  return new Response(JSON.stringify([...mainEntries, ...breakfastEntries]), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
