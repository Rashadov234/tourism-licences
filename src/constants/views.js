import {
  CLASSIFICATION_KEYS,
  GOVERNORATE_KEYS,
  GROUP_KEYS,
  LEGIBILITY_KEYS,
  YEARS,
} from './categories';

export const DEFAULT_VIEW = 'all';

/**
 * The six views, in navigation order. The key is also the URL hash (#map, #years…).
 *
 * dimension  the field this view groups and filters by (none for Reception)
 * values     every value of that dimension, in display order
 */
export const VIEWS = {
  all: {
    name: 'Reception',
    title: 'Reception',
    description:
      'One building, 137 windows, oldest licence at the top left. Click a figure to see which windows it means.',
  },
  map: {
    name: 'Where',
    title: 'Where are they?',
    description:
      'Mount Lebanon holds 68, more than all the other governorates together. Two groups wait at sea: Beirut’s 24, too many for its small patch, and 14 whose address does not say where they are.',
    dimension: 'governorate',
    values: GOVERNORATE_KEYS,
  },
  years: {
    name: 'When',
    title: 'Licences year by year',
    description:
      'Each tower is a year, each floor a licence. 2007 and 2009 tie for tallest with 15. 2003 and 2004 had two each.',
    dimension: 'year',
    values: YEARS,
  },
  grades: {
    name: 'Stars',
    title: 'By classification',
    description:
      'Click a floor and the lift goes there. Stars are mostly for hotels; the pool deck below ground has four grades, used mainly for pools.',
    dimension: 'classification',
    values: CLASSIFICATION_KEYS,
  },
  types: {
    name: 'Type',
    title: 'By type',
    description:
      '113 of the 137 are hotels, counting deluxe and historic ones. The three others are a hostel, a ski school and a restaurant with a dance hall.',
    dimension: 'group',
    values: GROUP_KEYS,
  },
  scan: {
    name: 'Legibility',
    title: 'How readable was the paper?',
    description:
      'The registry came as a scan. Here it is as lines on a page, in the original order. Broken lines were harder to read; dashed red ones barely legible.',
    dimension: 'legibility',
    values: LEGIBILITY_KEYS,
  },
};

export const VIEW_KEYS = Object.keys(VIEWS);

/** Views that have a section of their own on the page, instead of a tab. */
export const SECTION_VIEW_KEYS = ['map', 'grades'];

/** Views reached through the tabs of the main stage. */
export const TAB_VIEW_KEYS = VIEW_KEYS.filter((key) => !SECTION_VIEW_KEYS.includes(key));

/** The view that shows a given dimension, e.g. 'year' → 'years'. */
export function getViewForDimension(dimension) {
  return VIEW_KEYS.find((key) => VIEWS[key].dimension === dimension);
}
