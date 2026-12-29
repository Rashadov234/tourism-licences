/**
 * Ready-made combinations of a view and filters.
 * Clicking one opens `view` with only `filters` switched on.
 */

/** The four cards at the top of the page. */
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
  {
    title: 'Ten rows hard to read',
    caption: 'Marks of a paper registry',
    color: 'var(--red)',
    view: 'scan',
    filters: { legibility: ['low'] },
  },
];

/** The key figures listed beside the Reception view. */
export const KEY_FIGURES = [
  { value: '137', caption: 'establishments, 2000 to 2019', view: 'all', filters: {} },
  {
    value: '113',
    caption: 'hotels, plus 17 pools and chalets',
    view: 'types',
    filters: { group: ['hotel'] },
  },
  {
    value: '2007, 2009',
    caption: 'peak years, 15 licences each',
    view: 'years',
    filters: { year: [2007, 2009] },
  },
  {
    value: '68',
    caption: 'in Mount Lebanon, 50%',
    view: 'map',
    filters: { governorate: ['mount-lebanon'] },
  },
  {
    value: '16',
    caption: 'five-star, plus 4 deluxe hotels',
    view: 'grades',
    filters: { classification: ['5-star'] },
  },
  {
    value: '10',
    caption: 'rows hard to read in the original',
    view: 'scan',
    filters: { legibility: ['low'] },
  },
];
