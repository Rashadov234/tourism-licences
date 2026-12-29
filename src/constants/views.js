import viewsData from '../data/views.json';
import { VALUES_BY_DIMENSION } from './categories';

/**
 * The charts, each a section of its own. The content (titles, descriptions) lives in
 * src/data/views.json; the id is also the section's id, so #map or #years links to it.
 *
 * dimension  the establishment field the chart groups and filters by
 * values     every value of that dimension, in display order (added here)
 */
export const VIEWS = Object.fromEntries(
  viewsData.views.map((view) => [
    view.id,
    { ...view, values: VALUES_BY_DIMENSION[view.dimension] },
  ]),
);

export const VIEW_KEYS = Object.keys(VIEWS);

/** The view that shows a given dimension, e.g. 'year' → 'years', or undefined if none does. */
export function getViewForDimension(dimension) {
  return VIEW_KEYS.find((key) => VIEWS[key].dimension === dimension);
}
