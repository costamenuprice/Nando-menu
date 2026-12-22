# Nando's Menu UK: project map

Unofficial, independent guide to Nando's UK menu prices, calories, allergens and branches. **Not affiliated with Nando's.** Astro 5 static site (`trailingSlash: always`, @astrojs/sitemap). The owner writes in Hinglish, so reply in Hinglish.

## Commands
- `npm run dev`: dev server, port 4321 (`.claude/launch.json` → "astro-dev"; it falls back to 4322 if 4321 is busy)
- `npm run build`: builds about 691 pages into `dist/`
- `npm run check`: runs after a build and checks broken links, SEO, banned claims and JSON-LD (`scripts/`). `node scripts/seo-types.mjs` gives an SEO summary per page type.
- `node scripts/make-icons.mjs`: rebuilds the site icons and logo from `public/favicon.svg` (original chilli mark, not Nando's own logo): favicon.ico, apple-touch-icon, icon-192/512, maskable icon, logo-512.png (schema logo), logo.svg/png and site.webmanifest. The header, mobile menu and footer use the same mark through `components/BrandMark.astro`, and the wordmark always reads "Nando's Menu".
- `npx tsx scripts/make-featured.ts`: rebuilds the 1200×630 featured/OG images (under 100 KB each) in `public/images/featured/` and their alt text in `src/data/featured.json`; pages pass it to BaseLayout as `featured`.

`npm run check` reports some things that are expected:
- `MISSING /locations/${nb.s}/` and `${pt.s}`: these come from client-side template strings, not real broken links.
- 10 home images have an empty alt on purpose, because they are decorative.
- `/uk-locations/`, `/nandos-calorie-calculator/` and `/nandos-opening-hours/` (redirects; the hours page moved to `/hours/` on 2026-12-18 at the owner's request) and `/404.html` are noindex, with no h1, description or JSON-LD. Redirects for renamed URLs go in `redirects` in `astro.config.mjs`; also add them to the sitemap filter there.

## Where things live (grep, don't read whole files)
| File | What |
|---|---|
| `src/data/menu.ts` (~2,700 lines) | `MENU_CATEGORIES` ~L57, `RAW_MENU_ITEMS` L192–2330 (every dish: price, kcal, macros, allergens), `SIDE_LARGE_DATA`, `WINE_SIZES`, `CUSTOM_SIZES` ~L2381, `TOP_10_META` ~L2500 (internal ordering only; the /top-10/ page and "UK Top 10" badges were removed on 2026-12-05), `MENU_ITEMS` and helpers L2600+ |
| `src/data/site.ts` | `SITE_INFO` (brand, domain, disclaimer), `HEADER_NAV`, `FOOTER_*`, `LEGAL_LINKS`, `HEAT_LEVELS`, `HOMEPAGE_FAQS` |
| `src/data/guides.ts` | breakfast (`BREAKFAST_ITEMS`, `BREAKFAST_MORE`; source: official Gatwick breakfast menu PDF printed 16 June 2026, `BREAKFAST_MENU_SOURCE`), festive, `SECRET_MENU_HACKS`, `ALLERGEN_ROWS`, `CALC_EXTRA_MACROS`, `HALAL_REGIONS` (13 branches) |
| `src/data/locations.ts` and `locations.json` | `UK_LOCATIONS`, hours, `getNearbyLocations`; halal flag comes from `HALAL_REGIONS` postcodes |
| `src/data/categoryTools.ts` | category table metrics (protein, £ value, allergen meta) |
| `src/data/category-copy/` | ~700 word copy for each category page (hero intros, guide rows, tips, FAQs, conclusion); rendered by `components/CategoryGuide.astro`, zigzag styles in `styles/guide.css` (shared with the home guide) |
| `src/data/guide-copy/` | gluten free, takeaway, secret menu, allergen, halal, spice levels, breakfast and festive guide copy (question-style headings) (`CategoryCopy` shape), rendered by CategoryGuide under a shared `components/GuideHero.astro` hero; secret menu hack totals are added up live from `SECRET_MENU_HACKS` item ids |
| `src/components/RevealScript.astro` | scroll reveal fallback (observer + 4s safety timer) for browsers without `view()`; use it on any page with `data-reveal` |
| `src/data/calculatorCopy.ts` | ~1,500 word nutrition calculator copy (same `CategoryCopy` shape), rendered by CategoryGuide with `variant="cat-guide--calc"` |
| `src/styles/reveal.css`, `home-guide.css` | scroll reveal (`data-reveal`, CSS scroll-driven with observer fallback); home-only guide look |
| `src/lib/assistant.ts`, `src/pages/assistant.json.ts`, `components/MenuHelper.astro` | Menu Buddy ("Ask Menu Buddy" chat button, bottom right on every page; Back to top sits above it): rule-based answers only from site data, no AI model or API key, never invents. Pushes `menu_helper_query` events (mh_query, mh_intent, mh_answered) to dataLayer/gtag; GA4 is not installed yet. Test with `npx tsx scripts/test-assistant.mts` after a build. Owner guide: `MENU-HELPER-GUIDE.md` |
| `src/data/legal-copy.ts` | copy for the 5 legal pages (privacy, terms, DMCA, disclaimer, credits; 600 to 800 words each, same sentence rules), rendered by `pages/[legal].astro`. Privacy policy says the site loads Google Tag Manager (GTM-57DZM3L4, added 2026-12-16) and may run Google Analytics, with no adverts. Before GA4 or AdSense tags are published in GTM, add a cookie consent banner (UK GDPR/PECR) and list the cookies and opt out links |
| `src/data/info-copy.ts`, `components/InfoPage.astro` | copy for About (`about-nandos-menu-uk.astro`) and Contact (`contact-us.astro`), 600 to 800 words each, same sentence rules as legal copy; dish, category and branch counts are live from data |
| `src/components/HeroSpin.astro` | hero visual on every category page (owner request 2026-12-10): up to 8 dish photos rotate on their own every 3.2s, no dish names shown, and the hero background colour changes per photo (`cat-hero2--spin`, `--spin`). Drinks use their own colours and leave out Bottomless Coca-Cola (open question) and alcohol. Photos have wooden backgrounds, so they sit in a round frame. Guide pages (GuideHero) and home don't use it yet |
| `src/data/item-copy/` (`types.ts`, `index.ts`, one file per category), `components/ItemGuide.astro` | dish page copy (owner rules 2026-12-10): about 600 words; intro is one paragraph in the dish hero with no heading; 6 to 9 dish-focused H2s of 50 to 60 words each (no commas, colons or quotes in headings); 3 to 5 FAQs (FAQPage JSON-LD); 10 to 15 word sentences, no dashes, no keyword stuffing; one home link per dish with a different anchor each time. Dishes with thin data (kids drinks, desserts, dips and extras, drinks) use 5 H2s (400 word minimum). Check with `npx tsx scripts/check-item-copy.mts` (also catches repeated sentences across dishes and the price, kcal and name counts; one-word names may appear up to 5 times; bracket notes like "(300ml)" are ignored in the name). Owner approved the rollout on 2026-12-10, and all 149 dishes are done: chicken, burgers, salads, platters, veggie, kids, snacks, starters, sides, desserts, dips (`/sauces/`), drinks and alcohol. Unconfirmed items (snack menu, bottomless drinks, alcohol, NI and Scotland items and the others listed under Content rules) say so on the page |
| `src/data/location-copy.ts` | branch page copy for all 495 branches (owner request 2026-12-10: about 600 words each, same writing rules as dish copy). It is generated at build time from each branch's own data (hours, postcode, phone, town, nearby branches and miles, halal flag, nation), and no facts are invented. A sentence is never reused on two branches: `fit()` picks variants and swaps in the branch name or a postcode form. Intro shows in the branch hero; 8 H2s and 4 FAQs (FAQPage JSON-LD) render through `ItemGuide` in `locations/[slug].astro`. Check with `npx tsx scripts/check-location-copy.mts` (must say problems: 0). The `/locations/` hub has its own ~600 word guide in `src/data/locations-hub-copy.ts` (8 H2s, 5 FAQs, every number live from the branch list), checked by the same script |
| `src/data/location-articles.ts` | researched branch articles (owner's local SEO prompt, 2026-12-11): H1 "Nando's X | Address, Opening Times and Directions", 48 to 50 word intro, 10 H2s of 50 to 55 words, 3 FAQs of 50 to 55 words, keyword 1 to 2 times in body, only facts from listed sources (Step 4 heading swaps when a fact can't be confirmed). A branch listed here replaces its generated copy. Section order is fixed (0 address, 1 delivery, 2 walking, 3 bus, 4 driving, 5 parking, 6 halal, 7 hours, 8 contact, 9 nearby) because `locations/[slug].astro` places them between features via `partOrder` and ItemGuide's `only`/`startNum`/`showFaq`/`showSections`. Articles live in batch files `src/data/location-articles/batch-0.ts` to `batch-6.ts` (merged at the end of location-articles.ts; branch data lists for writers in `scripts/article-batches/`). Rollout stopped on 2026-12-11 at the owner's request: 295 branches have an article, and the rest keep generated copy. Entries that failed the checker are listed in `SKIPPED_ARTICLES` (removing a slug there brings its article back once it passes). Birmingham Star City shows closed every day in the data: owner to confirm. Checked by `check-location-copy.mts` |
| `src/data/opening-hours.ts`, `src/data/guide-copy/openingHours.ts`, `pages/hours.astro` | Opening hours guide (2026-12-18): every figure (most common times per day, late closers, Sunday early closers, gaps) is worked out from the weekly hours of the `/locations/` listed branches, so nothing is typed in. Branch hours finder (search, day picker that starts on today's UK weekday, 11pm filter) links each branch page. Holiday hours are not in the data: copy only says Nando's sets them per branch and to check the branch page. Hero uses GuideHero's `lines` prop (text ticket instead of dishes). Copy follows the guide sentence rules |
| `src/data/value.ts` | `formatGbp`, `REGULAR_SIDE_PRICE`, `getMealSavings` (dish-page "Meal deal check" box) |
| `src/layouts/BaseLayout.astro` | head, meta description (trimmed to 160 characters), JSON-LD breadcrumbs, noindex |
| `src/components/` | SiteHeader, SiteFooter, MenuCard, NutritionModal, QuickSearchModal, FaqAccordion, PeriMeter |

Pages (`src/pages/`):
- `index.astro`: home; menu grid with sort and filter
- `[category].astro`: category pages
- `[category]/[slug].astro`: dish pages. A blog-style dish article (8 H2s + 5 FAQs, pilot on `half-chicken`) was tried on 2026-12-10 and removed: the owner said it read like a blog and was not about the item. Backup in `D:\Nandos Menu Backup\item-copy-pilot-2026-12-10\`. The replacement is the dish-focused copy in `src/data/item-copy/` (see the table above)
- `locations.astro` and `locations/[slug].astro`: branch finder and branch pages
- `is-nandos-halal.astro`
- `nandos-nutrition.astro`: Nando's Nutrition: Meal Finder (1 main + up to 2 regular sides ≤ £4.25, uses "with sides" meal prices) and a sortable nutrition table
- calculator, allergen, gluten-free, breakfast, festive, takeaway, secret menu, spice levels and opening hours (`hours.astro`) guides (the PDF/printable menu and delivery prices pages were removed on 2026-12-04; don't re-add them)
- No blog and no Top 10 page: `/blog/` (4 posts) and `/top-10/` were removed on 2026-12-05 at the owner's request (backups in `D:\Nandos Menu Backup\`). Don't re-add them.
- `[legal].astro`: privacy, terms, DMCA, disclaimer, credits

## Colours
- Use tokens from `src/styles/tokens.css` (brand red `--brand-peri`, `--accent-amber`, `--bg-charcoal`, ink scale, `--ok` greens), not raw hex. `--ui-*` are aliases kept for older styles.
- Maps use OpenStreetMap tiles (CARTO tiles showed "API key required").

## Content rules (owner's standing instructions)
- No filler, marketing fluff or unverifiable claims: "most ordered", "best seller", "Britain's #1", "real-time", "verified".
- Never invent menu items or prices. If a fact can't be confirmed, leave it out and tell the owner.
- Keep a feature only if it adds value. Remove duplicate tools, trivia, guessed numbers, and blocks repeated unchanged on hundreds of pages.
- **Halal:**
  - The site lists 13 branches, but Nando's official list has more than 100. Never write "only 13 halal".
  - Never claim HFA certification.
  - Point readers to nandos.co.uk/halal.
- No SMS virtual queue or table-booking claims, and no standalone "best value" page. Both were removed on purpose.
- Price basis: a standard non-London branch. On 2026-12-04 prices and kcal were checked against Nando's own order menu (Manchester Printworks, collection) from the owner's screen recording; "From" prices = the dish on its own. Not on that menu and still unverified: "with 1/2 sides" combo prices, Large side prices, bottomless drinks, alcohol, and dishes it did not list (snack menu, Spiced Chickpea range, Cheesy Chickle, Super Caesar Wrap, Mushroom & Halloumi Pitta, Warm Chocolate Pud, Vanilla/Chocolate/Coconut Gelado, Churrasco PERinaise, Cheddar, Grilled Mushroom, Fanta Wings, 3 Extra Saucy Wings). Keep these dishes: the owner says other branches still sell them (2026-12-04), so don't remove them just because one branch's menu doesn't list them.
- nandos.co.uk blocks automated fetches (403). Don't try to bypass it.
- Open question for the owner (2026-12-05): the June 2026 Gatwick menu says Bottomless Coca-Cola Classic is no longer offered (HFSS laws), but the site still lists "Bottomless Coca-Cola". Not changed yet.

## Working tips
- Read large files with Grep or line offsets, not in full.
- Build once at the end of a batch of edits, then run `npm run check`.
- Only verify in the browser when asked or for visual and layout changes.
