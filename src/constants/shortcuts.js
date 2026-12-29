/**
 * Ready-made combinations of a view and filters.
 * Clicking one opens `view` with only `filters` switched on.
 */

/** The cards at the top of the page. */
export const STORIES = [
  {
    title: 'Beirut is packed',
    caption: '24 licences, too many to fit on its patch of the map',
    color: 'var(--green)',
    view: 'map',
    filters: { governorate: ['beirut'] },
  },
  {
    title: 'Beirut takes the stars',
    caption: '9 of the 16 five-star licences',
    color: 'var(--purple)',
    view: 'grades',
    filters: { classification: ['5-star'], governorate: ['beirut'] },
  },
  {
    title: 'Two tallest years',
    caption: '15 licences each in 2007 and 2009, 4 in 2019',
    color: 'var(--orange)',
    view: 'years',
    filters: { year: [2007, 2009] },
  },
];

