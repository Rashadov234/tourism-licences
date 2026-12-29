import { YEARS } from '../constants/categories';
import { byGroupOrder, getEstablishments, isCompact, Sun } from './sceneHelpers';

const SIDE_PADDING = 12;
const TALLEST_TOWER = 15;
const ROOF_STYLES = ['gable', 'flat', 'antenna'];

function computeLayout({ width, height }) {
  const groundY = height - 40;
  const columnWidth = (width - SIDE_PADDING * 2) / YEARS.length;
  const towerWidth = Math.min(columnWidth * 0.72, 34);
  const floorHeight = (groundY - 64) / TALLEST_TOWER;
  const positions = {};

  const towers = YEARS.map((year, column) => {
    const licences = getEstablishments('year', year).sort(byGroupOrder);
    const x = SIDE_PADDING + column * columnWidth + (columnWidth - towerWidth) / 2;

    licences.forEach(({ id }, floor) => {
      positions[id] = {
        x: x + towerWidth * 0.1,
        y: groundY - (floor + 1) * floorHeight + floorHeight * 0.15,
        width: towerWidth * 0.8,
        height: floorHeight * 0.72,
      };
    });

    return {
      year,
      x,
      top: groundY - licences.length * floorHeight,
      count: licences.length,
      roof: ROOF_STYLES[column % ROOF_STYLES.length],
      // On small screens there is only room for every other year.
      isYearVisible: !isCompact(width) || column % 2 === 0,
    };
  });

  return { width, height, groundY, towerWidth, towers, positions };
}

function Roof({ style, x, top, towerWidth }) {
  const color = '#1e3a5f';

  if (style === 'gable') {
    const half = towerWidth * 0.58;
    const rise = towerWidth * 0.4;
    return (
      <path
        d={`M${x - towerWidth * 0.08} ${top - 3}l${half} ${-rise}l${half} ${rise}z`}
        fill={color}
      />
    );
  }

  if (style === 'flat') {
    return (
      <rect
        x={x - towerWidth * 0.14}
        y={top - 7}
        width={towerWidth * 1.28}
        height={5}
        rx={2}
        fill={color}
      />
    );
  }

  return (
    <>
      <path
        d={`M${x + towerWidth / 2} ${top - 3}v${-towerWidth * 0.5}`}
        stroke={color}
        strokeWidth="2.5"
      />
      <rect
        x={x + towerWidth * 0.15}
        y={top - 7}
        width={towerWidth * 0.7}
        height={5}
        rx={1}
        fill={color}
      />
    </>
  );
}

function Scenery({ layout }) {
  const { width, height, groundY, towerWidth, towers } = layout;

  return (
    <>
      <rect y={groundY} width={width} height={height} fill="#e3eff4" />
      <Sun x={width * 0.12} y={height * 0.14} radius={Math.min(34, width * 0.06)} />
      {towers.map(({ year, x, top, roof }) => (
        <g key={year}>
          <rect
            x={x - towerWidth * 0.08}
            y={top - 3}
            width={towerWidth * 1.16}
            height={groundY - top + 3}
            rx={2}
            fill="#fff"
            stroke="#d3e2ea"
          />
          <Roof style={roof} x={x} top={top} towerWidth={towerWidth} />
        </g>
      ))}
    </>
  );
}

function Labels({ layout, filters }) {
  const { width, groundY, towerWidth, towers } = layout;

  return towers.map(({ year, x, top, count, isYearVisible }) => {
    const isSelected = filters.isSelected('year', year);
    const center = x + towerWidth / 2;
    const classNames = [
      'scene-label',
      'scene-label--center',
      isCompact(width) && 'scene-label--compact-year',
      isSelected && 'scene-label--selected',
    ];

    return (
      <div key={year}>
        <button
          type="button"
          className={classNames.filter(Boolean).join(' ')}
          style={{ left: center, top: groundY + 4 }}
          aria-label={`${year}: ${count} licences`}
          aria-pressed={isSelected}
          onClick={() => filters.toggle('year', year)}
        >
          <span style={{ opacity: isYearVisible ? 1 : 0 }}>{`’${String(year).slice(2)}`}</span>
        </button>
        <p className="tower-count" style={{ left: center, top: top - towerWidth * 0.55 - 22 }}>
          {count}
        </p>
      </div>
    );
  });
}

export const yearsScene = { computeLayout, Scenery, Labels };
