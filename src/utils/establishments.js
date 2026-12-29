import establishmentsData from '../data/establishments.json';
import { CLASSIFICATION_KEYS, getLabel, GOVERNORATES } from '../constants/categories';
import { LANGUAGES } from '../i18n';

/** Lower-cases text and unifies Arabic letter variants, so searches are forgiving. */
export function normalizeText(text) {
  return String(text ?? '')
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي');
}

function buildSearchText(establishment) {
  const { nameEn, nameAr, investor, street, city, licenceNumber, governorate } = establishment;
  const fields = [
    nameEn,
    nameAr,
    investor,
    street,
    city,
    licenceNumber,
    GOVERNORATES[governorate].label.en,
    GOVERNORATES[governorate].label.ar,
  ];
  return normalizeText(fields.join(' '));
}

/** Every establishment, in the order of the original paper registry. */
export const ESTABLISHMENTS = establishmentsData.map((establishment) => ({
  ...establishment,
  searchText: buildSearchText(establishment),
}));

export const TOTAL = ESTABLISHMENTS.length;

/** Rows without a readable date sort after the dated rows of the same year. */
const getSortableDate = ({ licenceDate, year }) => licenceDate || `${year}-99`;

const compareByDate = (a, b) => getSortableDate(a).localeCompare(getSortableDate(b));

/** Rows without a licence number sort last. */
const getSortableNumber = ({ licenceNumber }) => Number(licenceNumber) || Infinity;

const compareNumbers = (a, b) => (a === b ? 0 : a - b);

/**
 * Governorates A to Z by name in the reader's language, oldest licence first within each.
 * Establishments with no known governorate come last.
 */
function compareByGovernorate(a, b, lang) {
  const isUnknown = (establishment) => establishment.governorate === 'unspecified';
  if (isUnknown(a) !== isUnknown(b)) return isUnknown(a) ? 1 : -1;
  const byName = getLabel('governorate', a.governorate, lang).localeCompare(
    getLabel('governorate', b.governorate, lang),
    lang,
  );
  return byName || compareByDate(a, b);
}

/**
 * `label` is a key of the interface texts in src/i18n.js.
 * `compare(a, b, lang)`: names sort by the name shown in that language.
 */
export const SORT_OPTIONS = {
  oldest: { label: 'sortOldest', compare: compareByDate },
  newest: { label: 'sortNewest', compare: (a, b) => compareByDate(b, a) },
  name: {
    label: 'sortName',
    compare: (a, b, lang) =>
      lang === 'ar' ? a.nameAr.localeCompare(b.nameAr, 'ar') : a.nameEn.localeCompare(b.nameEn),
  },
  classification: {
    label: 'sortClassification',
    compare: (a, b) =>
      CLASSIFICATION_KEYS.indexOf(a.classification) - CLASSIFICATION_KEYS.indexOf(b.classification),
  },
  governorate: { label: 'sortGovernorate', compare: compareByGovernorate },
  licenceNumber: {
    label: 'sortLicenceNumber',
    compare: (a, b) => compareNumbers(getSortableNumber(a), getSortableNumber(b)),
  },
};

export function sortEstablishments(establishments, sortKey, lang = 'en') {
  const { compare } = SORT_OPTIONS[sortKey];
  return [...establishments].sort((a, b) => compare(a, b, lang));
}

/** The establishment's name in the given language. */
export const getName = (establishment, lang) =>
  lang === 'ar' ? establishment.nameAr || establishment.nameEn : establishment.nameEn;

/** The name in the other language, shown smaller under the main one. */
export const getOtherName = (establishment, lang) =>
  lang === 'ar' ? establishment.nameEn : establishment.nameAr;

/** Formats "2008-07-07" as "7 Jul 2008" (or "7 تموز 2008"). Returns null when the date is missing. */
export function formatDate(isoDate, lang = 'en') {
  if (!isoDate) return null;
  // Noon avoids the date shifting a day in time zones behind UTC.
  return new Date(`${isoDate}T12:00`).toLocaleDateString(LANGUAGES[lang].dateLocale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/** Joins street and city, skipping "العام" ("general"), which the registry uses as a blank. */
export function formatAddress({ street, city }) {
  return [street, city].filter((part) => part && part !== 'العام').join('، ');
}
