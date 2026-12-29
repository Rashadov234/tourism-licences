import establishmentsData from '../data/establishments.json';
import { CLASSIFICATION_KEYS, GOVERNORATES } from '../constants/categories';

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
    GOVERNORATES[governorate].label,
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

export const SORT_OPTIONS = {
  oldest: { label: 'Oldest first', compare: compareByDate },
  newest: { label: 'Newest first', compare: (a, b) => compareByDate(b, a) },
  name: { label: 'Name', compare: (a, b) => a.nameEn.localeCompare(b.nameEn) },
  classification: {
    label: 'Classification',
    compare: (a, b) =>
      CLASSIFICATION_KEYS.indexOf(a.classification) - CLASSIFICATION_KEYS.indexOf(b.classification),
  },
  licenceNumber: {
    label: 'Licence no.',
    compare: (a, b) => compareNumbers(getSortableNumber(a), getSortableNumber(b)),
  },
};

export function sortEstablishments(establishments, sortKey) {
  return [...establishments].sort(SORT_OPTIONS[sortKey].compare);
}

/** Formats "2008-07-07" as "7 Jul 2008". Returns null when the date is missing. */
export function formatDate(isoDate) {
  if (!isoDate) return null;
  // Noon avoids the date shifting a day in time zones behind UTC.
  return new Date(`${isoDate}T12:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/** Joins street and city, skipping "العام" ("general"), which the registry uses as a blank. */
export function formatAddress({ street, city }) {
  return [street, city].filter((part) => part && part !== 'العام').join('، ');
}
