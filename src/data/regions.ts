// UK regions (the nine English ITL1 regions + Scotland, Wales, Northern Ireland).
// England branches are placed by postcode area, with district overrides where an
// area crosses the Greater London or county boundary.
import type { UkLocation } from './locations';

export const UK_REGIONS = [
  { key: 'london', label: 'London' },
  { key: 'south-east', label: 'South East' },
  { key: 'south-west', label: 'South West' },
  { key: 'east', label: 'East of England' },
  { key: 'east-midlands', label: 'East Midlands' },
  { key: 'west-midlands', label: 'West Midlands' },
  { key: 'yorkshire', label: 'Yorkshire & Humber' },
  { key: 'north-west', label: 'North West' },
  { key: 'north-east', label: 'North East' },
  { key: 'scotland', label: 'Scotland' },
  { key: 'wales', label: 'Wales' },
  { key: 'northern-ireland', label: 'Northern Ireland' },
] as const;

export type RegionKey = (typeof UK_REGIONS)[number]['key'];

const AREA_REGION: Record<string, RegionKey> = {};
const put = (region: RegionKey, areas: string) => areas.split(' ').forEach((a) => (AREA_REGION[a] = region));
put('london', 'E EC N NW SE SW W WC BR CR EN HA IG RM SM TW UB KT DA');
put('south-east', 'BN CT GU HP ME MK OX PO RG RH SL SO TN');
put('south-west', 'BA BH BS DT EX GL PL SN SP TA TQ TR');
put('east', 'AL CB CM CO IP LU NR PE SG SS WD');
put('east-midlands', 'DE LE LN NG NN');
put('west-midlands', 'B CV DY HR ST TF WR WS WV SY');
put('yorkshire', 'BD DN HD HG HU HX LS S WF YO');
put('north-west', 'BB BL CA CH CW FY L LA M OL PR SK WA WN');
put('north-east', 'DH DL NE SR TS');

// Outer districts of mostly-London areas that sit outside Greater London.
const OUTSIDE_LONDON: Record<string, [RegionKey, number[]]> = {
  BR: ['south-east', [8]],
  CR: ['south-east', [3, 5, 6]],
  DA: ['south-east', [1, 2, 3, 4, 9, 10, 11, 12, 13]],
  EN: ['east', [6, 7, 8, 9, 10, 11]],
  IG: ['east', [7, 9, 10]],
  KT: ['south-east', [7, 8, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24]],
  RM: ['east', [15, 16, 17, 18, 19, 20]],
  TW: ['south-east', [15, 16, 17, 18, 19, 20]],
  UB: ['south-east', [9]],
};

export function regionOf(loc: Pick<UkLocation, 'nation' | 'postcode'>): RegionKey | null {
  if (loc.nation === 'Scotland') return 'scotland';
  if (loc.nation === 'Wales') return 'wales';
  if (loc.nation === 'Northern Ireland') return 'northern-ireland';
  const compact = (loc.postcode || '').toUpperCase().replace(/\s+/g, '');
  // Outward code = everything except the 3-character inward code (e.g. DA9 9SG -> DA9).
  const m = /^([A-Z]{1,2})(\d+)/.exec(compact.slice(0, -3));
  if (!m) return null;
  const [, area, district] = m;
  const over = OUTSIDE_LONDON[area];
  if (over && over[1].includes(Number(district))) return over[0];
  return AREA_REGION[area] ?? null;
}
