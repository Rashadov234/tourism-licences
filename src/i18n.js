import { createContext, useContext } from 'react';

/**
 * The two languages of the site. The key is also the first part of every URL (/en/, /ar/).
 *
 * name    how the language calls itself, for the switch in the top strip
 * locale  for dates; Arabic keeps Western digits, as the registry does
 */
export const LANGUAGES = {
  en: { name: 'English', dir: 'ltr', locale: 'en-GB' },
  ar: { name: 'العربية', dir: 'rtl', locale: 'ar-LB-u-nu-latn' },
};

export const DEFAULT_LANG = 'en';

/**
 * Interface text. Each entry is { en, ar }. `{name}` marks a value filled in by t().
 * Texts about the data itself (views, pages, categories) sit next to that data in src/constants.
 */
const STRINGS = {
  siteTitle: { en: 'Lebanon tourism licences', ar: 'رخص السياحة في لبنان' },
  headline: {
    en: '137 tourism licences. Half are in Mount Lebanon',
    ar: '137 رخصة سياحية. نصفها في جبل لبنان',
  },
  dataSource: { en: 'Data: Gherbal Initiative', ar: 'البيانات: مبادرة غربال' },
  otherLanguageLabel: { en: 'Read this page in Arabic', ar: 'Read this page in English' },
  morePages: { en: 'More pages', ar: 'صفحات أخرى' },
  openPage: { en: 'Open page', ar: 'افتح الصفحة' },
  backToOverview: { en: '← Back to the overview', ar: '→ العودة إلى الصفحة الرئيسية' },

  activeFilters: { en: 'Active filters', ar: 'الفلاتر النشطة' },
  removeFilter: { en: 'Remove {label}', ar: 'إزالة {label}' },
  allLightsOn: { en: 'Turn all lights on', ar: 'أضئ كل النوافذ' },

  registryTitle: { en: 'The full registry', ar: 'السجل الكامل' },
  registryAll: {
    en: 'All {total} establishments. Click a row to see its details.',
    ar: 'جميع المنشآت الـ{total}. انقر على صف لعرض تفاصيله.',
  },
  registryFiltered: {
    en: '{count} of {total}, matching your filters and search.',
    ar: '{count} من {total}، تطابق الفلاتر والبحث.',
  },
  showAll: { en: 'Show all {total}', ar: 'عرض الكل ({total})' },
  searchLabel: { en: 'Search the registry', ar: 'ابحث في السجل' },
  searchPlaceholder: {
    en: 'Search a name, investor, town or licence no.',
    ar: 'ابحث عن اسم أو مستثمر أو بلدة أو رقم رخصة',
  },
  sortLabel: { en: 'Sort by', ar: 'رتّب حسب' },
  noMatch: {
    en: 'No establishment matches your filters and search.',
    ar: 'لا توجد منشأة تطابق الفلاتر والبحث.',
  },
  showMore: { en: 'Show more ({count} left)', ar: 'عرض المزيد (تبقى {count})' },
  columnNumber: { en: 'No.', ar: 'الرقم' },
  columnName: { en: 'Name', ar: 'الاسم' },
  columnType: { en: 'Type and class', ar: 'النوع والفئة' },
  columnGovernorate: { en: 'Governorate', ar: 'المحافظة' },
  columnDate: { en: 'Date', ar: 'التاريخ' },
  columnLegibility: { en: 'Legibility', ar: 'الوضوح' },

  sortOldest: { en: 'Oldest first', ar: 'الأقدم أولًا' },
  sortNewest: { en: 'Newest first', ar: 'الأحدث أولًا' },
  sortName: { en: 'Name', ar: 'الاسم' },
  sortClassification: { en: 'Classification', ar: 'التصنيف' },
  sortLicenceNumber: { en: 'Licence no.', ar: 'رقم الرخصة' },

  close: { en: 'Close', ar: 'إغلاق' },
  starsLabel: { en: '{count} stars', ar: '{count} نجوم' },
  factLicence: { en: 'Licence no.', ar: 'رقم الرخصة' },
  factDate: { en: 'Date', ar: 'التاريخ' },
  factYear: { en: 'Year', ar: 'السنة' },
  factType: { en: 'Type', ar: 'النوع' },
  factClassification: { en: 'Classification', ar: 'التصنيف' },
  factAsWritten: { en: 'As written', ar: 'كما ورد' },
  factGovernorate: { en: 'Governorate', ar: 'المحافظة' },
  factAddress: { en: 'Address', ar: 'العنوان' },
  factInvestor: { en: 'Investor', ar: 'المستثمر' },
  factLegibility: { en: 'Legibility', ar: 'الوضوح' },
  notLegible: { en: 'Not legible in the source', ar: 'غير مقروء في المصدر' },
  notRecorded: { en: 'Not recorded', ar: 'غير مسجّل' },
  previous: { en: '← Previous', ar: '→ السابق' },
  next: { en: 'Next →', ar: 'التالي ←' },
  position: { en: '{position} of {total}', ar: '{position} من {total}' },

  yearLabel: { en: '{year}: {count} licences', ar: '{year}: {count} رخصة' },
  typesAxis: { en: 'licences, five to a column', ar: 'رخص، خمس في كل عمود' },
};

/** Picks one language from an { en, ar } text. */
export const pick = (text, lang) => text[lang] ?? text[DEFAULT_LANG];

/** Interface text in the given language, with {placeholders} filled in from `vars`. */
export function translate(lang, key, vars = {}) {
  return pick(STRINGS[key], lang).replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? '');
}

export const LangContext = createContext(DEFAULT_LANG);

/** The current language and a t(key, vars) bound to it. */
export function useI18n() {
  const lang = useContext(LangContext);
  return { lang, dir: LANGUAGES[lang].dir, t: (key, vars) => translate(lang, key, vars) };
}
