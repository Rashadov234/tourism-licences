import { GROUP_KEYS, GROUPS } from '../constants/categories';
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
const AXIS_SPACE = 56;

function computeLayout({ width, height }) {
  const compact = isCompact(width);
  const plotLeft = compact ? 14 : 205;
  const plotRight = width - (compact ? 52 : 70);

  const bars = GROUP_KEYS.map((group) => ({
    group,
    // Same type side by side: deluxe and historic hotels sit together.
    establishments: getEstablishments('group', group).sort((a, b) =>
      a.type.localeCompare(b.type),
    ),
  }));

  const longest = Math.max(...bars.map(({ establishments }) => establishments.length));
  const axisMax = Math.ceil(longest / GRID_STEP) * GRID_STEP;
  const maxColumns = axisMax / CELLS_HIGH;

  // On small stages each name sits above its bar, which needs a taller gap.
  const barGap = compact ? 44 : 30;
  const firstNameSpace = compact ? barGap * 0.6 : 0;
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
    plotLeft,
    barHeight,
    bars: placedBars,
    ticks,
    plotTop: top - (compact ? firstNameSpace : 10),
    plotBottom: top + chartHeight + 10,
    positions,
  };
}

function Scenery({ layout }) {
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
        licences, five to a column
      </SceneText>
    </>
  );
}

function Labels({ layout, filters }) {
  const { compact, plotLeft, barHeight, bars } = layout;

  return bars.map(({ group, y, count, end }) => (
    <div key={group}>
      <SceneLabel
        dimension="group"
        value={group}
        x={compact ? plotLeft - 4 : 10}
        y={compact ? y - 30 : y + barHeight / 2 - 13}
        filters={filters}
      >
        <span className="type-swatch" style={{ background: GROUPS[group].color }} />
        {GROUPS[group].label}
      </SceneLabel>
      <p className="bar-share" style={{ left: end + 8, top: y + barHeight / 2 - 11 }}>
        {Math.round((count / TOTAL) * 100)}%
      </p>
    </div>
  ));
}

export const typesScene = { computeLayout, Scenery, Labels };
