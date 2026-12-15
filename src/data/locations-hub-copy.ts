// /locations/ hub page copy (owner request 2026-12-10). Same writing rules as dish and branch copy:
// intro 50 to 60 words (hero, no heading); sections of 50 to 60 words; sentences 10 to 15 words;
// no dashes; headings without commas, colons or quotes; FAQ answers 2 to 3 sentences, 45 words max.
// Every number is worked out from the branch list, so it stays right when branches change.
// Checked by `npx tsx scripts/check-location-copy.mts` together with the branch pages.
import type { ItemCopy } from './item-copy/types';
import { WEEKDAY_ORDER, type UkLocation } from './locations';
import { LISTED_LOCATIONS } from './published-locations';
import { UK_REGIONS, regionOf } from './regions';

// Numbers cover the branches listed on /locations/ (those with a researched article).
const L = LISTED_LOCATIONS;
const total = L.length;
const isAirport = (l: UkLocation) => /airport|gatwick|heathrow|stansted|luton|airside|terminal/i.test(`${l.branch} ${l.address}`);
const nation = (n: UkLocation['nation']) => L.filter((l) => l.nation === n).length;
const E = nation('England');
const S = nation('Scotland');
const W = nation('Wales');
const NI = nation('Northern Ireland');

const mins = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  const v = h * 60 + (m || 0);
  return v < 300 ? v + 1440 : v;
};
const fmt = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  if (h % 24 === 0 && !m) return 'midnight';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}${m ? `:${String(m).padStart(2, '0')}` : ''}${h % 24 >= 12 ? 'pm' : 'am'}`;
};
/** Most common value and how many branches share it. */
function mode(values: (string | undefined)[]) {
  const m = new Map<string, number>();
  values.forEach((v) => v && m.set(v, (m.get(v) ?? 0) + 1));
  const [value, count] = [...m.entries()].sort((a, b) => b[1] - a[1])[0];
  return { value, count };
}
const slots = (l: UkLocation) => WEEKDAY_ORDER.map((d) => l.weeklyHours[d.key]).filter((s): s is NonNullable<typeof s> => !!s);
const latestClose = (l: UkLocation) => slots(l).reduce<string | null>((b, s) => (!b || mins(s.close) > mins(b) ? s.close : b), null);
const openMins = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + (m || 0);
};
const earliestOpen = (l: UkLocation) => slots(l).reduce<string | null>((b, s) => (!b || openMins(s.open) < openMins(b) ? s.open : b), null);

const monOpen = mode(L.map((l) => l.weeklyHours.mon?.open));
const otherOpen = mode(L.filter((l) => l.weeklyHours.mon && l.weeklyHours.mon.open !== monOpen.value).map((l) => l.weeklyHours.mon?.open));
const monClose = mode(L.map((l) => l.weeklyHours.mon?.close));
const friClose = mode(L.map((l) => l.weeklyHours.fri?.close));
const satClose = mode(L.map((l) => l.weeklyHours.sat?.close));
const latestAll = L.map(latestClose).filter((x): x is string => !!x).sort((a, b) => mins(b) - mins(a))[0];
const latestCount = L.filter((l) => latestClose(l) === latestAll).length;
const elevenPlus = L.filter((l) => {
  const c = latestClose(l);
  return c && mins(c) >= 23 * 60;
}).length;
const early = L.map((l) => ({ l, o: earliestOpen(l) }))
  .filter((x): x is { l: UkLocation; o: string } => !!x.o)
  .sort((a, b) => openMins(a.o) - openMins(b.o))[0];
const latestMode = mode(L.map(latestClose).map((x) => x ?? undefined));
const sunOpen = L.filter((l) => l.weeklyHours.sun).length;
const sunClose = mode(L.map((l) => l.weeklyHours.sun?.close));
const sunBy6 = L.filter((l) => l.weeklyHours.sun && mins(l.weeklyHours.sun.close) <= 18 * 60).length;
const noHours = L.filter((l) => slots(l).length === 0).length;
const notices = L.filter((l) => l.temporaryNotice).length;
const checked = mode(L.map((l) => l.hoursSource.match(/verified ([^)]+)/i)?.[1]));

const halal = L.filter((l) => l.isVerifiedHalal);
const halalLondon = halal.filter((l) => regionOf(l) === 'london').length;
const halalOutside = halal.filter((l) => regionOf(l) !== 'london').map((l) => (l.city.split(',')[0] || l.branch).trim());
const listText = (a: string[]) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0]);

const regions = UK_REGIONS.map((r) => ({ label: r.label, key: r.key, count: L.filter((l) => regionOf(l) === r.key).length }))
  .filter((r) => r.count > 0)
  .sort((a, b) => b.count - a.count);
const nations = ['Scotland', 'Wales', 'Northern Ireland'];
const english = regions.filter((r) => !nations.includes(r.label));
const [r1, r2, r3] = english;
const rLow = english[english.length - 1];
const the = (label: string) => (/^(London)$/.test(label) ? label : `the ${label}`);

const retail = L.filter((l) => /retail park/i.test(`${l.branch} ${l.address}`)).length;
const station = L.filter((l) => /station/i.test(`${l.branch} ${l.address}`)).length;
const services = L.filter((l) => /\bservices\b/i.test(`${l.branch} ${l.address}`)).length;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;


// ---------- Owner headings (2026-12-15): hub page blocks ----------
const NATION_LABELS: UkLocation['nation'][] = ['England', 'Scotland', 'Wales', 'Northern Ireland'];
// Up to 3 branch names that keep the sentence short (about udget words in total), shown alphabetically.
const shortNames = (list: UkLocation[], budget: number) => {
  const wc = (b: string) => b.split(' ').length;
  const picked: string[] = [];
  let used = 0;
  for (const b of list.map((l) => l.branch).sort((a, c) => wc(a) - wc(c) || a.localeCompare(c))) {
    if (picked.length < 3 && used + wc(b) <= budget) { picked.push(b); used += wc(b); }
  }
  return picked.sort();
};
const bySun6 = (list: UkLocation[]) => list.filter((l) => l.weeklyHours.sun && mins(l.weeklyHours.sun.close) <= 18 * 60).length;
const anySun = (list: UkLocation[]) => list.filter((l) => l.weeklyHours.sun).length;

export interface HubNation { h: string; p: string[]; count: number; nation: string }
export interface HubCity { h: string; p: string[]; count: number; city: string; chips: string[] }

export const HUB_SEARCH = {
  h: "Nando's Near Me | Search by City or Postcode",
  p: [
    `Type a town, city or postcode in the box to find branches near you. Enter a UK postcode to sort every branch by distance from you.`,
    `The Find Nearest button uses your phone location if you allow it. You can also filter the list by region, nation or halal status.`,
  ],
};

export const HUB_EXPLORE = {
  h: "Explore All Nando's UK Locations",
  p: [
    `Our finder lists ${total} Nando's restaurants across the UK, from city streets to retail parks. Choose a nation below to filter the list and map.`,
    `Every listing links to a branch guide with the address and opening times. Guides also cover trains, buses and parking where we could confirm them.`,
  ],
  nations: NATION_LABELS.map((n): HubNation => {
    const list = L.filter((l) => l.nation === n);
    const open = mode(list.map((l) => l.weeklyHours.mon?.open));
    const close = mode(list.map((l) => l.weeklyHours.mon?.close));
    const names = listText(shortNames(list, n === 'Northern Ireland' ? 4 : 6));
    const sunMode = mode(list.map((l) => l.weeklyHours.sun?.close));
    const tail =
      n === 'England'
        ? `Our region buttons split England into ${english.length} areas to help you narrow down the list.`
        : `Use the ${n} tab in the finder to see every branch on the map.`;
    return {
      h: `Nando's Locations in ${n}`,
      nation: n,
      count: list.length,
      p: [
        `${n} has ${list.length} listed Nando's branches, including ${names}. Most branches in ${n} open at ${fmt(open.value)} on Mondays and close at ${fmt(close.value)}.`,
        `On Sundays ${sunMode.count} of the ${anySun(list)} branches in ${n} close at ${fmt(sunMode.value)}. ${tail}`,
      ],
    };
  }),
};

const CITIES = ['London', 'Manchester', 'Birmingham', 'Liverpool', 'Glasgow', 'Leeds', 'Bristol', 'Edinburgh'];
const inCity = (l: UkLocation, c: string) => (c === 'London' ? regionOf(l) === 'london' : new RegExp(`\\b${c}\\b`, 'i').test(l.branch));

export const HUB_POPULAR = {
  h: "Popular Nando's Restaurant Locations Across the UK",
  p: [
    `Eight major UK cities each get their own short guide with live branch counts. Each one shows how many branches we list and when they usually close.`,
    `Tap any branch name to open its full guide and map. Use the see all button to filter the finder to that city alone.`,
  ],
  // A city needs 3 listed branches to get a block, so more cities appear as more branch guides are published.
  cities: CITIES.filter((c) => L.filter((l) => inCity(l, c)).length >= 3).map((c): HubCity => {
    const list = L.filter((l) => inCity(l, c));
    const latest = list.map(latestClose).filter((x): x is string => !!x).sort((a, b) => mins(b) - mins(a))[0];
    const h = list.filter((l) => l.isVerifiedHalal).length;
    const sunMode = mode(list.map((l) => l.weeklyHours.sun?.close));
    const n = list.length;
    const halalLine =
      h > 0
        ? `${h} ${c} ${h === 1 ? 'branch appears' : 'branches appear'} on our halal list, and you can confirm more at nandos.co.uk/halal.`
        : `None of the ${c} branches appear on our halal list, so check nandos.co.uk/halal.`;
    return {
      h: `Nando's in ${c}`,
      city: c,
      count: n,
      chips: list.map((l) => l.branch).sort((a, b) => a.length - b.length || a.localeCompare(b)).slice(0, 6),
      p: [
        `${c} has ${n} listed Nando's branches, including ${listText(shortNames(list, 6))}. Across ${c} the latest closing time is ${fmt(latest)} on at least one night each week.`,
        `On Sundays ${sunMode.count} of the ${anySun(list)} ${c} branches close at ${fmt(sunMode.value)}. ${halalLine}`,
      ],
    };
  }),
};

export const LOCATIONS_HUB_COPY: ItemCopy = {
  keyword: "Nando's locations UK",
  secondary: [],
  intro: [
    `Find a Nando's restaurant near you with opening times and directions for each listed branch.`,
    `Search by city or postcode, or let the page use your location.`,
    `Each branch page has a map and a phone number.`,
    `Prices for every dish sit on our [Nando's menu with prices](/) page.`,
  ].join(' '),
  sections: [
    {
      h: "Nando's Near Me Open Now",
      p: [
        `Opening times differ from branch to branch, so check the branch you plan to visit. Every branch page shows hours for each day of the week.`,
        `Pages also show a status line based on UK time. Bank holidays and festive dates can change hours, so confirm on the official page.`,
      ],
    },
    {
      h: "Nando's Opening and Closing Times",
      p: [
        `On Mondays ${monOpen.count} branches open at ${fmt(monOpen.value)}, and ${otherOpen.count} more open at ${fmt(otherOpen.value)}. Monday closing time is ${fmt(monClose.value)} at ${monClose.count} branches across the whole UK.`,
        `Fridays run later, with ${friClose.count} branches closing at ${fmt(friClose.value)} that night. On Saturdays ${satClose.count} branches close at ${fmt(satClose.value)}, so always check your local branch page first.`,
      ],
    },
    {
      h: "Find Halal Nando's Near Me",
      p: [
        `This site marks ${halal.length} branches that appear on the official halal list. ${halalLondon} of them are in London, with others in ${listText(halalOutside.slice(0, 4))}.`,
        `The official list has more than 100 UK branches, so check nandos.co.uk/halal too. Our [halal guide](/is-nandos-halal/) explains what halal covers at these UK restaurants in more detail.`,
      ],
    },
    {
      h: "Nando's Delivery Near Me",
      p: [
        `Nando's offers delivery from many restaurants through its own app and delivery partners. Whether your nearest branch delivers depends on its area and your address.`,
        `Enter your postcode in the app to see what is on offer. Our [takeaway guide](/nandos-takeaway-menu/) explains how collection and delivery work at Nando's UK branches.`,
      ],
    },
    {
      h: "Nando's Takeaway and Collection Near Me",
      p: [
        `Collection orders can be placed online or through the Nando's app at many branches. Choose the branch you want to collect from before you pay.`,
        `Each branch page lists a phone number for questions about your order. Collection prices and calories sit on our [takeaway menu](/nandos-takeaway-menu/) page for easy reference.`,
      ],
    },
    {
      h: "Nando's Restaurants Near Me with Parking",
      p: [
        `Our list includes ${retail} retail park branches, ${station} near stations and ${services} at motorway services. Each branch guide names the car parks we could confirm near the restaurant.`,
        `Charges and time limits vary, so read the signs on arrival. Where parking could not be confirmed, the guide says so plainly.`,
      ],
    },
    {
      h: "Nando's Near Me with Outdoor Seating",
      p: [
        `We do not hold outdoor seating details for each branch, so we cannot list them. Call the branch on the number shown on its page to ask about outside tables.`,
        `Seating can also change with the season and the weather. Ask the team before you travel if outdoor seating matters to you.`,
      ],
    },
    {
      h: "How to Get Directions to Your Nearest Nando's",
      p: [
        `Use the Find Nearest button to sort branches by distance from your location. Open a branch page and tap Directions to start navigation in Google Maps.`,
        `Branch guides add notes on trains, buses and parking where we could confirm them. Every page also has a street map for the restaurant.`,
      ],
    },
    {
      h: "Nando's Restaurant Facilities and Accessibility",
      p: [
        `Each branch page lists the payment methods we know about for that restaurant. Accessibility details are not held for every branch in our own data.`,
        `Call the branch first to ask about step free access or baby changing facilities. Independent access guides online can also help you plan your visit.`,
      ],
    },
  ],
  faqs: [
    {
      q: "How Do I Find the Closest Nando's to My Location?",
      a: `Press the Find Nearest button and allow your location to sort branches by distance. You can type a UK postcode into the search box instead if you prefer. Each result links to a branch page with opening times and a map. Directions open in Google Maps from the branch page with one tap.`,
    },
    {
      q: "How Many Nando's Restaurants Are There in the UK?",
      a: `Our finder lists ${total} branches with a full guide so far, and more will follow. England has ${E} of them, Scotland ${S}, Wales ${W} and Northern Ireland ${NI}. More branches are added as each guide is researched and written. Nando's own restaurant finder is the place to check the official total.`,
    },
    {
      q: "Is Nando's Near Me Open Right Now?",
      a: `Check the branch page for its status line, which is based on UK time. The weekly hours table shows every day so you can plan ahead. Hours can change on bank holidays and on festive dates in December. Call the restaurant before you travel if you are close to closing time.`,
    },
    {
      q: "How Can I Find a Halal Nando's Near Me?",
      a: `Open our [halal guide](/is-nandos-halal/) to see the branches that appear on the official list. Our finder marks ${halal.length} such branches, with ${halalLondon} of them in London. The official list has more than 100 UK branches, so check nandos.co.uk/halal as well. Call your chosen branch to confirm the details before you visit.`,
    },
    {
      q: "Does My Nearest Nando's Offer Home Delivery?",
      a: `Home delivery depends on the branch and on your delivery address. Enter your full postcode in the Nando's app or a delivery app to check first. Fees and prices can differ from those charged inside the restaurant. Our [takeaway guide](/nandos-takeaway-menu/) explains how collection and delivery work at Nando's UK branches.`,
    },
  ],
};