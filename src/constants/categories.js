import categories from '../data/categories.json';

/**
 * The categories an establishment is grouped and filtered by. The content lives in
 * src/data/categories.json; this file only builds lookups from it.
 *
 * Each dimension is also the name of a field on an establishment
 * (see src/data/establishments.json): typeGroup, governorate, classification, legibility, year.
 */

/** { id: item } from a list of items with an `id`, keeping the list's order. */
const byId = (list) => Object.fromEntries(list.map((item) => [item.id, item]));

/** Type groups. The colour is used for the windows in every chart. */
export const GROUPS = byId(categories.typeGroups);
export const GOVERNORATES = byId(categories.governorates);

/** Official grades, from the top floor of the classification chart to the bottom. */
export const CLASSIFICATIONS = byId(categories.classifications);
export const LEGIBILITY = byId(categories.legibilityLevels);

/** The detailed type of each establishment, keyed by the `type` field of the data. */
export const TYPES = byId(categories.establishmentTypes);

const { first, last } = categories.licenceYears;
export const YEARS = Array.from({ length: last - first + 1 }, (_, index) => first + index);

export const GROUP_KEYS = Object.keys(GROUPS);
export const GOVERNORATE_KEYS = Object.keys(GOVERNORATES);
export const CLASSIFICATION_KEYS = Object.keys(CLASSIFICATIONS);
export const LEGIBILITY_KEYS = Object.keys(LEGIBILITY);

const CATEGORIES_BY_DIMENSION = {
  governorate: GOVERNORATES,
  typeGroup: GROUPS,
  classification: CLASSIFICATIONS,
  legibility: LEGIBILITY,
};

/** Every value of a dimension, in display order. */
export const VALUES_BY_DIMENSION = {
  governorate: GOVERNORATE_KEYS,
  typeGroup: GROUP_KEYS,
  classification: CLASSIFICATION_KEYS,
  legibility: LEGIBILITY_KEYS,
  year: YEARS,
};

const inLang = (text, lang) => text[lang] ?? text.en;

/** Readable label for any filter value, e.g. ('governorate', 'north', 'en') → "North Lebanon". */
export function getLabel(dimension, value, lang = 'en') {
  if (dimension === 'year') return String(value);
  return inLang(CATEGORIES_BY_DIMENSION[dimension][value].label, lang);
}

/** The short label of a filter value, for narrow charts. */
export function getShortLabel(dimension, value, lang = 'en') {
  return inLang(CATEGORIES_BY_DIMENSION[dimension][value].shortLabel, lang);
}

/** The detailed type of an establishment, e.g. 'ski-school' → 'Ski school', in the given language. */
export function getTypeLabel(type, lang = 'en') {
  return TYPES[type] ? inLang(TYPES[type].label, lang) : type;
}
