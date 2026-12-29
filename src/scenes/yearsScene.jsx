import { YEARS } from '../constants/categories';
import { useI18n } from '../i18n';
import { byGroupOrder, getEstablishments, isCompact, SceneText } from './sceneHelpers';

/**
 * A plain column chart: one column per year, one square per licence,
 * stacked from the baseline up.
 */
const LEFT = 36;
const RIGHT = 12;
const TOP = 36;
const BOTTOM = 40;
const GRID_STEP = 5;
const MAX_SQUARE = 30;

function computeLayout({ width, height }) {
  const compact = isCompact(width);
  const baselineY = height - BOTTOM;
  const columns = YEARS.map((year) => getEstablishments('year', year).sort(byGroupOrder));
  const tallest = Math.max(...columns.map(({ length }) => length));
  const axisMax = Math.ceil(tallest / GRID_STEP) * GRID_STEP;

  const columnWidth = (width - LEFT - RIGHT) / YEARS.length;
  const floorHeight = (baselineY - TOP) / axisMax;
  const squareWidth = Math.min(columnWidth * 0.72, MAX_SQUARE);
  const positions = {};

  const bars = YEARS.map((year, index) => {
    const center = LEFT + (index + 0.5) * columnWidth;
    columns[index].forEach(({ id }, floor) => {
      positions[id] = {
        x: center - squareWidth / 2,
        y: baselineY - (floor + 1) * floorHeight + floorHeight * 0.12,
        width: squareWidth,
        height: floorHeight * 0.76,
      };
    });

    return {
      year,
      center,
      count: columns[index].length,
      top: baselineY - columns[index].length * floorHeight,
      // On small screens there is only room for every other year.
      isYearVisible: !compact || index % 2 === 0,
    };
  });

  const ticks = Array.from({ length: axisMax / GRID_STEP + 1 }, (_, index) => ({
    value: index * GRID_STEP,
    y: baselineY - index * GRID_STEP * floorHeight,
  }));

  return { width, height, compact, baselineY, bars, ticks, positions };
}

function Scenery({ layout }) {
  const { width, ticks } = layout;

  return ticks.map(({ value, y }) => (
    <g key={value}>
      <line
        x1={LEFT}
        x2={width - RIGHT}
        y1={y}
        y2={y}
        stroke={value === 0 ? '#9fb0c2' : '#e3ebf1'}
        strokeWidth={value === 0 ? 1.5 : 1}
      />
      <SceneText
        x={LEFT - 8}
        y={y + 4}
        textAnchor="end"
        fontSize="12"
        fontWeight="600"
        fill="#64748b"
      >
        {value}
      </SceneText>
    </g>
  ));
}

function Labels({ layout, filters }) {
  const { compact, baselineY, bars } = layout;
  const { t } = useI18n();

  return bars.map(({ year, center, count, top, isYearVisible }) => {
    const isSelected = filters.isSelected('year', year);
    const classNames = [
      'scene-label',
      'scene-label--center',
      compact && 'scene-label--compact-year',
      isSelected && 'scene-label--selected',
    ];

    return (
      <div key={year}>
        <button
          type="button"
          className={classNames.filter(Boolean).join(' ')}
          style={{ left: center, top: baselineY + 6 }}
          aria-label={t('yearLabel', { year, count })}
          aria-pressed={isSelected}
          onClick={() => filters.toggle('year', year)}
        >
          <span style={{ opacity: isYearVisible ? 1 : 0 }}>{`’${String(year).slice(2)}`}</span>
        </button>
        {count > 0 && (
          <p className="column-count" style={{ left: center, top: top - 24 }}>
            {count}
          </p>
        )}
      </div>
    );
  });
}

export const yearsScene = { computeLayout, Scenery, Labels };
