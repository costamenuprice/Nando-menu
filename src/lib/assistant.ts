// Menu Helper answer engine. Pure functions, no network and no AI model: every answer is
// looked up in the site's own data (assistant.json), so it can only repeat facts the site shows.
// Used by components/MenuHelper.astro in the browser and by the test script with tsx.

export interface ADish {
  id: string;
  n: string;
  c: string;
  r: string;
  p: string;
  pn: number;
  k: number;
  pr: number;
  d: string[];
  a: string;
  m: string;
  sz: [string, string, number][];
}
export interface AFaq {
  q: string;
  a: string;
  /** Second paragraph of a guide row: searched, not shown. */
  x?: string;
  u: string;
  t: string;
  /** f = FAQ, r = guide row, t = tip */
  k: 'f' | 'r' | 't';
}
export interface ABranch {
  n: string;
  r: string;
  c: string;
  pc: string;
  h: boolean;
  b: boolean;
}
export interface AssistantData {
  dishes: ADish[];
  faqs: AFaq[];
  branches: ABranch[];
}
export interface ALink {
  label: string;
  href: string;
  meta?: string;
}
export interface Answer {
  text: string;
  list?: ALink[];
  links: ALink[];
  intent: string;
  answered: boolean;
}

const NUMBER_WORDS: Record<string, string> = {
  one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', ten: '10',
};

const STOP = new Set(
  ('a an the is are am be was at in on of for to do does did how much many what whats which who can could i you we ' +
    'get got with and or there it its me my your have has any some this that please tell give show about from by ' +
    'nandos nando uk menu kya hai hain ka ki ke ko mein me se aur bhi kitna kitne kitni price prices cost costs ' +
    'calorie calories kcal cal protein much would like want need eat order buy')
    .split(' ')
);

// Words that describe nearly every dish, so they should not decide which dish was meant.
const SOFT = new Set(['peri', 'grilled', 'flame', 'regular']);

const ALLERGENS: [string, RegExp][] = [
  ['Gluten', /gluten|wheat|coeliac|celiac/],
  ['Milk', /milk|dairy|lactose/],
  ['Eggs', /\beggs?\b/],
  ['Peanuts', /peanut/],
  ['Nuts', /\bnuts?\b|tree nut/],
  ['Sesame', /sesame/],
  ['Soya', /\bsoya?\b/],
  ['Celery', /celery/],
  ['Mustard', /mustard/],
  ['Fish', /\bfish\b/],
  ['Crustaceans', /crustacean|prawn|shrimp/],
  ['Molluscs', /mollusc/],
  ['Lupin', /lupin/],
  ['Sulphites', /sulphite|sulfite/],
];

const CATEGORY_WORDS: [RegExp, RegExp, string][] = [
  [/\bburgers?\b|\bwraps?\b|\bpittas?\b/, /burger/i, 'burgers, pittas and wraps'],
  [/\bsides?\b/, /^sides$/i, 'sides'],
  [/\bdesserts?\b|\bsweet\b/, /dessert/i, 'desserts'],
  [/\bdrinks?\b/, /drink/i, 'drinks'],
  [/\bstarters?\b/, /starter/i, 'starters'],
  [/\bsalads?\b|\bbowls?\b/, /salad/i, 'salads and bowls'],
  [/\bkids?\b|\bchildren\b|nandinos?/, /kids/i, 'the kids menu'],
  [/\bplatters?\b/, /platter/i, 'platters'],
  [/\bsnacks?\b/, /snack/i, 'snacks'],
  [/\bdips?\b|\bsauces?\b/, /dips/i, 'dips and extras'],
  [/\bchicken\b/, /peri chicken/i, 'PERi-PERi chicken'],
];

export function normalize(input: string): string {
  let s = ` ${input.toLowerCase()} `
    .replace(/[‘’`]/g, "'")
    .replace(/nando'?s/g, ' ')
    .replace(/½/g, ' half ')
    .replace(/¼/g, ' quarter ')
    .replace(/\b1\/2\b/g, ' half ')
    .replace(/\b1\/4\b/g, ' quarter ')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9£.\s]/g, ' ')
    .replace(/(\D)\.(\D)/g, '$1 $2');
  s = s.replace(/\b(one|two|three|four|five|six|seven|eight|nine|ten)\b/g, (w) => NUMBER_WORDS[w]);
  return s.replace(/\s+/g, ' ').trim();
}

function stem(t: string): string {
  if (t.length > 5 && t.endsWith('ing')) t = t.slice(0, -3);
  else if (t.length > 4 && t.endsWith('ies')) t = `${t.slice(0, -3)}y`;
  else if (t.length > 3 && t.endsWith('s') && !t.endsWith('ss')) t = t.slice(0, -1);
  if (t.length > 5 && t.endsWith('ery')) t = t.slice(0, -1);
  return t;
}

export function tokens(input: string, keepStop = false): string[] {
  return normalize(input)
    .split(' ')
    .filter((t) => t && (keepStop || !STOP.has(t)))
    .map(stem);
}

function fmtKcal(k: number): string {
  return `${k.toLocaleString('en-GB')} kcal`;
}

function dishLine(d: ADish): string {
  const bits = [d.pn > 0 ? d.p : '', d.k > 0 ? fmtKcal(d.k) : '', d.pr > 0 ? `${d.pr}g protein` : ''].filter(Boolean);
  return bits.join(' · ');
}

// ---------- dish matching ----------

interface DishMatch {
  dish: ADish;
  ratio: number;
  hits: number;
}

function matchDishes(data: AssistantData, q: string[]): DishMatch[] {
  const qs = new Set(q);
  const out: DishMatch[] = [];
  for (const dish of data.dishes) {
    const nt = [...new Set(tokens(dish.n).filter((t) => !SOFT.has(t)))];
    if (!nt.length) continue;
    const hits = nt.filter((t) => qs.has(t)).length;
    if (!hits) continue;
    // A number in the dish name (3, 5, 10 wings) must match the number asked for.
    const nums = nt.filter((t) => /^\d+$/.test(t));
    const qNums = q.filter((t) => /^\d+$/.test(t));
    if (qNums.length && nums.length && !nums.some((n) => qNums.includes(n))) continue;
    out.push({ dish, ratio: hits / nt.length, hits });
  }
  return out.sort((a, b) => b.ratio - a.ratio || b.hits - a.hits || a.dish.n.length - b.dish.n.length);
}

// ---------- FAQ search (BM25 over question + answer) ----------

interface FaqIndex {
  docs: { tf: Map<string, number>; len: number; qt: Set<string>; qa: Set<string> }[];
  df: Map<string, number>;
  avg: number;
}
const faqCache = new WeakMap<AssistantData, FaqIndex>();

function faqIndex(data: AssistantData): FaqIndex {
  const hit = faqCache.get(data);
  if (hit) return hit;
  const df = new Map<string, number>();
  const docs = data.faqs.map((f) => {
    const tf = new Map<string, number>();
    const add = (t: string, w: number) => tf.set(t, (tf.get(t) || 0) + w);
    const qt = new Set(tokens(f.q));
    qt.forEach((t) => add(t, 3));
    tokens(`${f.a} ${f.x || ''}`).forEach((t) => add(t, 1));
    for (const t of tf.keys()) df.set(t, (df.get(t) || 0) + 1);
    const len = [...tf.values()].reduce((s, v) => s + v, 0);
    return { tf, len, qt, qa: new Set(tokens(f.q, true)) };
  });
  const avg = docs.reduce((s, d) => s + d.len, 0) / Math.max(docs.length, 1);
  const idx = { docs, df, avg };
  faqCache.set(data, idx);
  return idx;
}

function searchFaqs(data: AssistantData, q: string[], qAll: string[] = q): { faq: AFaq; score: number; covered: number; qCover: number }[] {
  const idx = faqIndex(data);
  const N = idx.docs.length;
  const uq = [...new Set(q)];
  const ua = new Set(qAll);
  return idx.docs
    .map((doc, i) => {
      let score = 0;
      let covered = 0;
      for (const t of uq) {
        const f = doc.tf.get(t);
        if (!f) continue;
        covered++;
        const n = idx.df.get(t) || 0;
        const idf = Math.log(1 + (N - n + 0.5) / (n + 0.5));
        score += (idf * f * 2.2) / (f + 1.2 * (0.25 + 0.75 * (doc.len / idx.avg)));
      }
      // A question that uses the reader's own words beats a passing mention in a long answer.
      const inQ = uq.filter((t) => doc.qt.has(t)).length;
      score += 5 * (inQ / Math.max(uq.length, 1)) * (inQ / Math.max(doc.qt.size, 1)) + 2 * (inQ / Math.max(uq.length, 1));
      // Same phrasing, stop words included ("does ... do breakfast" vs "how much is breakfast").
      const shared = [...ua].filter((t) => doc.qa.has(t)).length;
      score += 4 * (shared / (ua.size + doc.qa.size - shared || 1));
      if (data.faqs[i].k === 'f') score *= 1.1;
      // For a short question, the matched heading must be mostly about the same words.
      const focused = uq.length > 2 || inQ / Math.max(doc.qt.size, 1) >= 0.33;
      return { faq: data.faqs[i], score: focused ? score : 0, covered, qCover: inQ / Math.max(uq.length, 1) };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);
}

// ---------- branches ----------

function findBranches(data: AssistantData, norm: string): { label: string; list: ABranch[] } | null {
  const pc = norm.match(/\b([a-z]{1,2}\d[a-z\d]?)\b/);
  if (pc) {
    const out = pc[1].toUpperCase();
    const list = data.branches.filter((b) => b.pc.toUpperCase().split(' ')[0] === out);
    if (list.length) return { label: out, list };
  }
  let best: { label: string; list: ABranch[] } | null = null;
  const cities = new Map<string, ABranch[]>();
  for (const b of data.branches) {
    const key = normalize(b.c);
    if (key.length < 3) continue;
    if (!cities.has(key)) cities.set(key, []);
    cities.get(key)!.push(b);
  }
  for (const [city, list] of cities) {
    if (new RegExp(`\\b${city}\\b`).test(norm) && (!best || city.length > best.label.length)) best = { label: city, list };
  }
  if (best) return { label: data.branches.find((b) => normalize(b.c) === best!.label)!.c, list: best.list };
  for (const b of data.branches) {
    const key = normalize(b.n);
    if (key.length > 4 && norm.includes(key)) return { label: b.n, list: [b] };
  }
  return null;
}

// ---------- main ----------

const ALLERGY_NOTE = 'Recipes change, so always tell the team about an allergy before you order.';

// Words that only ask "where/when", so a question made of them is a branch question.
const BRANCH_ONLY = new Set(
  'branch restaurant location near nearest closest open opening close closing hour time timing timings today tonight sunday saturday address postcode find me where kab khulta khulti band'
    .split(' ')
    .map(stem)
);
// Words that describe what is wanted rather than which dish.
const INTENT_WORDS = new Set(
  'spicy hot healthy healthiest cheap cheapest vegan vegetarian veggie gluten free allergen allergy option dish meal food best good list all'
    .split(' ')
    .map(stem)
);

function dishText(d: ADish, wantPrice: boolean, wantKcal: boolean, wantProtein: boolean): string {
  const any = wantPrice || wantKcal || wantProtein;
  const parts: string[] = [];
  if ((!any || wantPrice) && d.pn > 0) parts.push(d.p);
  if ((!any || wantKcal) && d.k > 0) parts.push(fmtKcal(d.k));
  if ((!any || wantProtein) && d.pr > 0) parts.push(`${d.pr}g protein`);
  let text = parts.length ? `${d.n}: ${parts.join(', ')}.` : `${d.n} is on the ${d.c} menu.`;
  if (wantProtein && d.pr === 0) text += ' We do not hold a protein figure for it.';
  if (/gatwick/i.test(d.c)) text += ' Served at Gatwick South Terminal only, at airport prices.';
  else if (d.pn > 0 && (!any || wantPrice)) text += ' Price for the dish on its own at a standard branch outside London.';
  return text;
}

function allergenText(d: ADish, allergens: string[], wantGf: boolean): string {
  if (!d.a && !d.m) return `We do not hold allergen details for ${d.n}.`;
  const contains = d.a && d.a !== 'None' ? d.a : 'none of the 14 main allergens';
  const may = d.m ? ` It may contain: ${d.m}.` : '';
  if (allergens.length === 1 || wantGf) {
    const name = wantGf ? 'Gluten' : allergens[0];
    const re = ALLERGENS.find(([n]) => n === name)![1];
    if (re.test(d.a.toLowerCase())) return `${d.n} contains ${name.toLowerCase()}. Its allergens: ${d.a}.`;
    if (re.test(d.m.toLowerCase()))
      return `${d.n} does not list ${name.toLowerCase()} as an ingredient, but it may contain traces (${d.m}).`;
    return `${d.n} does not list ${name.toLowerCase()} in its allergens.${may}`;
  }
  return `${d.n} contains ${contains}.${may}`;
}

export function answer(data: AssistantData, raw: string): Answer {
  const input = raw.trim().slice(0, 200);
  const norm = normalize(input);
  const q = tokens(input);
  const all = tokens(input, true);
  const has = (re: RegExp) => re.test(norm);

  if (!norm) {
    return { text: 'Ask about any dish, price, calories, allergens or a branch.', links: [], intent: 'empty', answered: false };
  }

  // Greetings and "help" on their own: say what Menu Buddy can do.
  if (/^(hi+|hello|hey|hiya|salam|assalam ?o? ?alaikum|aoa|hlo|help|start|yo)( there| buddy| menu buddy)?$/.test(norm)) {
    return {
      text: 'Hi! Ask me about any Nando\'s dish, its price, calories or allergens, halal branches, or a branch in your town. For example: "1/2 chicken price", "vegan options" or "Nando\'s in Leeds".',
      links: [
        { label: 'Menu with prices', href: '/' },
        { label: 'Branch finder', href: '/locations/' },
      ],
      intent: 'greeting',
      answered: true,
    };
  }

  const wantPrice = has(/\b(price|prices|cost|costs|how much|£|kitna|kitne|kitni)\b/);
  const wantKcal = has(/calorie|kcal|\bcals?\b/);
  const wantProtein = has(/protein/);
  const allergens = ALLERGENS.filter(([, re]) => re.test(norm)).map(([n]) => n);
  const wantGf = has(/gluten free|\bgf\b|coeliac|celiac/);
  const wantAllergen = allergens.length > 0 || has(/allerg/);
  const wantHalal = has(/halal/);
  const wantVegan = has(/\bvegan\b|plant based/);
  const wantVeg = !wantVegan && has(/vegetarian|\bveggie\b/);
  const wantBranch = has(/\b(near|nearest|closest|branch|branches|restaurant|restaurants|location|locations|open|opening|hours|closing|close|closes|timing|timings|time|times|postcode|address|khulta|khulti)\b/);
  const breakfastAsked = has(/breakfast/);

  // 1) Branch and city questions
  const place = findBranches(data, norm);
  const placeWords = place ? normalize(place.label).split(' ').map(stem) : [];
  const placeOnly = place && q.every((t) => placeWords.includes(t) || BRANCH_ONLY.has(t) || t === 'halal');
  if (place && (wantBranch || wantHalal || placeOnly)) {
    let list = place.list;
    if (wantHalal) {
      const halal = list.filter((b) => b.h);
      if (!halal.length) {
        return {
          text: `We do not list a halal branch in ${place.label}. Our list covers only some halal branches, and Nando's official list has more than 100. Check nandos.co.uk/halal before you go.`,
          list: list.slice(0, 8).map((b) => ({ label: b.n, href: b.r, meta: b.pc })),
          links: [{ label: 'Halal guide', href: '/is-nandos-halal/' }],
          intent: 'branch-halal',
          answered: true,
        };
      }
      list = halal;
    }
    return {
      text: `${list.length} ${wantHalal ? 'halal ' : ''}Nando's branch${list.length === 1 ? '' : 'es'} in ${place.label} on our list. Open one for its address, phone and opening hours.`,
      list: list.slice(0, 10).map((b) => ({ label: b.n, href: b.r, meta: [b.pc, b.h ? 'halal' : ''].filter(Boolean).join(' · ') })),
      links: [{ label: 'Branch finder', href: '/locations/' }],
      intent: wantHalal ? 'branch-halal' : 'branch',
      answered: true,
    };
  }
  if (q.length && q.every((t) => BRANCH_ONLY.has(t))) {
    return {
      text: 'Opening hours and addresses differ for each branch. Type your town, city or postcode area (for example "Leeds" or "M1") and I will list the branches.',
      links: [{ label: 'Branch finder', href: '/locations/' }],
      intent: 'branch-generic',
      answered: true,
    };
  }

  // 2) One clearly named dish. Allergen words ("nut allergy") name an allergen, not a dish.
  const allergenWords = new Set(['nut', 'peanut', 'egg', 'milk', 'dairy', 'gluten', 'wheat', 'sesame', 'soya', 'soy', 'mustard', 'celery', 'fish', 'allergy', 'allergen', 'free']);
  const dishQ = q.filter((t) => !allergenWords.has(t));
  const allergenOnly = wantAllergen && !dishQ.some((t) => !INTENT_WORDS.has(t) && !SOFT.has(t));
  let matches = (allergenOnly ? [] : matchDishes(data, dishQ.length ? dishQ : q)).filter(
    (m) => breakfastAsked || !/gatwick/i.test(m.dish.c) || m.ratio === 1
  );
  // Prefer the high street dish over the Gatwick breakfast one unless breakfast was asked for.
  if (!breakfastAsked && matches.some((m) => !/gatwick/i.test(m.dish.c) && m.ratio >= 0.5)) {
    matches = matches.filter((m) => !/gatwick/i.test(m.dish.c));
  }
  const top = matches[0];
  const tied = top ? matches.filter((m) => m.ratio === top.ratio && m.hits === top.hits) : [];
  const confident = top && tied.length === 1 && (top.ratio === 1 || (top.ratio >= 0.5 && top.hits >= 2));

  if (confident) {
    const d = top.dish;
    const link = { label: `${d.n} page`, href: d.r };
    if (wantAllergen || wantGf) {
      return {
        text: `${allergenText(d, allergens, wantGf)} ${ALLERGY_NOTE}`,
        links: [link, { label: 'Allergen menu', href: '/allergen-menu/' }],
        intent: 'dish-allergen',
        answered: true,
      };
    }
    if (wantVegan || wantVeg) {
      const yes = wantVegan ? d.d.includes('vegan') : d.d.includes('veg') || d.d.includes('vegan');
      return {
        text: `${d.n} is ${yes ? '' : 'not '}marked ${wantVegan ? 'vegan' : 'vegetarian'} in our menu data.`,
        links: [link, { label: 'Veggie and vegan menu', href: '/vegan-menu/' }],
        intent: 'dish-diet',
        answered: true,
      };
    }
    if (wantHalal) {
      return {
        text: `Nando's chicken is halal only at branches on its official halal list, so ${d.n} is halal only there. Check nandos.co.uk/halal for your branch.`,
        links: [link, { label: 'Halal guide', href: '/is-nandos-halal/' }],
        intent: 'dish-halal',
        answered: true,
      };
    }
    const list =
      d.sz.length > 1 && (wantPrice || wantKcal || !wantProtein)
        ? d.sz.map(([label, price, kcal]) => ({ label, href: d.r, meta: `${price} · ${fmtKcal(kcal)}` }))
        : undefined;
    return { text: dishText(d, wantPrice, wantKcal, wantProtein), list, links: [link], intent: 'dish', answered: true };
  }

  // 2b) An allergen on its own: which dishes contain it
  if (allergenOnly && allergens.length && !wantGf) {
    const res = allergens.map((n) => ALLERGENS.find(([a]) => a === n)![1]);
    const named = allergens.join(' or ').toLowerCase();
    const contains = (d: ADish) => res.some((re) => re.test(d.a.toLowerCase()));
    if (has(/\bfree\b|without|\bno\b/)) {
      // "dairy free": dishes whose listed allergens leave it out, main meals first.
      const list = data.dishes
        .filter((d) => d.a && !contains(d) && !/drink|dips|gatwick/i.test(d.c) && d.pn > 0)
        .sort((a, b) => b.pr - a.pr);
      return {
        text: `${list.length} dishes on our list do not contain ${named}. Some may still carry traces from a shared kitchen. ${ALLERGY_NOTE}`,
        list: list.slice(0, 12).map((d) => ({ label: d.n, href: d.r, meta: d.m ? `May contain: ${d.m}` : dishLine(d) })),
        links: [{ label: 'Full allergen menu', href: '/allergen-menu/' }],
        intent: 'allergen-free',
        answered: true,
      };
    }
    const list = data.dishes.filter((d) => d.a && contains(d));
    return {
      text: `${list.length} dish${list.length === 1 ? '' : 'es'} on our list contain${list.length === 1 ? 's' : ''} ${named}. Others may carry traces from shared kitchens. ${ALLERGY_NOTE}`,
      list: list.slice(0, 12).map((d) => ({ label: d.n, href: d.r, meta: `Contains: ${d.a}` })),
      links: [{ label: 'Full allergen menu', href: '/allergen-menu/' }],
      intent: 'allergen-list',
      answered: true,
    };
  }

  // 3) Filters: cheapest, under a figure, most protein, lightest, diet
  const nouns = q.filter((t) => !INTENT_WORDS.has(t) && !SOFT.has(t) && !allergenWords.has(t) && t !== 'halal');
  const under = norm.match(/\b(?:under|below|less than|max|upto|up to)\s*£?\s*(\d+(?:\.\d+)?)\s*(kcal|calories|calorie|cals?)?/);
  const wantCheap = has(/cheapest|\bcheap\b|lowest price|budget/);
  const wantMostProtein = has(/(high|most|highest|best|max)\s+protein|protein rich/);
  const wantLight = has(/lowest calorie|least calorie|lightest|low cal|low calorie|healthiest|healthy|weight loss|lose weight|diet/);
  if (under || wantCheap || wantMostProtein || wantLight || wantVegan || wantVeg || wantGf) {
    let pool = data.dishes.filter((d) => breakfastAsked === /gatwick/i.test(d.c));
    const cat = CATEGORY_WORDS.find(([re]) => re.test(norm));
    if (cat) pool = pool.filter((d) => cat[1].test(d.c));
    if (wantVegan) pool = pool.filter((d) => d.d.includes('vegan'));
    if (wantVeg) pool = pool.filter((d) => d.d.includes('veg') || d.d.includes('vegan'));
    if (wantGf) pool = pool.filter((d) => d.d.includes('gf'));
    // "is halloumi vegetarian": keep only dishes named with those words, when there are any.
    const named = nouns.length ? pool.filter((d) => nouns.every((t) => tokens(d.n).includes(t))) : [];
    if (named.length) pool = named;
    // Dips and extras are add-ons, so leave them out unless asked for.
    if (!cat) pool = pool.filter((d) => !/dips|extra/i.test(d.c));
    let label = 'Dishes to try';
    if (under) {
      const n = parseFloat(under[1]);
      const isKcal = Boolean(under[2]) || n >= 100;
      pool = pool.filter((d) => (isKcal ? d.k > 0 && d.k <= n : d.pn > 0 && d.pn <= n));
      pool.sort((a, b) => (wantMostProtein ? b.pr - a.pr : isKcal ? b.k - a.k : b.pn - a.pn));
      label = isKcal ? `Dishes up to ${n} kcal` : `Dishes up to £${n.toFixed(2)}`;
    } else if (wantMostProtein) {
      pool = pool.filter((d) => d.pr > 0).sort((a, b) => b.pr - a.pr);
      label = 'Highest protein dishes';
    } else if (wantLight) {
      pool = pool.filter((d) => d.k > 0 && !/drink|dessert/i.test(d.c)).sort((a, b) => a.k - b.k);
      label = 'Lowest calorie dishes';
    } else if (wantCheap) {
      pool = pool.filter((d) => d.pn > 0).sort((a, b) => a.pn - b.pn);
      label = 'Cheapest dishes';
    } else {
      pool = pool.filter((d) => !/drink/i.test(d.c)).sort((a, b) => b.pr - a.pr);
    }
    if (pool.length) {
      const diet = [wantVegan && 'vegan', wantVeg && 'vegetarian', wantGf && 'gluten free'].filter(Boolean).join(', ');
      return {
        text: `${label}${diet ? ` (${diet})` : ''}${cat ? ` in ${cat[2]}` : ''}:`,
        list: pool.slice(0, 8).map((d) => ({ label: d.n, href: d.r, meta: dishLine(d) })),
        links: wantGf
          ? [{ label: 'Gluten free guide', href: '/nandos-gluten-free-menu/' }]
          : wantVegan || wantVeg
            ? [{ label: 'Veggie and vegan menu', href: '/vegan-menu/' }]
            : [{ label: 'Nutrition calculator', href: '/nutrition-calculator/' }],
        intent: 'filter',
        answered: true,
      };
    }
  }

  // A written answer whose question uses every word asked beats a list of dishes.
  const hits = searchFaqs(data, q.length ? q : all, all);
  const best = hits[0];
  const faqAnswer = (): Answer => ({
    text: best.faq.a,
    links: [{ label: `More on our ${best.faq.t} page`, href: best.faq.u }],
    list: hits
      .slice(1, 4)
      .filter((h) => h.faq.k === 'f' && h.score >= best.score * 0.75 && h.faq.q !== best.faq.q)
      .slice(0, 2)
      .map((h) => ({ label: h.faq.q, href: h.faq.u })),
    intent: 'faq',
    answered: true,
  });
  const vague = q.every((t) => SOFT.has(t));
  if (best && !vague && best.qCover === 1 && best.score >= 8 && !wantPrice && !wantKcal) return faqAnswer();

  // 4) Several dishes fit the words: list them all
  let group = tied.length > 1 && top.ratio >= 0.5 ? tied.map((m) => m.dish) : [];
  if (!group.length && nouns.length) {
    group = data.dishes.filter((d) => {
      const nt = new Set(tokens(d.n));
      return nouns.every((t) => nt.has(t)) && (breakfastAsked || !/gatwick/i.test(d.c));
    });
  }
  if (group.length > 0 && group.length <= 12) {
    const meta = (d: ADish) => (wantAllergen || wantGf ? `Contains: ${d.a || 'not held'}` : dishLine(d));
    return {
      text:
        group.length === 1
          ? dishText(group[0], wantPrice, wantKcal, wantProtein)
          : `${group.length} dishes match. Here they are with ${wantAllergen || wantGf ? 'allergens' : 'prices and calories'}:`,
      list: group.length === 1 ? undefined : group.slice(0, 12).map((d) => ({ label: d.n, href: d.r, meta: meta(d) })),
      links: group.length === 1 ? [{ label: `${group[0].n} page`, href: group[0].r }] : wantAllergen ? [{ label: 'Allergen menu', href: '/allergen-menu/' }] : [],
      intent: 'dish-list',
      answered: true,
    };
  }

  // 5) Search every FAQ, guide section and tip on the site
  // A question made only of brand words ("what is peri peri") is too vague to match safely.
  const minCover = Math.min(2, new Set(q).size);
  if (best && !vague && best.covered >= minCover && best.score >= 5) return faqAnswer();

  // 6) Common topics that are not a dish, branch or FAQ match.
  const topic = (text: string, links: ALink[], intent: string, list?: Answer['list']): Answer => ({ text, links, list, intent, answered: true });
  if (has(/\b(cheapest|cheap|sasta|sasti|budget|lowest price)\b/)) {
    const cheap = data.dishes.filter((d) => d.pn > 0 && !/drink|dip|extra|kid|gatwick/i.test(d.c)).sort((a, b) => a.pn - b.pn).slice(0, 6);
    return topic('These are the lowest priced dishes on our list, at a standard branch outside London:', [{ label: 'Full menu with prices', href: '/' }], 'cheapest', cheap.map((d) => ({ label: d.n, href: d.r, meta: dishLine(d) })));
  }
  if (has(/\b(best|recommend|suggest|should i (order|get|eat)|what to (order|eat)|kya (khaun|order))\b/)) {
    return topic('We do not rank dishes by popularity. Pick by what matters to you: price, calories, protein or spice. Try "highest protein dish", "under 500 calories" or "cheapest burger".', [{ label: 'Nutrition and meal finder', href: '/nandos-nutrition/' }, { label: 'Spice levels', href: '/nandos-spice-levels/' }], 'recommend');
  }
  if (has(/\b(deliver|delivery|deliveroo|uber eats|ubereats|just eat|takeaway|collection|collect)\b/)) {
    return topic('Our takeaway guide covers collection and delivery at Nando\'s. Prices and fees on delivery apps can differ from the restaurant, so check the app before you order.', [{ label: 'Takeaway guide', href: '/nandos-takeaway-menu/' }], 'delivery');
  }
  if (has(/\b(open now|open today|open late|closing time|kab khulta|kab band)\b/)) {
    return topic('Opening hours differ for each branch. Type your town or postcode area, for example "Leeds" or "M1", and I will list the branches with links to their hours.', [{ label: 'Branch finder', href: '/locations/' }], 'hours');
  }
  if (has(/\b(card|loyalty|reward|rewards|chillies|points|app)\b/)) {
    return topic('This site does not cover Nando\'s rewards, cards or the app. Check the official Nando\'s website or app for current offers and terms.', [{ label: 'Takeaway guide', href: '/nandos-takeaway-menu/' }], 'rewards');
  }
  if (has(/\b(refund|complaint|complain|feedback|lost|wrong order)\b/)) {
    return topic('We are an unofficial guide, so we cannot handle orders or refunds. Contact the branch you ordered from, or Nando\'s customer care through the official website.', [{ label: 'Branch finder', href: '/locations/' }, { label: 'Contact this site', href: '/contact-us/' }], 'refund');
  }
  if (has(/\b(contact|phone|number|call|email)\b/)) {
    return topic('Each branch page lists that restaurant\'s phone number. To reach this site, use our contact page. We are not part of Nando\'s.', [{ label: 'Branch finder', href: '/locations/' }, { label: 'Contact us', href: '/contact-us/' }], 'contact');
  }
  if (has(/\b(menu|price list|prices|full menu|rate list)\b/)) {
    return topic('The full menu with prices and calories is on our home page, grouped by category. Ask me about any single dish for its price, calories and allergens.', [{ label: 'Menu with prices', href: '/' }, { label: 'Nutrition table', href: '/nandos-nutrition/' }, { label: 'Allergen menu', href: '/allergen-menu/' }], 'menu');
  }

  // 7) Nothing reliable: say so rather than guess
  return {
    text: 'Sorry, I could not find that on this site yet. Try a dish name, a town, or words like price, calories, allergens or halal.',
    links: [
      { label: 'Menu with prices', href: '/' },
      { label: 'Allergen menu', href: '/allergen-menu/' },
      { label: 'Branch finder', href: '/locations/' },
    ],
    intent: 'none',
    answered: false,
  };
}
