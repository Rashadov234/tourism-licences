import { getLabel, GROUPS, LEGIBILITY } from '../constants/categories';
import { KEY_FIGURES } from '../constants/shortcuts';
import { VIEWS } from '../constants/views';
import { TOTAL } from '../utils/establishments';

function KeyFigures({ onOpenShortcut }) {
  return (
    <div className="key-figures">
      {KEY_FIGURES.map((figure) => (
        <button
          key={figure.value}
          type="button"
          className="key-figure"
          onClick={() => onOpenShortcut(figure)}
        >
          <b className="key-figure__value">{figure.value}</b>
          {figure.caption}
        </button>
      ))}
    </div>
  );
}

function YearGrid({ years, filters }) {
  return (
    <div className="year-grid">
      {years.map((year) => {
        const isSelected = filters.isSelected('year', year);
        return (
          <button
            key={year}
            type="button"
            className={`year-grid__button ${isSelected ? 'year-grid__button--selected' : ''}`}
            aria-pressed={isSelected}
            onClick={() => filters.toggle('year', year)}
          >
            <b className="year-grid__count">{filters.countFor('year', year)}</b>
            {year}
          </button>
        );
      })}
    </div>
  );
}

function CategoryBars({ dimension, values, filters }) {
  const counts = values.map((value) => filters.countFor(dimension, value));
  const highestCount = Math.max(1, ...counts);

  return (
    <div className="category-bars">
      {values.map((value, index) => {
        const isSelected = filters.isSelected(dimension, value);
        return (
          <button
            key={value}
            type="button"
            className={`category-bar ${isSelected ? 'category-bar--selected' : ''}`}
            aria-pressed={isSelected}
            onClick={() => filters.toggle(dimension, value)}
          >
            <span>
              {dimension === 'legibility'
                ? LEGIBILITY[value].shortLabel
                : getLabel(dimension, value)}
            </span>
            <span className="category-bar__track">
              <span
                className="category-bar__fill"
                style={{
                  width: `${(counts[index] / highestCount) * 100}%`,
                  background: dimension === 'group' ? GROUPS[value].color : undefined,
                }}
              />
            </span>
            <b className="category-bar__count">{counts[index]}</b>
          </button>
        );
      })}
    </div>
  );
}

function CategoryList({ view, filters, onOpenShortcut }) {
  const { dimension, values } = VIEWS[view];
  if (!dimension) return <KeyFigures onOpenShortcut={onOpenShortcut} />;
  if (dimension === 'year') return <YearGrid years={values} filters={filters} />;
  return <CategoryBars dimension={dimension} values={values} filters={filters} />;
}

/** The panel beside the stage: explains the view and lists its categories. */
export default function InfoPanel({ view, filters, onOpenShortcut }) {
  const { title, description } = VIEWS[view];

  return (
    <aside className="box info-panel" aria-live="polite">
      <h2 className="section-title info-panel__title">{title}</h2>
      <p className="info-panel__description">{description}</p>

      <CategoryList view={view} filters={filters} onOpenShortcut={onOpenShortcut} />

      <div className="lit-count">
        <b className="lit-count__number">{filters.litEstablishments.length}</b>
        <span className="lit-count__caption">
          of {TOTAL} windows lit
          {!filters.hasActiveFilters && '. Filters carry over between views'}
        </span>
      </div>
    </aside>
  );
}
