import { getLabel, getShortLabel, GROUP_KEYS } from '../constants/categories';
import { useI18n } from '../i18n';
import SceneLabel from '../components/SceneLabel';
import { TOTAL } from '../utils/establishments';
import { getEstablishments, isCompact, SceneText } from './sceneHelpers';

/**
 * A unit bar chart: one bar per type, one square per licence. Squares are stacked
 * CELLS_HIGH to a column, so a bar's length stays proportional to its count.
 */
const CELLS_HIGH = 5;
const GRID_STEP = 10;
const MAX_CELL = 26;
const SQUARE = 0.8;

const TOP = 28;
/** Below this stage width a name column leaves the squares too small: names go above the bars. */
const NAMES_ABOVE_WIDTH = 450;
const AXIS_SPACE = 56;

function computeLayout({ width, height }) {
  const compact = isCompact(width);
  // Names sit in a column on the left, as on the classification chart, except on phones.
  const namesAbove = width < NAMES_ABOVE_WIDTH;
  const nameColumn = compact ? 96 : 170;
  const plotLeft = namesAbove ? 14 : nameColumn;
  const plotRight = width - (compact ? 44 : 70);

  const bars = GROUP_KEYS.map((group) => ({
    group,
    // Same type side by side: deluxe and historic hotels sit together.
    establishments: getEstablishments('typeGroup', group).sort((a, b) =>
      a.type.localeCompare(b.type),
    ),
  }));

  const longest = Math.max(...bars.map(({ establishments }) => establishments.length));
  const axisMax = Math.ceil(longest / GRID_STEP) * GRID_STEP;
  const maxColumns = axisMax / CELLS_HIGH;

  const barGap = namesAbove ? 44 : 30;
  const firstNameSpace = namesAbove ? 26 : 0;
  const plotHeight = height - TOP - AXIS_SPACE - firstNameSpace;
  const cell = Math.min(
    MAX_CELL,
    (plotRight - plotLeft) / maxColumns,
    (plotHeight - barGap * (bars.length - 1)) / (bars.length * CELLS_HIGH),
  );
  const barHeight = cell * CELLS_HIGH;
  const chartHeight = bars.length * barHeight + (bars.length - 1) * barGap;
  const top = TOP + firstNameSpace + Math.max(0, (plotHeight - chartHeight) / 2);
  const inset = (cell * (1 - SQUARE)) / 2;
  const positions = {};

  const placedBars = bars.map(({ group, establishments }, row) => {
    const y = top + row * (barHeight + barGap);
    establishments.forEach(({ id }, index) => {
      positions[id] = {
        x: plotLeft + Math.floor(index / CELLS_HIGH) * cell + inset,
        y: y + (index % CELLS_HIGH) * cell + inset,
        width: cell * SQUARE,
        height: cell * SQUARE,
      };
    });
    const columns = Math.ceil(establishments.length / CELLS_HIGH);
    return { group, y, count: establishments.length, end: plotLeft + columns * cell };
  });

  const ticks = Array.from({ length: axisMax / GRID_STEP + 1 }, (_, index) => {
    const value = index * GRID_STEP;
    return { value, x: plotLeft + (value / CELLS_HIGH) * cell };
  });

  return {
    width,
    height,
    compact,
    namesAbove,
    plotLeft,
    barHeight,
    bars: placedBars,
    ticks,
    plotTop: top - (namesAbove ? firstNameSpace : 10),
    plotBottom: top + chartHeight + 10,
    positions,
  };
}

function Scenery({ layout }) {
  const { t } = useI18n();
  const { compact, ticks, plotTop, plotBottom } = layout;
  // On small stages only every other number fits under the axis.
  const isTickLabelled = (index) => !compact || index % 2 === 0;

  return (
    <>
      {ticks.map(({ value, x }, index) => (
        <g key={value}>
          <line
            x1={x}
            x2={x}
            y1={plotTop}
            y2={plotBottom}
            stroke={value === 0 ? '#9fb0c2' : '#e3ebf1'}
            strokeWidth={value === 0 ? 1.5 : 1}
          />
          {isTickLabelled(index) && (
            <SceneText
              x={x}
              y={plotBottom + 18}
              textAnchor="middle"
              fontSize="12"
              fontWeight="600"
              fill="#64748b"
            >
              {value}
            </SceneText>
          )}
        </g>
      ))}
      <SceneText
        x={ticks.at(-1).x}
        y={plotBottom + 36}
        textAnchor="end"
        fontSize="12"
        fontWeight="600"
        fill="#64748b"
      >
        {t('typesAxis')}
      </SceneText>
    </>
  );
}

function Labels({ layout, filters }) {
  const { compact, namesAbove, plotLeft, barHeight, bars } = layout;
  const { lang } = useI18n();

  return bars.map(({ group, y, count, end }) => {
    const label = getLabel('typeGroup', group, lang);
    const shortLabel = getShortLabel('typeGroup', group, lang);
    return (
      <div key={group}>
        <SceneLabel
          dimension="typeGroup"
          value={group}
          x={namesAbove ? plotLeft - 4 : 2}
          y={namesAbove ? y - 30 : y + barHeight / 2 - (compact ? 11 : 13)}
          filters={filters}
        >
          {compact ? shortLabel : label}
        </SceneLabel>
        <p className="bar-share" style={{ left: end + 8, top: y + barHeight / 2 - 11 }}>
          {Math.round((count / TOTAL) * 100)}%
        </p>
      </div>
    );
  });
}

export const typesScene = { computeLayout, Scenery, Labels };
