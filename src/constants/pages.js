/**
 * The pages of the site. The key is the URL path after the language (/en/years → '/years').
 *
 * title    { en, ar }
 * views    the views shown on the page, as sections (keys of VIEWS in views.js)
 * card     how a subpage is shown on the overview's banner; --card-color is its accent
 */
export const PAGES = {
  '/': {
    title: { en: 'Lebanon tourism licences', ar: 'رخص السياحة في لبنان' },
    views: ['map', 'grades', 'types'],
  },
  '/years': {
    title: { en: 'Licences by year', ar: 'الرخص حسب السنة' },
    views: ['years'],
    card: {
      caption: {
        en: '15 licences each in 2007 and 2009, the two tallest years',
        ar: '15 رخصة في كل من 2007 و2009، أعلى سنتين',
      },
      color: 'var(--orange)',
    },
  },
  '/registry': {
    title: { en: 'The full registry', ar: 'السجل الكامل' },
    views: [],
    card: {
      caption: {
        en: 'All 137 establishments, to search and sort',
        ar: 'جميع المنشآت الـ137، للبحث والفرز',
      },
      color: 'var(--purple)',
    },
  },
};

export const HOME_PATH = '/';

/** The page that shows a view, e.g. 'years' → '/years'. */
export function getPageForView(view) {
  return Object.keys(PAGES).find((path) => PAGES[path].views.includes(view)) ?? HOME_PATH;
}
