/**
 * The pages of the site. The key is the URL path.
 *
 * views    the views shown on the page, as sections (keys of VIEWS in views.js)
 * card     how a subpage is shown on the overview's banner; --card-color is its accent
 */
export const PAGES = {
  '/': { title: 'Lebanon tourism licences', views: ['map', 'grades', 'types'] },
  '/years': {
    title: 'Licences by year',
    views: ['years'],
    card: {
      caption: '15 licences each in 2007 and 2009, the two tallest years',
      action: 'See the chart',
      color: 'var(--orange)',
    },
  },
  '/registry': {
    title: 'The full registry',
    views: [],
    card: {
      caption: 'All 137 establishments, to search and sort',
      action: 'Open the registry',
      color: 'var(--purple)',
    },
  },
};

export const HOME_PATH = '/';

/** The page that shows a view, e.g. 'years' → '/years'. */
export function getPageForView(view) {
  return Object.keys(PAGES).find((path) => PAGES[path].views.includes(view)) ?? HOME_PATH;
}
