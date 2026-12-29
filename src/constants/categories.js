/**
 * The five dimensions the registry can be filtered by.
 * Each key is also the name of the field on an establishment object
 * (see src/data/establishments.json).
 */

/**
 * Every label is { en, ar }; see pick() in src/i18n.js.
 * `mobileLabel` is the short name used on a narrow chart.
 */

/** Type groups. The colour is used for the windows in every scene. */
export const GROUPS = {
  hotel: {
    label: { en: 'Hotels', ar: 'فنادق' },
    mobileLabel: { en: 'Hotels', ar: 'فنادق' },
    color: '#0c9fc1',
  },
  'pool-chalet': {
    label: { en: 'Pools and chalets', ar: 'مسابح وشاليهات' },
    mobileLabel: { en: 'Pools', ar: 'مسابح' },
    color: '#1e3a5f',
  },
  resort: {
    label: { en: 'Resorts', ar: 'منتجعات' },
    mobileLabel: { en: 'Resorts', ar: 'منتجعات' },
    color: '#f59e0b',
  },
  other: {
    label: { en: 'Other', ar: 'أخرى' },
    mobileLabel: { en: 'Other', ar: 'أخرى' },
    color: '#9a89cf',
  },
};

export const GOVERNORATES = {
  'mount-lebanon': {
    label: { en: 'Mount Lebanon', ar: 'جبل لبنان' },
    mobileLabel: { en: 'Mount Lebanon', ar: 'جبل لبنان' },
  },
  beirut: { label: { en: 'Beirut', ar: 'بيروت' }, mobileLabel: { en: 'Beirut', ar: 'بيروت' } },
  north: {
    label: { en: 'North Lebanon', ar: 'لبنان الشمالي' },
    mobileLabel: { en: 'North', ar: 'الشمال' },
  },
  south: {
    label: { en: 'South Lebanon', ar: 'لبنان الجنوبي' },
    mobileLabel: { en: 'South', ar: 'الجنوب' },
  },
  bekaa: { label: { en: 'Bekaa', ar: 'البقاع' }, mobileLabel: { en: 'Bekaa', ar: 'البقاع' } },
  unspecified: {
    label: { en: 'Not determined', ar: 'غير محدد' },
    mobileLabel: { en: 'Not determined', ar: 'غير محدد' },
  },
};

/**
 * Official grades, listed from the top floor of the "Stars" scene to the bottom.
 * `floorSign` is what the lift displays when it stops there.
 */
export const CLASSIFICATIONS = {
  international: {
    label: { en: 'International deluxe', ar: 'فئة دولية فاخرة' },
    mobileLabel: { en: 'Deluxe', ar: 'فاخرة' },
    floorSign: 'D',
  },
  '5-star': {
    label: { en: '5 stars', ar: 'خمس نجوم' },
    mobileLabel: { en: '5 stars', ar: '5 نجوم' },
    floorSign: '5',
  },
  '4-star': {
    label: { en: '4 stars', ar: 'أربع نجوم' },
    mobileLabel: { en: '4 stars', ar: '4 نجوم' },
    floorSign: '4',
  },
  '3-star': {
    label: { en: '3 stars', ar: 'ثلاث نجوم' },
    mobileLabel: { en: '3 stars', ar: '3 نجوم' },
    floorSign: '3',
  },
  '2-star': {
    label: { en: '2 stars', ar: 'نجمتان' },
    mobileLabel: { en: '2 stars', ar: 'نجمتان' },
    floorSign: '2',
  },
  '1-star': {
    label: { en: '1 star', ar: 'نجمة واحدة' },
    mobileLabel: { en: '1 star', ar: 'نجمة' },
    floorSign: '1',
  },
  historic: {
    label: { en: 'Historic hotel', ar: 'فندق تراثي' },
    mobileLabel: { en: 'Historic', ar: 'تراثي' },
    floorSign: 'H',
  },
  unclassified: {
    label: { en: 'Not classified', ar: 'غير مصنّف' },
    mobileLabel: { en: 'No class', ar: 'غير مصنّف' },
    floorSign: 'G',
  },
  'grade-1': {
    label: { en: 'First grade', ar: 'الدرجة الأولى' },
    mobileLabel: { en: '1st grade', ar: 'درجة أولى' },
    floorSign: 'P1',
  },
  'grade-2': {
    label: { en: 'Second grade', ar: 'الدرجة الثانية' },
    mobileLabel: { en: '2nd grade', ar: 'درجة ثانية' },
    floorSign: 'P2',
  },
  'grade-3': {
    label: { en: 'Third grade', ar: 'الدرجة الثالثة' },
    mobileLabel: { en: '3rd grade', ar: 'درجة ثالثة' },
    floorSign: 'P3',
  },
  'grade-4': {
    label: { en: 'Fourth grade', ar: 'الدرجة الرابعة' },
    mobileLabel: { en: '4th grade', ar: 'درجة رابعة' },
    floorSign: 'P4',
  },
};

/** `label` is used on filter chips, `shortLabel` everywhere else. */
export const LEGIBILITY = {
  high: {
    label: { en: 'High legibility', ar: 'وضوح عالٍ' },
    shortLabel: { en: 'High', ar: 'عالٍ' },
  },
  medium: {
    label: { en: 'Medium legibility', ar: 'وضوح متوسط' },
    shortLabel: { en: 'Medium', ar: 'متوسط' },
  },
  low: {
    label: { en: 'Low legibility', ar: 'وضوح منخفض' },
    shortLabel: { en: 'Low', ar: 'منخفض' },
  },
};

/** The detailed type of each establishment, as written in the `type` field of the data. */
export const TYPES = {
  Hotel: { en: 'Hotel', ar: 'فندق' },
  Resort: { en: 'Resort', ar: 'منتجع' },
  'Historic hotel': { en: 'Historic hotel', ar: 'فندق تراثي' },
  'Deluxe hotel': { en: 'Deluxe hotel', ar: 'فندق فاخر' },
  Hostel: { en: 'Hostel', ar: 'نزل شبابي' },
  'Ski school': { en: 'Ski school', ar: 'مدرسة تزلّج' },
  'Pool / chalets': { en: 'Pool / chalets', ar: 'مسبح / شاليهات' },
  'Restaurant & dance hall': { en: 'Restaurant & dance hall', ar: 'مطعم وصالة رقص' },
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

/** Readable label for any filter value, e.g. ('governorate', 'north', 'en') → "North Lebanon". */
export function getLabel(dimension, value, lang = 'en') {
  if (dimension === 'year') return String(value);
  const { label } = CATEGORIES_BY_DIMENSION[dimension][value];
  return label[lang] ?? label.en;
}

/** The short label of a filter value, for narrow charts. */
export function getMobileLabel(dimension, value, lang = 'en') {
  const { mobileLabel } = CATEGORIES_BY_DIMENSION[dimension][value];
  return mobileLabel[lang] ?? mobileLabel.en;
}

/** The detailed type of an establishment, e.g. 'Ski school', in the given language. */
export function getTypeLabel(type, lang = 'en') {
  return TYPES[type]?.[lang] ?? type;
}
