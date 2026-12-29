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
 * title, description  { en, ar } texts
 * dimension  the field this view groups and filters by
 * values     every value of that dimension, in display order
 */
export const VIEWS = {
  map: {
    title: { en: 'Where are they?', ar: 'أين تقع؟' },
    description: {
      en: 'Mount Lebanon holds 68, more than all the other governorates together. Two groups wait at sea: Beirut’s 24, too many for its small patch, and 14 whose address does not say where they are.',
      ar: 'يضم جبل لبنان 68 منشأة، أكثر من جميع المحافظات الأخرى مجتمعة. مجموعتان تنتظران في البحر: منشآت بيروت الـ24، وهي أكثر مما تتسع له مساحتها الصغيرة، و14 منشأة لا يحدّد عنوانها مكانها.',
    },
    dimension: 'governorate',
    values: GOVERNORATE_KEYS,
  },
  grades: {
    title: { en: 'By classification', ar: 'حسب التصنيف' },
    description: {
      en: 'Click a floor and the lift goes there. Stars are mostly for hotels; the pool deck below ground has four grades, used mainly for pools.',
      ar: 'انقر على طابق فينتقل المصعد إليه. النجوم للفنادق في الغالب؛ أما طابق المسابح تحت الأرض فله أربع درجات تُستخدم أساسًا للمسابح.',
    },
    dimension: 'classification',
    values: CLASSIFICATION_KEYS,
  },
  types: {
    title: { en: 'By type', ar: 'حسب النوع' },
    description: {
      en: 'Each square is one licence, stacked five to a column. 113 of the 137 are hotels, counting deluxe and historic ones. The three others are a hostel, a ski school and a restaurant with a dance hall.',
      ar: 'كل مربع رخصة واحدة، خمس رخص في كل عمود. 113 من أصل 137 فنادق، بما فيها الفاخرة والتراثية. أما الثلاث الأخرى فهي نزل شبابي ومدرسة تزلّج ومطعم مع صالة رقص.',
    },
    dimension: 'group',
    values: GROUP_KEYS,
  },
  years: {
    title: { en: 'Licences by year', ar: 'الرخص حسب السنة' },
    description: {
      en: 'Each column is a year, each square a licence. 2007 and 2009 tie for tallest with 15. 2003 and 2004 had two each.',
      ar: 'كل عمود سنة، وكل مربع رخصة. تتصدّر 2007 و2009 بـ15 رخصة لكل منهما، فيما سُجّلت رخصتان فقط في كل من 2003 و2004.',
    },
    dimension: 'year',
    values: YEARS,
  },
};

export const VIEW_KEYS = Object.keys(VIEWS);

/** The view that shows a given dimension, e.g. 'year' → 'years', or undefined if none does. */
export function getViewForDimension(dimension) {
  return VIEW_KEYS.find((key) => VIEWS[key].dimension === dimension);
}
