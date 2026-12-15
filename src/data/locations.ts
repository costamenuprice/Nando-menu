import rawLocations from './locations.json';
import { HALAL_REGIONS } from './guides';

export type DayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export interface DayHoursSlot {
  open: string;
  close: string;
}

export type WeeklyHours = Record<DayKey, DayHoursSlot | null>;

export const WEEKDAY_ORDER: {
  key: DayKey;
  short: string;
  full: string;
  schemaDay: string;
  ukShort: string;
}[] = [
  { key: 'mon', short: 'Mon', full: 'Monday', schemaDay: 'https://schema.org/Monday', ukShort: 'Mon' },
  { key: 'tue', short: 'Tue', full: 'Tuesday', schemaDay: 'https://schema.org/Tuesday', ukShort: 'Tue' },
  { key: 'wed', short: 'Wed', full: 'Wednesday', schemaDay: 'https://schema.org/Wednesday', ukShort: 'Wed' },
  { key: 'thu', short: 'Thu', full: 'Thursday', schemaDay: 'https://schema.org/Thursday', ukShort: 'Thu' },
  { key: 'fri', short: 'Fri', full: 'Friday', schemaDay: 'https://schema.org/Friday', ukShort: 'Fri' },
  { key: 'sat', short: 'Sat', full: 'Saturday', schemaDay: 'https://schema.org/Saturday', ukShort: 'Sat' },
  { key: 'sun', short: 'Sun', full: 'Sunday', schemaDay: 'https://schema.org/Sunday', ukShort: 'Sun' },
];

export interface UkLocation {
  slug: string;
  name: string;
  branch: string;
  phone: string;
  phoneUk: string;
  address: string;
  city: string;
  postcode: string;
  nation: 'England' | 'Scotland' | 'Wales' | 'Northern Ireland';
  country: string;
  lat: number | null;
  lng: number | null;
  url: string;
  source: string;
  isVerifiedHalal: boolean;
  isBreakfastBranch: boolean;
  breakfastHours?: string;
  weeklyHours: WeeklyHours;
  payments: string[];
  hoursSource: string;
  temporaryNotice?: string;
}

export interface NearbyBranch {
  location: UkLocation;
  miles: number;
}

const HALAL_POSTCODES = new Set(
  HALAL_REGIONS.flatMap((grp) =>
    grp.branches.map((b) => {
      const m = b.address.match(/\b([A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2})\b/i);
      return m ? m[1].replace(/\s+/g, '').toUpperCase() : '';
    })
  ).filter(Boolean)
);

const BREAKFAST_SLUGS: Record<string, string> = {
  // Only branch with a confirmed breakfast menu (Cobham opens 11:30, so no breakfast there)
  'gatwick-south-terminal-airside': 'Opens 4:00 AM · breakfast reported around 4:55 to 10:30 AM',
};

/** Extract canonical URL slug from a restaurant URL. */
export function getLocationSlug(url: string): string {
  return String(url || '')
    .replace(/\/+$/, '')
    .split('/')
    .pop() || '';
}

function normalizePostcode(pc: string): string {
  return String(pc || '').replace(/\s+/g, '').toUpperCase();
}

const EMPTY_WEEKLY_HOURS: WeeklyHours = {
  mon: null,
  tue: null,
  wed: null,
  thu: null,
  fri: null,
  sat: null,
  sun: null,
};

function sanitizeWeeklyHours(raw: unknown): WeeklyHours {
  if (!raw || typeof raw !== 'object') return { ...EMPTY_WEEKLY_HOURS };
  const rec = raw as Record<string, unknown>;
  const out: WeeklyHours = { ...EMPTY_WEEKLY_HOURS };
  for (const d of WEEKDAY_ORDER) {
    const slot = rec[d.key] as Record<string, unknown> | null | undefined;
    if (slot && typeof slot.open === 'string' && typeof slot.close === 'string') {
      out[d.key] = { open: slot.open, close: slot.close };
    }
  }
  return out;
}

export function formatHoursRange(slot: DayHoursSlot | null | undefined): string {
  if (!slot) return 'Check Official Page';
  return `${slot.open} to ${slot.close}`;
}

export function getSchemaOpeningHours(weeklyHours: WeeklyHours) {
  return WEEKDAY_ORDER.filter((d) => Boolean(weeklyHours[d.key])).map((d) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: d.schemaDay,
    opens: weeklyHours[d.key]!.open,
    closes: weeklyHours[d.key]!.close,
  }));
}

export const UK_LOCATIONS: UkLocation[] = (rawLocations.locations as Array<Record<string, unknown>>).map((row) => {
  const url = String(row.url || '');
  const slug = getLocationSlug(url);
  const postcode = String(row.postcode || '');
  const breakfastHours = BREAKFAST_SLUGS[slug];
  const paymentsRaw = Array.isArray(row.payments) ? row.payments.map(String) : ['Cash', 'Debit Cards', 'Credit Cards'];
  return {
    slug,
    name: String(row.name || ''),
    branch: String(row.branch || ''),
    phone: String(row.phone || ''),
    phoneUk: String(row.phoneUk || ''),
    address: String(row.address || ''),
    city: String(row.city || ''),
    postcode,
    nation: (row.nation as UkLocation['nation']) || 'England',
    country: String(row.country || 'GB'),
    lat: typeof row.lat === 'number' ? row.lat : null,
    lng: typeof row.lng === 'number' ? row.lng : null,
    url,
    source: String(row.source || ''),
    isVerifiedHalal: HALAL_POSTCODES.has(normalizePostcode(postcode)),
    isBreakfastBranch: Boolean(breakfastHours),
    breakfastHours,
    weeklyHours: sanitizeWeeklyHours(row.weeklyHours),
    payments: paymentsRaw,
    hoursSource: String(row.hoursSource || 'Official Nando\'s UK Schema'),
    temporaryNotice: typeof row.temporaryNotice === 'string' && row.temporaryNotice ? row.temporaryNotice : undefined,
  };
});

export const UK_LOCATION_NATIONS = rawLocations.nations as Record<string, number>;

/** Calculate great-circle distance in miles between two WGS84 points. */
export function distanceMiles(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 3958.7613;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/** Return the closest alternative UK branches for a given location. */
export function getNearbyLocations(target: UkLocation, limit = 6): NearbyBranch[] {
  if (target.lat === null || target.lng === null) return [];
  return UK_LOCATIONS.filter(
    (loc) => loc.slug !== target.slug && loc.lat !== null && loc.lng !== null
  )
    .map((loc) => ({
      location: loc,
      miles: distanceMiles(target.lat!, target.lng!, loc.lat!, loc.lng!),
    }))
    .sort((a, b) => a.miles - b.miles)
    .slice(0, limit);
}

/** Return top UK city counts for quick directory jumping. */
export function getTopCities(list: UkLocation[] = UK_LOCATIONS): { label: string; count: number }[] {
  const targets = [
    'London',
    'Birmingham',
    'Manchester',
    'Glasgow',
    'Leeds',
    'Liverpool',
    'Edinburgh',
    'Cardiff',
    'Belfast',
    'Bristol',
    'Sheffield',
    'Nottingham',
  ];
  return targets.map((city) => ({
    label: city,
    count: list.filter((l) =>
      `${l.branch} ${l.address} ${l.city}`.toLowerCase().includes(city.toLowerCase())
    ).length,
  }));
}
