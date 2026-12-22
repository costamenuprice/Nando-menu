import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';

// The sitemap is written after the pages, so a page whose built HTML says noindex
// (for example a branch page without its researched article yet) is left out.
const isNoindex = (page) => {
  try {
    const path = new URL(page).pathname.replace(/^\/|\/$/g, '');
    const html = readFileSync(new URL(`./dist/${path ? path + '/' : ''}index.html`, import.meta.url), 'utf8');
    return /<meta name="robots" content="noindex/.test(html);
  } catch {
    return false;
  }
};

export default defineConfig({
  site: 'https://nandomenu.co.uk',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // Keep redirect stubs and the error page out of Google's index list
      filter: (page) =>
        !page.includes('/uk-locations/') && !page.includes('/404') && !page.includes('/nandos-calorie-calculator/') &&
        !page.includes('/summer-grains/') && !page.includes('/peri-plant-strips-extra/') &&
        !page.includes('/nandos-opening-hours/') && !isNoindex(page),
    }),
  ],
  // Old URLs kept working after a rename (static meta-refresh pages with a canonical to the new URL)
  redirects: {
    '/nandos-opening-hours/': '/hours/',
    '/nandos-calorie-calculator/': '/nutrition-calculator/',
    '/sides-menu/summer-grains/': '/sides-menu/hearty-grains/',
    '/sauces/peri-plant-strips-extra/': '/sauces/peri-plant-fillet-extra/',
  },
  build: {
    format: 'directory',
    // Put each page's CSS inside the HTML, so no stylesheet request blocks the first paint on mobile.
    inlineStylesheets: 'always',
  },
});
