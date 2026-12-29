import { getLabel, LEGIBILITY } from '../constants/categories';
import { formatDate, SORT_OPTIONS, TOTAL } from '../utils/establishments';

const COLUMNS = ['No.', 'Name', 'Type and class', 'Governorate', 'Date', 'Legibility'];

/** Column names over the rows. Hidden on narrow screens, where each row is a card. */
function RegistryHeader() {
  return (
    <div className="registry-header" aria-hidden="true">
      {COLUMNS.map((column) => (
        <span key={column}>{column}</span>
      ))}
    </div>
  );
}

function RegistryRow({ establishment, onOpen }) {
  const { licenceNumber, nameEn, nameAr, type, classification, governorate, legibility } =
    establishment;

  return (
    <button
      type="button"
      className="registry-row"
      onClick={(event) => onOpen(establishment, event.currentTarget)}
    >
      <b className="registry-row__number">{licenceNumber || '–'}</b>
      <span>
        <strong className="registry-row__name">{nameEn}</strong>
        <small className="registry-row__name-ar" lang="ar" dir="rtl">
          {nameAr}
        </small>
      </span>
      <span className="registry-row__detail">
        {`${type}, ${getLabel('classification', classification).toLowerCase()}`}
      </span>
      <span className="registry-row__detail">{getLabel('governorate', governorate)}</span>
      <span className="registry-row__detail">
        {formatDate(establishment.licenceDate) || establishment.year}
      </span>
      <span className={`legibility-badge legibility-badge--${legibility}`}>
        {LEGIBILITY[legibility].shortLabel}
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
}) {
  const hiddenRows = establishments.length - visibleRows;
  const isFiltered = establishments.length !== TOTAL;
  const summary = !isFiltered
      ? `All ${TOTAL} establishments. Click a row to see its details.`
      : `${establishments.length} of ${TOTAL}, matching your filters and search.`;

  return (
    <section className="registry">
      <div className="container">
        <h2 className="section-title">The full registry</h2>
        <p className="registry__summary">
          {summary}
          {isFiltered && (
            <button type="button" className="registry__show-all" onClick={onShowAll}>
              Show all {TOTAL}
            </button>
          )}
        </p>

        <div className="registry__controls">
          <input
            type="search"
            className="registry__search"
            aria-label="Search the registry"
            placeholder="Search a name, investor, town or licence no."
            value={searchText}
            onChange={(event) => onSearch(event.target.value)}
          />
          <select
            className="registry__sort"
            aria-label="Sort by"
            value={sortKey}
            onChange={(event) => onSort(event.target.value)}
          >
            {Object.entries(SORT_OPTIONS).map(([key, { label }]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div className="box registry__list">
          {establishments.length > 0 && <RegistryHeader />}
          {establishments.slice(0, visibleRows).map((establishment) => (
            <RegistryRow
              key={establishment.id}
              establishment={establishment}
              onOpen={onOpenRoom}
            />
          ))}
          {establishments.length === 0 && (
            <p className="registry__empty">No establishment matches your filters and search.</p>
          )}
        </div>

        {hiddenRows > 0 && (
          <button type="button" className="pill registry__more" onClick={onShowMore}>
            Show more ({hiddenRows} left)
          </button>
        )}
      </div>
    </section>
  );
}
