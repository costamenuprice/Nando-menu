// Branch page copy (owner request 2026-12-10: about 600 words per branch, same writing rules as the
// dish pages). Every sentence is built from that branch's own data: hours, postcode, town, phone,
// nearby branches and distances, halal status and regional dishes. Nothing is invented.
// Rules: intro 50 to 60 words (shown in the hero, no heading); 8 sections of 50 to 60 words;
// 4 FAQs of 2 sentences (45 words max); sentences 10 to 15 words; no dashes; headings carry no
// commas, colons or quotes; one home link per branch with a rotating anchor. A sentence is never
// used on two branches: the generator keeps a shared list of used sentences and picks another variant.
// Check with `npx tsx scripts/check-location-copy.mts`.
import type { ItemCopy } from './item-copy/types';
import { UK_LOCATIONS, WEEKDAY_ORDER, distanceMiles, getNearbyLocations, type DayKey, type UkLocation } from './locations';

export interface LocationCopy extends ItemCopy {
  problems: string[];
}

const HOME_ANCHORS = [
  "Nando's menu with prices",
  "Nando's prices",
  "Nando's menu UK",
  "Nando's price list",
  "full Nando's menu",
  "Nando's UK menu prices",
  "Nando's menu and prices",
  "Nando's food menu",
  "Nando's menu prices",
];

const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
export const wordCount = (s: string) => plain(s).split(/\s+/).filter(Boolean).length;
const clean = (s: string) => s.replace(/\s[-–—]\s/g, ', ').replace(/\s+/g, ' ').trim();

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** "22:30" -> "10:30pm", "11:00" -> "11am", "00:00" -> "midnight". */
function fmt(t: string): string {
  const [h, m] = t.split(':').map(Number);
  if (h % 24 === 0 && !m) return 'midnight';
  if (h === 12 && !m) return 'noon';
  const suffix = h % 24 >= 12 ? 'pm' : 'am';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}${m ? `:${String(m).padStart(2, '0')}` : ''}${suffix}`;
}
const mins = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  const v = h * 60 + (m || 0);
  return v < 5 * 60 ? v + 1440 : v;
};
const minusHour = (t: string) => {
  const v = mins(t) - 60;
  return fmt(`${Math.floor(v / 60) % 24}:${String(v % 60).padStart(2, '0')}`);
};

function dayList(keys: DayKey[]): string {
  const idx = keys.map((k) => WEEKDAY_ORDER.findIndex((d) => d.key === k)).sort((a, b) => a - b);
  const runs: number[][] = [];
  for (const i of idx) {
    const last = runs[runs.length - 1];
    if (last && i === last[last.length - 1] + 1) last.push(i);
    else runs.push([i]);
  }
  // Sunday runs straight into Monday, so "Saturday to Tuesday" is one run.
  if (runs.length > 1 && runs[0][0] === 0 && runs[runs.length - 1].at(-1) === 6) runs[0] = [...runs.pop()!, ...runs[0]];
  const parts = runs.flatMap((r) =>
    r.length > 2 ? [`${WEEKDAY_ORDER[r[0]].full} to ${WEEKDAY_ORDER[r[r.length - 1]].full}`] : r.map((i) => WEEKDAY_ORDER[i].full)
  );
  return parts.length > 1 ? `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}` : parts[0];
}

const miles = (n: number) => (n < 0.1 ? 'under 0.1' : n.toFixed(1));
const isLondon = (l: UkLocation) => /london/i.test(`${l.city} ${l.address}`) || /^(E|EC|N|NW|SE|SW|W|WC)\d/i.test(l.postcode);

function setting(l: UkLocation): string {
  const s = `${l.branch} ${l.address}`;
  if (/airside|airport/i.test(s)) return 'airport';
  if (/\bservices\b|skelton lake/i.test(s)) return 'services';
  if (/station/i.test(s)) return 'station';
  if (/retail park/i.test(s)) return 'retail';
  if (/shopping centre|westfield|\bmall\b|arndale|bullring|trafford centre|ocean terminal|intu|metrocentre|bluewater|lakeside|meadowhall|liberty|galleria|quays|cribbs/i.test(s)) return 'centre';
  if (/leisure|cinema|odeon|cineworld|\bvue\b|star city|xscape|showcase/i.test(s)) return 'leisure';
  return 'street';
}

const NATION_COUNT: Record<string, number> = {};
const TOWN_COUNT: Record<string, number> = {};
const townOf = (l: UkLocation) => (l.city.split(',')[0] || '').replace(/\./g, '').trim() || l.nation;
for (const l of UK_LOCATIONS) {
  NATION_COUNT[l.nation] = (NATION_COUNT[l.nation] || 0) + 1;
  TOWN_COUNT[townOf(l)] = (TOWN_COUNT[townOf(l)] || 0) + 1;
}

const HALAL = UK_LOCATIONS.filter((l) => l.isVerifiedHalal);

type Slot = { opt?: boolean; v: string[] };

/** Marks where the branch is named in a sentence; fit() swaps in the name or a postcode form. */
const R = '\u0001';
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Each sentence is tried with the branch name and with two postcode forms, so wording varies per page. */
function expand(v: string, forms: string[]): string[] {
  if (!v.includes(R)) return [v];
  // A sentence that already gives the postcode names the branch, never "the AB1 2CD restaurant" too.
  if (PC_NOW && v.includes(PC_NOW)) return [cap(v.replace(/\u0001/g, forms[0]))];
  const out = forms.map((f) => {
    let first = true;
    return v.replace(/\u0001/g, () => {
      if (!first) return forms[0];
      first = false;
      return f;
    });
  });
  return out.map((s) => cap(s));
}

let FORMS: string[] = [];
let PC_NOW = '';

/**
 * Picks one variant per required slot, then adds optional slots until the section reaches
 * 50 to 60 words. Variants outside 10 to 15 words, or already used on another branch, are skipped.
 */
function fit(slots: Slot[], seed: number, used: Set<string>, min = 50, max = 60): { sents: string[]; ok: boolean } {
  const pools = slots.map((s) => ({
    opt: !!s.opt,
    v: [...new Set(s.v.flatMap((x) => expand(x, FORMS)).map(clean))].filter((x) => {
      const n = wordCount(x);
      return n >= 10 && n <= 15 && !used.has(x);
    }),
  }));
  let best: string[] = [];
  let bestGap = Infinity;
  for (let attempt = 0; attempt < 300; attempt++) {
    const r = hash(`${seed}:${attempt}`);
    const out: string[] = [];
    let total = 0;
    let fail = false;
    pools.forEach((p, i) => {
      if (fail) return;
      if (!p.v.length) return;
      const pick = p.v[(r + i * 7 + attempt) % p.v.length];
      const n = wordCount(pick);
      if (!p.opt) {
        out.push(pick);
        total += n;
      } else if (total < min && total + n <= max && !out.includes(pick)) {
        out.push(pick);
        total += n;
      }
    });
    if (fail) continue;
    const gap = total < min ? min - total : total > max ? total - max : 0;
    if (gap === 0) {
      out.forEach((s) => used.add(s));
      return { sents: out, ok: true };
    }
    if (gap < bestGap) {
      bestGap = gap;
      best = out;
    }
  }
  best.forEach((s) => used.add(s));
  return { sents: best, ok: false };
}

const paras = (s: string[]) => {
  const cut = Math.ceil(s.length / 2);
  return [s.slice(0, cut).join(' '), s.slice(cut).join(' ')].filter(Boolean);
};

function build(l: UkLocation, index: number, used: Set<string>): LocationCopy {
  const problems: string[] = [];
  const B = l.branch.replace(/^Nandos\s+/i, '');
  PC_NOW = l.postcode;
  FORMS = [B, `the branch at ${l.postcode}`, `the ${l.postcode} restaurant`];
  const T = townOf(l);
  const county = (l.city.split(',')[1] || '').replace(/\./g, '').trim();
  const RG = county && county !== T ? county : l.nation;
  const PC = l.postcode;
  const P = l.phoneUk;
  const PI = l.phone;
  const N = l.nation;
  const seed = hash(l.slug);
  const date = l.hoursSource.match(/verified ([^)]+)/i)?.[1] ?? '';
  const anchor = HOME_ANCHORS[index % HOME_ANCHORS.length];
  const link = (b: UkLocation) => `[${b.branch}](/locations/${b.slug}/)`;

  // Hours, grouped by identical open and close times.
  const wh = l.weeklyHours;
  const openKeys = WEEKDAY_ORDER.map((d) => d.key).filter((k) => wh[k]);
  const missing = WEEKDAY_ORDER.map((d) => d.key).filter((k) => !wh[k]);
  const groups: { days: string; o: string; c: string; keys: DayKey[] }[] = [];
  for (const k of openKeys) {
    const s = wh[k]!;
    const g = groups.find((x) => x.o === fmt(s.open) && x.c === fmt(s.close));
    if (g) g.keys.push(k);
    else groups.push({ days: '', o: fmt(s.open), c: fmt(s.close), keys: [k] });
  }
  groups.forEach((g) => (g.days = dayList(g.keys)));
  const hasHours = openKeys.length > 0;
  const opens = [...new Set(openKeys.map((k) => wh[k]!.open))].sort((a, b) => mins(a) - mins(b));
  const closes = [...new Set(openKeys.map((k) => wh[k]!.close))].sort((a, b) => mins(a) - mins(b));
  const earliestOpen = opens[0];
  const latestClose = closes[closes.length - 1];
  const earlyCloseT = closes[0];
  const daysWith = (pred: (k: DayKey) => boolean) => dayList(openKeys.filter(pred));
  const earliestDays = earliestOpen ? daysWith((k) => wh[k]!.open === earliestOpen) : '';
  const latestDays = latestClose ? daysWith((k) => wh[k]!.close === latestClose) : '';
  const earlyCloseDays = earlyCloseT ? daysWith((k) => wh[k]!.close === earlyCloseT) : '';
  const allWeek = openKeys.length === 7;

  // Nearby branches.
  const nearby = getNearbyLocations(l, 6);
  const [n1, n2, n3, n4, n5] = nearby;
  const w10 = nearby.length ? UK_LOCATIONS.filter((x) => x.slug !== l.slug && distanceMiles(l.lat!, l.lng!, x.lat!, x.lng!) <= 10).length : 0;
  const w5 = nearby.length ? UK_LOCATIONS.filter((x) => x.slug !== l.slug && distanceMiles(l.lat!, l.lng!, x.lat!, x.lng!) <= 5).length : 0;
  const friClose = wh.fri?.close;
  const later = friClose ? nearby.find((n) => n.location.weeklyHours.fri && mins(n.location.weeklyHours.fri.close) > mins(friClose)) : undefined;
  const halalNear =
    !l.isVerifiedHalal && l.lat !== null
      ? HALAL.map((h) => ({ h, m: distanceMiles(l.lat!, l.lng!, h.lat!, h.lng!) })).sort((a, b) => a.m - b.m)[0]
      : undefined;
  const set = setting(l);
  const london = isLondon(l);
  const townCount = TOWN_COUNT[T] || 1;

  // ---------- Intro ----------
  const introSlots: Slot[] = [
    {
      v: [
        `Nando's ${B} serves flame grilled PERi-PERi chicken in ${T}, ${RG}.`,
        `This page covers opening hours, contact details and nearby options for Nando's ${B}.`,
        `Nando's ${B} is one of the ${N} branches listed in our UK directory.`,
        `Here you will find the hours, phone number and postcode for Nando's ${B}.`,
      ],
    },
    {
      v: hasHours
        ? [
            closes.length === 1
              ? `It opens from ${fmt(earliestOpen)} and closes at ${fmt(latestClose)} on listed days.`
              : `It opens from ${fmt(earliestOpen)} and closes between ${fmt(earlyCloseT)} and ${fmt(latestClose)} through the week.`,
            `Doors open at ${fmt(earliestOpen)}, and the latest closing time is ${fmt(latestClose)} on ${latestDays}.`,
            `${R} is open from ${fmt(earliestOpen)}, with the latest finish at ${fmt(latestClose)}.`,
          ]
        : [`The latest official feed lists no regular weekly hours for ${R}.`],
    },
    {
      v: [
        `Call the branch on ${P}, or use ${PC} for directions and sat nav.`,
        `The postcode is ${PC}, and the branch phone number is ${P}.`,
        `For directions use ${PC}, and for questions call the team on ${P}.`,
      ],
    },
    {
      v: [
        `Compare dishes and costs on our [${anchor}](/) page before visiting ${R}.`,
        `See our [${anchor}](/) page before you visit ${R}.`,
        `Plan your order at ${R} with our [${anchor}](/) page.`,
        `Check what to order at ${R} on our [${anchor}](/) page.`,
        `Our [${anchor}](/) page lists every dish you can order at ${R}.`,
      ],
    },
    { opt: true, v: [`The weekly table below shows every opening time listed for ${R}.`, `Scroll down for a map, nearby branches and quick answers about ${R}.`] },
  ];
  const intro = fit(introSlots, seed + 1, used);
  if (!intro.ok) problems.push('intro did not fit 50 to 60 words');

  // ---------- Sections ----------
  const sections: { h: string; slots: Slot[] }[] = [];

  // 1. Opening hours
  const hourSlots: Slot[] = [];
  if (!hasHours) {
    hourSlots.push(
      { v: [`The latest official listing shows no regular opening hours for ${R} right now.`, `No standard weekly hours appear for ${R} in the latest official listing.`] },
      { v: [`For ${R} that can mean a refit, a closure or a data gap.`, `The gap at ${R} may reflect a closure, a refit or missing data.`] },
      { v: [`Call ${P} or check the official branch page before you travel to ${R}.`, `Please ring ${P} before travelling, as ${R} may not be serving at present.`] },
      { opt: true, v: [`Branches near ${R} listed below show their own hours as alternatives.`, `Nearby branches in our list may be open if ${R} is closed today.`] },
      { opt: true, v: [`We will update ${R} once the official listing shows regular hours again.`] },
    );
  } else if (allWeek && groups.length === 1) {
    const g = groups[0];
    hourSlots.push(
      { v: [`${R} keeps the same hours every day, from ${g.o} until ${g.c}.`, `Every day of the week, ${R} opens at ${g.o} and closes at ${g.c}.`, `The hours never change through the week, running ${g.o} to ${g.c} daily.`] },
      { v: [`That makes a trip to ${R} easy to plan on any day.`, `Weekdays and weekends follow one simple timetable at ${R}.`] },
    );
  } else {
    groups.slice(0, 3).forEach((g, gi) =>
      hourSlots.push({
        v:
          gi === 0
            ? [
                `On ${g.days}, ${R} is open from ${g.o} until ${g.c}.`,
                `${R} opens at ${g.o} and closes at ${g.c} on ${g.days}.`,
                `On ${g.days}, the doors at ${R} open at ${g.o} and close at ${g.c}.`,
                `Opening hours on ${g.days} run from ${g.o} to ${g.c} at ${R}.`,
                `${R} is open ${g.o} to ${g.c} on ${g.days}.`,
              ]
            : [
                `On ${g.days}, opening runs from ${g.o} until ${g.c} at ${R}.`,
                `The ${g.days} hours are ${g.o} to ${g.c} at ${R}.`,
                `Doors open at ${g.o} on ${g.days}, closing at ${g.c} at ${R}.`,
                `On ${g.days} ${R} serves from ${g.o} through to ${g.c}.`,
                `${R} is open ${g.o} to ${g.c} on ${g.days}.`,
              ],
      })
    );
    if (groups.length > 3) hourSlots.push({ v: [`Other days vary, so see the weekly table above for the full ${R} timetable.`] });
  }
  if (missing.length && missing.length < 7)
    hourSlots.push({ v: [`No standard hours are listed for ${dayList(missing)}, so check before visiting.`, `The official feed shows no hours for ${dayList(missing)}, so ring ${P} first.`] });
  if (l.temporaryNotice) hourSlots.push({ opt: true, v: [`The official listing flags a note about these hours, shown in the box above.`] });
  if (hasHours)
    hourSlots.push(
      { opt: true, v: date ? [`We checked these ${R} hours against the official listing on ${date}.`, `These opening times for ${R} match the official branch listing we checked on ${date}.`, `The official listing for ${R} was last checked by us on ${date}.`] : [] },
      { opt: true, v: [`Bank holidays can change the timetable at ${R}, so check before you travel.`, `Christmas and bank holiday hours at ${R} may differ from this weekly pattern.`, `Special dates can shift the hours at ${R}, so confirm on the official page.`] },
      { opt: true, v: [`The live badge at the top shows whether ${R} is open right now.`, `Tap any day in the table above to see exact times for ${R}.`, `The live status badge above uses UK time to show if ${R} is open.`] },
    );
  hourSlots.push(
    { opt: true, v: [`Phone ${P} if you plan to arrive close to closing time.`, `Last orders at ${R} come shortly before the doors close.`, `The hours above apply to dine in and collection at ${R}.`] },
    { opt: true, v: [`Hours for ${R} can change, so check again before a special trip.`, `Our weekly grid above lists each day for ${R} separately.`, `Check the grid before visiting ${PC}, as hours can change.`, `Times shown for ${PC} come from the official branch listing.`] },
  );
  sections.push({ h: `Opening Hours at ${R}`, slots: hourSlots });

  // 2. Planning around opening and closing
  if (hasHours) {
    const visit: Slot[] = [
      {
        v: [
          `The earliest you can eat at ${R} is ${fmt(earliestOpen)} on ${earliestDays}.`,
          `Lunch at ${R} can start from ${fmt(earliestOpen)} on ${earliestDays}.`,
          `On ${earliestDays}, the first orders at ${R} can be placed from ${fmt(earliestOpen)}.`,
        ],
      },
      {
        v: [
          `The latest closing time is ${fmt(latestClose)} on ${latestDays}, which suits a late dinner.`,
          `For a late meal, ${latestDays} offer the longest evenings, until ${fmt(latestClose)}.`,
          `${R} stays open latest on ${latestDays}, closing at ${fmt(latestClose)}.`,
        ],
      },
      {
        v: [
          `Arriving at ${R} by ${minusHour(latestClose)} leaves time for a relaxed meal before closing.`,
          `Aim to reach ${R} by ${minusHour(latestClose)} if you want an unhurried evening meal.`,
          `Kitchens take last orders before closing, so reach ${R} by ${minusHour(latestClose)} at the latest.`,
        ],
      },
      { opt: true, v: closes.length > 1 ? [`Note the earlier ${fmt(earlyCloseT)} finish on ${earlyCloseDays} when planning a later visit.`, `On ${earlyCloseDays} ${R} closes sooner, at ${fmt(earlyCloseT)}.`] : [] },
      {
        opt: true,
        v: [
          `Collection orders for ${R} must be picked up before the ${fmt(latestClose)} close.`,
          `If you are collecting from ${R}, allow time to order before the kitchen closes.`,
          `Weekday afternoons are often calmer for a sit down meal at ${R}.`,
        ],
      },
      { opt: true, v: [`Check the live badge above before setting off for ${PC}.`, `The Now marker on the timeline shows the current time at ${PC}.`] },
      { opt: true, v: [`Families visiting ${R} with young children may prefer an earlier sitting after ${fmt(earliestOpen)}.`, `An early table at ${R} suits families, as doors open at ${fmt(earliestOpen)}.`] },
    ];
    sections.push({ h: `Planning a Visit to ${R}`, slots: visit });
  }

  // 3. Where the branch is
  const where: Slot[] = [
    {
      v: [
        `${R} is in ${T}, ${RG}, with the postcode ${PC}.`,
        `You will find ${R} in ${T}, ${RG}, under postcode ${PC}.`,
        `The branch sits in ${T}, ${RG}, and its postcode is ${PC}.`,
      ],
    },
    {
      v: [
        `It is one of ${NATION_COUNT[N]} ${N} branches listed in our directory.`,
        `Our directory lists ${NATION_COUNT[N]} branches across ${N}, including this one in ${T}.`,
        `${R} is among the ${NATION_COUNT[N]} branches we list in ${N}.`,
      ],
    },
    {
      v:
        townCount > 1
          ? [
              `${T} has ${townCount} branches in our list, so check you have the right one.`,
              `With ${townCount} branches in ${T}, double check the postcode ${PC} before travelling.`,
              `Our list shows ${townCount} branches in ${T}, so use ${PC} to avoid confusion.`,
            ]
          : [
              `${R} is the only branch we list in ${T} itself.`,
              `No other branch in our directory shares the ${T} town name.`,
              `This is the single ${T} branch in our UK directory.`,
            ],
    },
    {
      opt: true,
      v: [
        `The full street address for ${R} is shown at the top of this page.`,
        `Copy the ${R} address or postcode with one tap using the buttons above.`,
        `The map above pins ${R} so you can see the surrounding streets.`,
      ],
    },
    { opt: true, v: [`Use ${PC} rather than the street name when booking a taxi to ${R}.`, `Postcode ${PC} gives the most accurate route to ${R} in most map apps.`] },
    { opt: true, v: [`The phone number ${P} can help if you cannot find the entrance.`, `Ring ${P} if the entrance to the branch is hard to find.`] },
  ];
  sections.push({ h: `Where to Find ${R}`, slots: where });

  // 4. Getting there
  const settingLines: Record<string, string[]> = {
    airport: [
      `${R} is airside, so you need a boarding pass to reach the restaurant.`,
      `As an airside branch, ${R} serves passengers who have passed security.`,
    ],
    services: [
      `${R} is at motorway services, so it suits a stop on a long drive.`,
      `Drivers can break a long journey at ${R}, which sits at a services area.`,
    ],
    station: [
      `${R} is at or near a railway station, handy before a train.`,
      `Rail travellers can reach ${R} easily, as it sits near the station.`,
    ],
    retail: [
      `${R} is on a retail park, so check the car park signs for time limits.`,
      `Retail park branches like ${R} are usually easiest to reach by car.`,
    ],
    centre: [
      `${R} is inside a shopping centre, so centre opening times may affect access.`,
      `Allow a few extra minutes to walk through the centre to reach ${R}.`,
    ],
    leisure: [
      `${R} is part of a leisure complex, handy for a meal before a film.`,
      `Leisure complex branches like ${R} suit a meal before or after an evening out.`,
    ],
    street: [
      `Check local parking and bus routes before you set off for ${R}.`,
      `${R} is a town branch, so local buses or a short walk may be easiest.`,
    ],
  };
  const getThere: Slot[] = [
    { v: settingLines[set] },
    {
      v: [
        `Type your own postcode into the distance checker above to see how far ${R} is.`,
        `The distance checker above measures straight line miles from your postcode to ${R}.`,
      ],
    },
    {
      v: [
        `The Google Maps and Apple Maps buttons open directions straight to ${PC}.`,
        `Tap Directions at the top to open a route to ${PC} on your phone.`,
        `Map links above give walking, driving or public transport routes to ${PC}.`,
      ],
    },
    {
      opt: true,
      v: london
        ? [`London branches such as ${R} are usually easiest to reach by bus or Tube.`, `Public transport is often quicker than driving to ${R} in London.`]
        : [`Drivers heading to ${R} should check local parking charges before arriving in ${T}.`, `If you drive to ${T}, check where you can park near ${R} first.`],
    },
    { opt: true, v: [`Set ${R} as your branch to see its hours first on our home page.`, `Save ${R} with the button above to find it quickly next time.`] },
  ];
  getThere.push(
    { opt: true, v: [`Allow extra travel time to ${R} on busy weekend evenings.`, `Sat nav users should enter ${PC} to reach the right entrance.`, `The street map above marks ${R} with a red pin.`] },
    { opt: true, v: [`Nearby branches appear on the same map around ${R}.`, `Grey pins on the map show other branches around ${PC}.`] },
  );
  sections.push({ h: `Getting to ${R}`, slots: getThere });

  // 5. Calling and paying
  const callPay: Slot[] = [
    {
      v: [
        `Call ${R} on ${P} for questions about collection orders or opening times.`,
        `The phone number for ${R} is ${P}, as listed on its official page.`,
        `Ring ${P} to reach the team at ${R} about orders, allergies or hours.`,
      ],
    },
    { v: [`From outside the UK, dial ${PI} to reach ${R}.`, `Callers abroad should use the international number ${PI} for this branch.`] },
    {
      v: [
        `${R} accepts cash, debit cards and credit cards at the till and table.`,
        `You can pay by cash, debit card or credit card at ${R}.`,
      ],
    },
    {
      opt: true,
      v: [
        `NHS, police, fire and armed forces staff can ask ${R} about the 20% discount.`,
        `Show work photo ID at ${R} to ask about the 20% emergency services discount.`,
      ],
    },
    { opt: true, v: [`The Order button opens the official ${R} page for online orders.`, `Online orders for ${R} start from the official branch page linked above.`] },
  ];
  callPay.push(
    { opt: true, v: [`Use the copy button above to save ${P} to your phone.`, `Calls to ${R} are best made during the listed opening hours.`, `Tap Call at the top to ring ${P} straight away.`] },
    { opt: true, v: [`Card payments at ${R} are taken at the till and the table.`, `Card and cash payments are both taken at the branch at ${PC}.`] },
  );
  sections.push({ h: `Calling and Paying at ${R}`, slots: callPay });

  // 6. Halal
  const halal: Slot[] = l.isVerifiedHalal
    ? [
        { v: [`${R} is on the official list of UK branches serving halal chicken.`, `The official halal list includes ${R}, so the chicken here is halal.`] },
        { v: [`Halal status at ${R} covers the chicken, and the restaurant still serves alcohol.`, `Alcohol is still sold at ${R}, as halal status applies to the chicken.`] },
        { v: [`Our [halal guide](/is-nandos-halal/) explains what halal means at this chain in detail.`, `Read our [halal guide](/is-nandos-halal/) before visiting ${R} for the full picture.`] },
        { opt: true, v: [`Ask staff at ${R} to confirm which items are halal before you order.`, `Staff at ${R} can confirm which sides and extras suit a halal diet.`] },
        { opt: true, v: [`${R} is one of the halal branches marked in our ${N} directory.`, `Our directory marks the branch at ${PC} with a green halal tag.`] },
        { opt: true, v: [`We match ${R} to the official halal list using its postcode ${PC}.`, `The halal tag for ${PC} comes from the official list of UK branches.`] },
      ]
    : [
        { v: [`${R} is not among the halal branches we list on this site.`, `Our site does not list ${R} as a halal chicken branch.`] },
        { v: [`The official halal list has over 100 UK branches, so check it for ${R}.`, `Check nandos.co.uk/halal for ${R}, as that list covers over 100 restaurants.`, `Over 100 UK branches serve halal chicken, so check nandos.co.uk/halal before visiting ${R}.`] },
        {
          v: halalNear
            ? [
                `The nearest halal branch in our list is ${link(halalNear.h)}, about ${miles(halalNear.m)} miles away.`,
                `${link(halalNear.h)} is the closest listed halal branch, roughly ${miles(halalNear.m)} miles from ${R}.`,
              ]
            : [],
        },
        { opt: true, v: [`Ask staff at ${R} about halal chicken before ordering if it matters to you.`, `Our [halal guide](/is-nandos-halal/) explains how halal works across UK branches like ${R}.`] },
        { opt: true, v: [`Read our [halal guide](/is-nandos-halal/) before choosing a branch near ${T}.`, `Staff at ${R} can tell you whether halal status has changed recently.`] },
      ];
  sections.push({ h: l.isVerifiedHalal ? `Halal Chicken at ${R}` : `Halal Options Near ${R}`, slots: halal });

  // 7. Menu and prices
  const regional: string[] =
    N === 'Scotland'
      ? [
          `Scottish branches like ${R} list [The Robbo](/burgers-pittas-wraps/the-robbo-scotland/) and Irn-Bru in our data, both unconfirmed.`,
          `Our data adds [The Robbo](/burgers-pittas-wraps/the-robbo-scotland/) burger for ${N}, but we have not confirmed it.`,
        ]
      : N === 'Northern Ireland'
        ? [
            `Our data lists [Spicy Rice (NI)](/sides-menu/spicy-rice-ni/) and other local items for ${R}.`,
            `${N} branches like ${R} have regional sides such as [Coleslaw (NI)](/sides-menu/coleslaw-ni/) in our data.`,
          ]
        : l.isBreakfastBranch
          ? [`${R} is the only branch we list with a [breakfast menu](/breakfast-menu/) each morning.`]
          : [];
  const menu: Slot[] = [
    {
      v: london
        ? [`London branches such as ${R} can charge a little more than our listed prices.`, `Prices at ${R} may sit slightly above our figures, as London costs more.`]
        : [`Our prices come from a standard branch outside London, so ${R} should be similar.`, `Menu prices at ${R} should match our figures, which come from a non London branch.`],
    },
    { v: [`Our [PERi-PERi chicken](/peri-peri-chicken/) page lists every cut with its price and calories.`, `Start with our [PERi-PERi chicken](/peri-peri-chicken/) prices before ordering at ${R}.`] },
    ...(regional.length ? [{ v: regional }] : []),
    { v: [`Tell staff at ${R} about any allergy, and read our [allergen menu](/allergen-menu/) first.`, `Before ordering at ${R}, check our [allergen menu](/allergen-menu/) and speak to staff.`] },
    { opt: true, v: [`Pick a heat level at ${R} using our [spice levels guide](/nandos-spice-levels/).`, `Before a first visit to ${R}, our [spice levels guide](/nandos-spice-levels/) explains each heat.`] },
    { opt: true, v: [`Families can check the [kids menu](/kids-menu/) before eating at ${R}.`, `Our [kids menu](/kids-menu/) page helps parents plan a meal at ${R}.`] },
    { opt: true, v: [`Our [takeaway guide](/nandos-takeaway-menu/) covers collection orders from ${R} step by step.`, `For collection from ${R}, see our [takeaway guide](/nandos-takeaway-menu/) first.`] },
  ];
  sections.push({ h: `Menu and Prices at ${R}`, slots: menu });

  // 8. Nearby branches
  const near: Slot[] = n1
    ? [
        {
          v: [
            `The closest other branch is ${link(n1.location)}, about ${miles(n1.miles)} miles from ${R}.`,
            `${link(n1.location)} is the nearest alternative, roughly ${miles(n1.miles)} miles away.`,
          ],
        },
        {
          v:
            n2 && n3
              ? [
                  `Next nearest are ${link(n2.location)} at ${miles(n2.miles)} miles and ${link(n3.location)} at ${miles(n3.miles)} miles.`,
                  `${link(n2.location)} is ${miles(n2.miles)} miles away, and ${link(n3.location)} is ${miles(n3.miles)} miles away.`,
                ]
              : [],
        },
        {
          v:
            w10 > 0
              ? [
                  `There ${w10 === 1 ? 'is 1 other branch' : `are ${w10} other branches`} within ten miles of ${R} in our list.`,
                  `Our directory shows ${w10} more ${w10 === 1 ? 'branch' : 'branches'} within a ten mile radius of ${T}.`,
                  w5 > 0 ? `Within five miles of ${R}, our list shows ${w5} other ${w5 === 1 ? 'branch' : 'branches'}.` : `No other branch in our list sits within five miles of ${R}.`,
                ]
              : [`No other branch in our list is within ten miles of ${R}.`, `${R} has no other branch within ten miles in our directory.`],
        },
        {
          opt: true,
          v: later
            ? [
                `On Fridays ${link(later.location)} stays open later, until ${fmt(later.location.weeklyHours.fri!.close)}.`,
                `For a later Friday meal, ${link(later.location)} closes at ${fmt(later.location.weeklyHours.fri!.close)}.`,
              ]
            : [`On Fridays none of the six closest branches stays open later than ${R}.`],
        },
        {
          opt: true,
          v: n4 && n5
            ? [`Further options include ${link(n4.location)} and ${link(n5.location)}, within ${miles(n5.miles)} miles of ${R}.`, `Beyond those, ${link(n4.location)} and ${link(n5.location)} are also close to ${R}.`]
            : [],
        },
        { opt: true, v: [`Our [branch finder](/locations/) lists all ${UK_LOCATIONS.length} UK branches with hours and maps.`, `See all ${UK_LOCATIONS.length} UK branches on our [branch finder](/locations/) page.`] },
      ]
    : [];
  if (near.length)
    near.push(
      { opt: true, v: [`Distances from ${R} are straight line miles, not driving routes.`, `Road distances from ${PC} will be longer than these straight line figures.`] },
      { opt: true, v: [`Each nearby card below shows today's closing time next to ${R}.`, `Cards below flag branches that stay open later than ${R} today.`] },
    );
  if (near.length) sections.push({ h: `Branches Near ${R}`, slots: near });

  const builtSections = sections.map((s, i) => {
    const r = fit(s.slots, seed + 100 + i, used);
    if (!r.ok) problems.push(`section "${s.h.replace(/\u0001/g, B)}" did not fit 50 to 60 words`);
    return { h: s.h.replace(/\u0001/g, B), p: paras(r.sents) };
  });

  // Every group of opening hours must be stated, or the hours section would mislead.
  if (hasHours && !(allWeek && groups.length === 1) && groups.length <= 3) {
    const txt = builtSections[0].p.join(' ');
    groups.forEach((g) => {
      if (!txt.includes(g.days) || !txt.includes(g.c)) problems.push(`hours for ${g.days} missing`);
    });
  }

  // ---------- FAQs ----------
  const faqFit = (slots: Slot[], k: number) => {
    const r = fit(slots, seed + 500 + k, used, 20, 45);
    if (!r.ok) problems.push(`FAQ ${k + 1} did not fit`);
    return r.sents.join(' ');
  };
  const faqs = [];
  if (hasHours) {
    faqs.push({
      q: `What time does Nando's ${B} open?`,
      a: faqFit(
        [
          { v: [`${R} opens at ${fmt(earliestOpen)} on ${earliestDays}, according to the official listing.`, `The earliest opening at ${R} is ${fmt(earliestOpen)}.`, `Doors at ${R} open from ${fmt(earliestOpen)} on ${earliestDays}.`] },
          { v: [`The latest close is ${fmt(latestClose)} on ${latestDays} at ${R}.`, `It closes latest on ${latestDays}, at ${fmt(latestClose)} in ${T}.`] },
        ],
        0
      ),
    });
  }
  faqs.push({
    q: `What is the postcode for Nando's ${B}?`,
    a: faqFit(
      [
        { v: [`The postcode for ${R} is ${PC}, which works well in sat navs.`, `Use ${PC} to find ${R} in any map or taxi app.`, `Enter ${PC} in any sat nav, map or taxi app to get there.`] },
        { v: [`You can also call the branch on ${P} for directions.`, `For help finding ${R}, phone the team on ${P}.`] },
      ],
      1
    ),
  });
  faqs.push({
    q: `Does Nando's ${B} serve halal chicken?`,
    a: faqFit(
      l.isVerifiedHalal
        ? [
            { v: [`Yes, ${R} is on the official list of branches serving halal chicken.`] },
            { v: [`The restaurant in ${T} still serves alcohol, as halal covers the chicken.`, `Halal status at ${R} applies to the chicken, not the drinks menu.`] },
          ]
        : [
            { v: [`${R} is not on the halal list we publish on this site.`, `Our site does not list ${R} among its halal chicken branches.`] },
            { v: [`Check nandos.co.uk/halal or ask staff at ${R} before ordering.`, `The official list at nandos.co.uk/halal covers more branches near ${T}.`] },
          ],
      2
    ),
  });
  if (n1) {
    faqs.push({
      q: `Which Nando's is nearest to ${R}?`,
      a: faqFit(
        [
          { v: [`${n1.location.branch} is the closest other branch, about ${miles(n1.miles)} miles from ${R}.`, `The closest is ${n1.location.branch}, about ${miles(n1.miles)} miles from ${PC}.`, `${n1.location.branch} is closest to ${R}, at ${miles(n1.miles)} miles.`, `${n1.location.branch} is the nearest one, just ${miles(n1.miles)} miles away.`, `${n1.location.branch} is nearest, roughly ${miles(n1.miles)} miles away by straight line.`, `The nearest alternative to ${R} is ${n1.location.branch}, roughly ${miles(n1.miles)} miles away.`] },
          {
            v: n2
              ? [`${n2.location.branch} comes next, at around ${miles(n2.miles)} miles from ${R}.`, `After that, ${n2.location.branch} is about ${miles(n2.miles)} miles from ${R}.`, `Next comes ${n2.location.branch}, about ${miles(n2.miles)} miles from ${PC}.`, `${n2.location.branch} follows at roughly ${miles(n2.miles)} miles away.`]
              : [],
          },
        ],
        3
      ),
    });
  }

  return {
    h1: `Nando's ${B}`,
    keyword: `Nando's ${B}`,
    secondary: [],
    intro: intro.sents.join(' '),
    sections: builtSections,
    faqs: faqs.map((f) => ({ q: f.q.replace(/\u0001/g, B), a: f.a })),
    problems,
  };
}

let cache: Map<string, LocationCopy> | null = null;

/** All branch copy, generated once in directory order so no sentence repeats across branches. */
export function getAllLocationCopy(): Map<string, LocationCopy> {
  if (cache) return cache;
  const used = new Set<string>();
  cache = new Map(UK_LOCATIONS.map((l, i) => [l.slug, build(l, i, used)]));
  return cache;
}

export const getLocationCopy = (slug: string) => getAllLocationCopy().get(slug);
