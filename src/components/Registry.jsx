import { getLabel, getTypeLabel, LEGIBILITY } from '../constants/categories';
import { pick, useI18n } from '../i18n';
import { formatDate, getName, getOtherName, SORT_OPTIONS, TOTAL } from '../utils/establishments';

/** Keys of the column names in src/i18n.js. */
const COLUMNS = [
  'columnNumber',
  'columnName',
  'columnType',
  'columnGovernorate',
  'columnDate',
  'columnLegibility',
];

/** Column names over the rows. Hidden on narrow screens, where each row is a card. */
function RegistryHeader() {
  const { t } = useI18n();
  return (
    <div className="registry-header" aria-hidden="true">
      {COLUMNS.map((column) => (
        <span key={column}>{t(column)}</span>
      ))}
    </div>
  );
}

function RegistryRow({ establishment, onOpen }) {
  const { lang, t } = useI18n();
  const { licenceNumber, type, classification, governorate, legibility } = establishment;
  const classificationLabel = getLabel('classification', classification, lang);
  const otherLang = lang === 'ar' ? 'en' : 'ar';

  return (
    <button
      type="button"
      className="registry-row"
      onClick={(event) => onOpen(establishment, event.currentTarget)}
    >
      <b className="registry-row__number">{licenceNumber || '–'}</b>
      <span>
        <strong className="registry-row__name">{getName(establishment, lang)}</strong>
        <small className="registry-row__name-other" lang={otherLang} dir="auto">
          {getOtherName(establishment, lang)}
        </small>
      </span>
      <span className="registry-row__detail">
        {[
          getTypeLabel(type, lang),
          // English writes the grade in lower case after the type: "Hotel, 3 stars".
          lang === 'en' ? classificationLabel.toLowerCase() : classificationLabel,
        ].join(t('listSeparator'))}
      </span>
      <span className="registry-row__detail">{getLabel('governorate', governorate, lang)}</span>
      <span className="registry-row__detail">
        {formatDate(establishment.licenceDate, lang) || establishment.year}
      </span>
      <span className={`legibility-badge legibility-badge--${legibility}`}>
        {pick(LEGIBILITY[legibility].shortLabel, lang)}
      </span>
    </button>
  );
}

export default function Registry({
  establishments,
  visibleRows,
  searchText,
  sortKey,
  onSearch,
  onSort,
  onShowMore,
  onOpenRoom,
  onShowAll,
  backLink,
}) {
  const { t } = useI18n();
  const hiddenRows = establishments.length - visibleRows;
  const isFiltered = establishments.length !== TOTAL;
  const summary = isFiltered
    ? t('registryFiltered', { count: establishments.length, total: TOTAL })
    : t('registryAll', { total: TOTAL });

  return (
    <section className="registry">
      <div className="container">
        {backLink}
        <h2 className="section-title registry__title">{t('registryTitle')}</h2>
        <p className="registry__summary">
          {summary}
          {isFiltered && (
            <button type="button" className="registry__show-all" onClick={onShowAll}>
              {t('showAll', { total: TOTAL })}
            </button>
          )}
        </p>

        <div className="registry__controls">
          <input
            type="search"
            className="registry__search"
            aria-label={t('searchLabel')}
            placeholder={t('searchPlaceholder')}
            value={searchText}
            onChange={(event) => onSearch(event.target.value)}
          />
          <select
            className="registry__sort"
            aria-label={t('sortLabel')}
            value={sortKey}
            onChange={(event) => onSort(event.target.value)}
          >
            {Object.entries(SORT_OPTIONS).map(([key, { label }]) => (
              <option key={key} value={key}>
                {t(label)}
              </option>
            ))}
          </select>
        </div>

        <div className="box registry__list">
          {establishments.length > 0 && <RegistryHeader />}
          {establishments.slice(0, visibleRows).map((establishment) => (
            <RegistryRow key={establishment.id} establishment={establishment} onOpen={onOpenRoom} />
          ))}
          {establishments.length === 0 && <p className="registry__empty">{t('noMatch')}</p>}
        </div>

        {hiddenRows > 0 && (
          <button type="button" className="pill registry__more" onClick={onShowMore}>
            {t('showMore', { count: hiddenRows })}
          </button>
        )}
      </div>
    </section>
  );
}
