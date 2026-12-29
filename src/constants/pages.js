import pagesData from '../data/pages.json';

/**
 * The pages of the site. The content lives in src/data/pages.json.
 * Keyed here by path, the part of the URL after the language (/en/years → '/years').
 *
 * sections    the views shown on the page (ids from views.json)
 * bannerCard  how a subpage is shown on the overview's banner, or null
 */
export const PAGES = Object.fromEntries(pagesData.pages.map((page) => [page.path, page]));

export const HOME_PATH = '/';

/** The page that shows a view, e.g. 'years' → '/years'. */
export function getPageForView(view) {
  return Object.keys(PAGES).find((path) => PAGES[path].sections.includes(view)) ?? HOME_PATH;
}
