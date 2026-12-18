// Opening hours figures for /nandos-opening-hours/ (owner request 2026-12-18).
// Every number here is worked out from the weekly hours in locations.json, for the same
// branches the /locations/ hub lists. Nothing is typed in by hand, so the copy stays true
// when the branch data is refreshed. Holiday hours are not in the data and are never stated.
import { UK_LOCATIONS, WEEKDAY_ORDER, type DayKey, type UkLocation } from './locations';
import { LISTED_LOCATIONS } from './published-locations';

export const HOURS_BRANCHES: UkLocation[] = LISTED_LOCATIONS;

export const toMins = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + (m || 0);
};
/** Closing times after midnight count as late, not early. */
export const closeMins = (t: string) => (toMins(t) < 300 ? toMins(t) + 1440 : toMins(t));

/** 11:30 → 11:30am, 22:00 → 10pm, 12:00 → 12pm. */
export const fmt12 = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}${m ? `:${String(m).padStart(2, '0')}` : ''}${h >= 12 && h < 24 ? 'pm' : 'am'}`;
};

const LATE = toMins('23:00');
const SUNDAY_EARLY = toMins('18:00');

/** Most common value and how many times it appears; the earlier time wins a tie. */
function mode(values: string[]): { value: string; count: number } {
  const counts = new Map<string, number>();
  values.forEach((v) => counts.set(v, (counts.get(v) ?? 0) + 1));
  const [value, count] = [...counts.entries()].sort((a, b) => b[1] - a[1] || toMins(a[0]) - toMins(b[0]))[0] ?? ['', 0];
  return { value, count };
}

const list = HOURS_BRANCHES;
const total = list.length;
const slot = (l: UkLocation, d: DayKey) => l.weeklyHours[d];

export const DAY_STATS = WEEKDAY_ORDER.map((d) => {
  const slots = list.map((l) => slot(l, d.key)).filter((s): s is NonNullable<typeof s> => Boolean(s));
  const opens = slots.map((s) => s.open);
  const closes = slots.map((s) => s.close);
  const open = mode(opens);
  const close = mode(closes);
  const openRest = mode(opens.filter((o) => o !== open.value));
  return {
    key: d.key,
    full: d.full,
    short: d.short,
    count: slots.length,
    open: open.value,
    openCount: open.count,
    openNext: openRest.value,
    openNextCount: openRest.count,
    close: close.value,
    closeCount: close.count,
    earliest: opens.reduce((a, b) => (toMins(b) < toMins(a) ? b : a), opens[0] ?? ''),
    latest: closes.reduce((a, b) => (closeMins(b) > closeMins(a) ? b : a), closes[0] ?? ''),
    lateCount: closes.filter((c) => closeMins(c) >= LATE).length,
    earlyCloseCount: closes.filter((c) => closeMins(c) < closeMins(close.value)).length,
    distinctCloses: new Set(closes).size,
  };
});

const day = (k: DayKey) => DAY_STATS.find((d) => d.key === k)!;

const allSlots = list.flatMap((l) => WEEKDAY_ORDER.map((d) => slot(l, d.key)).filter((s): s is NonNullable<typeof s> => Boolean(s)));
const allOpen = mode(allSlots.map((s) => s.open));
const lateBranches = list.filter((l) => WEEKDAY_ORDER.some((d) => {
  const s = slot(l, d.key);
  return s && closeMins(s.close) >= LATE;
}));
const lateEveryOpenDay = lateBranches.filter((l) => WEEKDAY_ORDER.every((d) => {
  const s = slot(l, d.key);
  return !s || closeMins(s.close) >= LATE;
}));
const earlyOpeners = list.filter((l) => WEEKDAY_ORDER.some((d) => {
  const s = slot(l, d.key);
  return s && toMins(s.open) < toMins('11:00');
}));
const gapBranches = list.filter((l) => WEEKDAY_ORDER.some((d) => !slot(l, d.key)));
const weekdayCloses = [...new Set((['mon', 'tue', 'wed', 'thu', 'fri'] as DayKey[]).map((k) => day(k).close))].sort((a, b) => closeMins(a) - closeMins(b));
const sunSameOpen = list.filter((l) => l.weeklyHours.sun && l.weeklyHours.mon && l.weeklyHours.sun.open === l.weeklyHours.mon.open).length;
const sun = day('sun');
const sunCloses = list.map((l) => l.weeklyHours.sun?.close).filter((c): c is string => Boolean(c));

// Late branches with the most late nights first, then by name, for the copy and the hero.
const lateNights = (l: UkLocation) => WEEKDAY_ORDER.filter((d) => {
  const s = slot(l, d.key);
  return s && closeMins(s.close) >= LATE;
}).length;
const lateSample = [...lateBranches].sort((a, b) => lateNights(b) - lateNights(a) || a.branch.localeCompare(b.branch)).slice(0, 4);

// The date the branch hours were last checked, read from the most common hoursSource note.
const checkedOn = mode(list.map((l) => l.hoursSource.match(/\d{1,2} [A-Z][a-z]{2} \d{4}/)?.[0] ?? '').filter(Boolean)).value;

// The one breakfast branch on the site (Gatwick airside) is not in the listed set, so read it from all branches.
const breakfast = UK_LOCATIONS.find((l) => l.isBreakfastBranch);
const breakfastOpen = breakfast ? mode(WEEKDAY_ORDER.map((d) => breakfast.weeklyHours[d.key]?.open ?? '').filter(Boolean)).value : '';

export const HOURS_STATS = {
  total,
  checkedOn,
  commonOpen: allOpen.value,
  /** Share of all listed opening slots that use the most common opening time. */
  commonOpenShare: allSlots.length ? allOpen.count / allSlots.length : 0,
  weekdayCloses,
  lateCount: lateBranches.length,
  lateSomeNights: lateBranches.length - lateEveryOpenDay.length,
  lateSample,
  latestClose: allSlots.map((s) => s.close).reduce((a, b) => (closeMins(b) > closeMins(a) ? b : a), allSlots[0]?.close ?? ''),
  earlyOpeners,
  earliestOpen: allSlots.map((s) => s.open).reduce((a, b) => (toMins(b) < toMins(a) ? b : a), allSlots[0]?.open ?? ''),
  gapBranches,
  satNoon: list.filter((l) => l.weeklyHours.sat?.open === '12:00').length,
  sunEarly: sunCloses.filter((c) => closeMins(c) <= SUNDAY_EARLY).length,
  sunMinClose: sunCloses.reduce((a, b) => (closeMins(b) < closeMins(a) ? b : a), sunCloses[0] ?? ''),
  sunMaxClose: sunCloses.reduce((a, b) => (closeMins(b) > closeMins(a) ? b : a), sunCloses[0] ?? ''),
  sunSameOpen,
  sunMostVaried: DAY_STATS.every((d) => d.distinctCloses <= sun.distinctCloses),
  breakfast,
  breakfastOpen,
  day,
};

/** "1 branch" or "3 branches". */
export const branches = (n: number) => `${n} ${n === 1 ? 'branch' : 'branches'}`;
/** "A and B", "A, B and C". */
export const andList = (items: string[]) =>
  items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
