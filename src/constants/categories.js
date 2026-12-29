/**
 * The five dimensions the registry can be filtered by.
 * Each key is also the name of the field on an establishment object
 * (see src/data/establishments.json).
 */

/**
 * Type groups. The colour is used for the windows in every scene.
 * `mobileLabel` is the short name used on the type chart when it is narrow.
 */
export const GROUPS = {
  hotel: { label: 'Hotels', mobileLabel: 'Hotels', color: '#0c9fc1' },
  'pool-chalet': { label: 'Pools and chalets', mobileLabel: 'Pools', color: '#1e3a5f' },
  resort: { label: 'Resorts', mobileLabel: 'Resorts', color: '#f59e0b' },
  other: { label: 'Other', mobileLabel: 'Other', color: '#9a89cf' },
};

/** `mobileLabel` is the short name used on the map on small screens. */
export const GOVERNORATES = {
  'mount-lebanon': { label: 'Mount Lebanon', mobileLabel: 'Mount Lebanon' },
  beirut: { label: 'Beirut', mobileLabel: 'Beirut' },
  north: { label: 'North Lebanon', mobileLabel: 'North' },
  south: { label: 'South Lebanon', mobileLabel: 'South' },
  bekaa: { label: 'Bekaa', mobileLabel: 'Bekaa' },
  unspecified: { label: 'Not determined', mobileLabel: 'Not determined' },
};

/**
 * Official grades, listed from the top floor of the "Stars" scene to the bottom.
 * `floorSign` is what the lift displays when it stops there.
 */
export const CLASSIFICATIONS = {
  international: { label: 'International deluxe', mobileLabel: 'Deluxe', floorSign: 'D' },
  '5-star': { label: '5 stars', mobileLabel: '5 stars', floorSign: '5' },
  '4-star': { label: '4 stars', mobileLabel: '4 stars', floorSign: '4' },
  '3-star': { label: '3 stars', mobileLabel: '3 stars', floorSign: '3' },
  '2-star': { label: '2 stars', mobileLabel: '2 stars', floorSign: '2' },
  '1-star': { label: '1 star', mobileLabel: '1 star', floorSign: '1' },
  historic: { label: 'Historic hotel', mobileLabel: 'Historic', floorSign: 'H' },
  unclassified: { label: 'Not classified', mobileLabel: 'No class', floorSign: 'G' },
  'grade-1': { label: 'First grade', mobileLabel: '1st grade', floorSign: 'P1' },
  'grade-2': { label: 'Second grade', mobileLabel: '2nd grade', floorSign: 'P2' },
  'grade-3': { label: 'Third grade', mobileLabel: '3rd grade', floorSign: 'P3' },
  'grade-4': { label: 'Fourth grade', mobileLabel: '4th grade', floorSign: 'P4' },
};

/** `label` is used on filter chips, `shortLabel` everywhere else. */
export const LEGIBILITY = {
  high: { label: 'High legibility', shortLabel: 'High' },
  medium: { label: 'Medium legibility', shortLabel: 'Medium' },
  low: { label: 'Low legibility', shortLabel: 'Low' },
};

const FIRST_YEAR = 2000;
const LAST_YEAR = 2019;

export const YEARS = Array.from(
  { length: LAST_YEAR - FIRST_YEAR + 1 },
  (_, index) => FIRST_YEAR + index,
);

export const GROUP_KEYS = Object.keys(GROUPS);
export const GOVERNORATE_KEYS = Object.keys(GOVERNORATES);
export const CLASSIFICATION_KEYS = Object.keys(CLASSIFICATIONS);
export const LEGIBILITY_KEYS = Object.keys(LEGIBILITY);

const CATEGORIES_BY_DIMENSION = {
  governorate: GOVERNORATES,
  group: GROUPS,
  classification: CLASSIFICATIONS,
  legibility: LEGIBILITY,
};

/** Readable label for any filter value, e.g. ('governorate', 'north') → "North Lebanon". */
export function getLabel(dimension, value) {
  return dimension === 'year' ? String(value) : CATEGORIES_BY_DIMENSION[dimension][value].label;
}
