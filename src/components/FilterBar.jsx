import { getLabel, GROUPS } from '../constants/categories';
import { pick, useI18n } from '../i18n';

/** Colour key on the left, one removable chip per active filter on the right. */
export default function FilterBar({ filters }) {
  const { lang, t } = useI18n();
  const activeFilters = Object.entries(filters.selection).flatMap(([dimension, values]) =>
    values.map((value) => ({ dimension, value, label: getLabel(dimension, value, lang) })),
  );
  const searchText = filters.searchText.trim();

  return (
    <div className="filter-bar">
      <div className="color-key">
        {Object.entries(GROUPS).map(([group, { label, color }]) => (
          <span key={group} className="color-key__item">
            <span className="color-key__swatch" style={{ background: color }} />
            {pick(label, lang)}
          </span>
        ))}
      </div>

      <div className="filter-chips" aria-label={t('activeFilters')}>
        {activeFilters.map(({ dimension, value, label }) => (
          <button
            key={`${dimension}-${value}`}
            type="button"
            className="pill pill--active"
            aria-label={t('removeFilter', { label })}
            onClick={() => filters.toggle(dimension, value)}
          >
            {label} ×
          </button>
        ))}
        {searchText && (
          <button
            type="button"
            className="pill pill--active"
            onClick={() => filters.setSearchText('')}
          >
            “{searchText}” ×
          </button>
        )}
        {filters.hasActiveFilters && (
          <button type="button" className="pill pill--clear" onClick={() => filters.replace()}>
            {t('allLightsOn')}
          </button>
        )}
      </div>
    </div>
  );
}
