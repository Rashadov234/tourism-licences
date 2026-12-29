import {
  CLASSIFICATION_KEYS,
  GOVERNORATE_KEYS,
  GROUP_KEYS,
  YEARS,
} from './categories';

/**
 * The views, in page order. Each has a section of its own; the key is also the
 * section's id, so #map or #years links straight to it.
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
  years: {
    name: 'Licences by year',
    title: 'Licences by year',
    description:
      'Each column is a year, each square a licence. 2007 and 2009 tie for tallest with 15. 2003 and 2004 had two each.',
    dimension: 'year',
    values: YEARS,
  },
  map: {
    name: 'Where',
    title: 'Where are they?',
    description:
      'Mount Lebanon holds 68, more than all the other governorates together. Two groups wait at sea: Beirut’s 24, too many for its small patch, and 14 whose address does not say where they are.',
    dimension: 'governorate',
    values: GOVERNORATE_KEYS,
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
      'Each square is one licence, stacked five to a column. 113 of the 137 are hotels, counting deluxe and historic ones. The three others are a hostel, a ski school and a restaurant with a dance hall.',
    dimension: 'group',
    values: GROUP_KEYS,
  },
};

export const VIEW_KEYS = Object.keys(VIEWS);

/** The view that shows a given dimension, e.g. 'year' → 'years', or undefined if none does. */
export function getViewForDimension(dimension) {
  return VIEW_KEYS.find((key) => VIEWS[key].dimension === dimension);
}
