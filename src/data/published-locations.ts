// Which branch pages are published (owner request 2026-12-15): only branches with a researched
// article in location-articles.ts are listed on /locations/, indexed and kept in the sitemap.
// The rest stay reachable (nearby links, Menu Buddy) but are noindex until their article is written.
import { UK_LOCATIONS } from './locations';
import { LOCATION_ARTICLES } from './location-articles';

export const isListedBranch = (slug: string) => Boolean(LOCATION_ARTICLES[slug]);
export const LISTED_LOCATIONS = UK_LOCATIONS.filter((l) => isListedBranch(l.slug));
