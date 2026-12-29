/**
 * The pages of the site, in menu order. The key is the URL path.
 *
 * views  the views shown on the page, as sections (keys of VIEWS in views.js)
 */
export const PAGES = {
  '/': { name: 'Overview', title: 'Lebanon tourism licences', views: ['map', 'grades', 'types'] },
  '/years': { name: 'Licences by year', title: 'Licences by year', views: ['years'] },
  '/registry': { name: 'Registry', title: 'The full registry', views: [] },
};

export const HOME_PATH = '/';

/** The page that shows a view, e.g. 'years' → '/years'. */
export function getPageForView(view) {
  return Object.keys(PAGES).find((path) => PAGES[path].views.includes(view)) ?? HOME_PATH;
}
