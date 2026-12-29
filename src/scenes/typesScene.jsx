import { GROUPS } from '../constants/categories';
import SceneLabel from '../components/SceneLabel';
import { getEstablishments, isCompact, Sun } from './sceneHelpers';

// 7 × 17 windows, minus a 3 × 2 entrance, is exactly the 113 hotels.
const TOWER_COLUMNS = 7;
const TOWER_ROWS = 17;
const ENTRANCE = { firstColumn: 2, columns: 3, rows: 2 };
const POOL_COLUMNS = 9;
const PALM_LEAF_ANGLES = [-70, -35, 0, 35, 70, 110, -110];

const isEntrance = (row, column) =>
  row >= TOWER_ROWS - ENTRANCE.rows &&
  column >= ENTRANCE.firstColumn &&
  column < ENTRANCE.firstColumn + ENTRANCE.columns;

function placeHotels({ positions, groundY, compact, width }) {
  const cellWidth = compact ? 17 : 30;
  const cellHeight = (groundY - (compact ? 48 : 52)) / TOWER_ROWS;
  const left = compact ? 14 : width * 0.07;
  const top = groundY - TOWER_ROWS * cellHeight;
  const hotels = getEstablishments('group', 'hotel');
  let next = 0;

  for (let row = 0; row < TOWER_ROWS; row += 1) {
    for (let column = 0; column < TOWER_COLUMNS; column += 1) {
      if (isEntrance(row, column)) continue;
      positions[hotels[next].id] = {
        x: left + column * cellWidth + cellWidth * 0.14,
        y: top + row * cellHeight + cellHeight * 0.15,
        width: cellWidth * 0.72,
        height: cellHeight * 0.7,
      };
      next += 1;
    }
  }

  return { left, top, cellWidth, cellHeight, width: TOWER_COLUMNS * cellWidth };
}

function placePools({ positions, groundY, compact, width, tower }) {
  const left = compact ? tower.left + tower.width + 24 : width * 0.46;
  const poolWidth = width - left - (compact ? 12 : width * 0.06);
  const cellWidth = poolWidth / POOL_COLUMNS;
  const rowHeight = compact ? 26 : 30;

  getEstablishments('group', 'pool-chalet').forEach(({ id }, index) => {
    const row = Math.floor(index / POOL_COLUMNS);
    const rowIndent = row === 0 ? 0 : cellWidth / 2;
    positions[id] = {
      x: left + rowIndent + (index % POOL_COLUMNS) * cellWidth + cellWidth * 0.09,
      y: groundY + 8 + row * rowHeight,
      width: cellWidth * 0.82,
      height: rowHeight - 9,
    };
  });

  return { left, width: poolWidth, height: rowHeight * 2 };
}

/** Places a short row of small buildings and returns their top-left corners. */
function placeHuts({ positions, group, left, y, size, heightOffset = 0, spacing }) {
  return getEstablishments('group', group).map(({ id }, index) => {
    const x = left + index * spacing;
    positions[id] = { x, y, width: size, height: size - heightOffset };
    return { id, x, y };
  });
}

function computeLayout({ width, height }) {
  const compact = isCompact(width);
  const groundY = height - (compact ? 120 : 128);
  const positions = {};

  const tower = placeHotels({ positions, groundY, compact, width });
  const pool = placePools({ positions, groundY, compact, width, tower });

  const hutSize = compact ? 15 : 28;
  const hutSpacing = compact ? 20 : 40;
  const resortY = groundY - hutSize - (compact ? 8 : 14);
  const kiosksLeft = pool.left + pool.width - 3 * hutSpacing + (compact ? 4 : 8);

  const resorts = placeHuts({
    positions,
    group: 'resort',
    left: pool.left + (compact ? 3 : 6),
    y: resortY,
    size: hutSize,
    spacing: hutSpacing,
  });
  const kiosks = placeHuts({
    positions,
    group: 'other',
    left: kiosksLeft,
    y: groundY - hutSize,
    size: hutSize,
    heightOffset: 2,
    spacing: hutSpacing,
  });

  const labels = [
    { group: 'hotel', x: tower.left + tower.width / 2, y: tower.top - 42 },
    {
      group: 'pool-chalet',
      x: pool.left + pool.width / 2,
      y: groundY + pool.height + (compact ? 24 : 20),
    },
    {
      group: 'resort',
      x: pool.left + 2 * hutSpacing - 4,
      y: resortY - hutSize * 0.7 - 32,
    },
    {
      group: 'other',
      x: kiosksLeft + 1.5 * hutSpacing - 6,
      y: groundY - hutSize - (compact ? 62 : 44),
    },
  ];

  return {
    width,
    height,
    compact,
    groundY,
    tower,
    pool,
    hutSize,
    resorts,
    kiosks,
    labels,
    positions,
  };
}

function HotelTower({ tower, groundY }) {
  const { left, top, width, cellWidth, cellHeight } = tower;
  return (
    <>
      <rect
        x={left - 6}
        y={top - 8}
        width={width + 12}
        height={groundY - top + 8}
        rx={4}
        fill="#fff"
        stroke="#d3e2ea"
        strokeWidth="1.5"
      />
      <rect x={left - 11} y={top - 14} width={width + 22} height={8} rx={3} fill="#1e3a5f" />
      <rect
        x={left + ENTRANCE.firstColumn * cellWidth + 3}
        y={groundY - ENTRANCE.rows * cellHeight + 4}
        width={ENTRANCE.columns * cellWidth - 6}
        height={ENTRANCE.rows * cellHeight - 4}
        rx={3}
        fill="#0a7f9c"
      />
    </>
  );
}

function Pool({ pool, groundY }) {
  return (
    <>
      <rect
        x={pool.left - 8}
        y={groundY}
        width={pool.width + 16}
        height={pool.height + 16}
        rx={10}
        fill="#fff"
      />
      <rect
        x={pool.left - 3}
        y={groundY}
        width={pool.width + 6}
        height={pool.height + 10}
        rx={8}
        fill="#bfe6f1"
      />
    </>
  );
}

function ResortHut({ x, y, size, groundY }) {
  const color = '#b86f00';
  const halfRoof = size / 2 + 5;
  const roofHeight = size * 0.7;
  return (
    <>
      <path
        d={`M${x - 5} ${y - 1}l${halfRoof} ${-roofHeight}l${halfRoof} ${roofHeight}z`}
        fill={color}
      />
      <path
        d={`M${x + 3} ${y + size}V${groundY}M${x + size - 3} ${y + size}V${groundY}`}
        stroke={color}
        strokeWidth="2.5"
      />
    </>
  );
}

/** `lean` is 1 for a palm leaning right and -1 for one leaning left. */
function PalmTree({ x, groundY, lean }) {
  const crownX = x + 2 * lean;
  return (
    <>
      <path
        d={`M${x} ${groundY}q${8 * lean} -60 ${2 * lean} -118`}
        stroke="#a98a5b"
        strokeWidth="7"
        fill="none"
      />
      {PALM_LEAF_ANGLES.map((angle) => (
        <ellipse
          key={angle}
          cx={crownX}
          cy={groundY - 142}
          rx="8"
          ry="27"
          fill="#57b384"
          transform={`rotate(${angle} ${crownX} ${groundY - 118})`}
        />
      ))}
    </>
  );
}

function Scenery({ layout }) {
  const { width, height, compact, groundY, tower, pool, hutSize, resorts, kiosks } = layout;

  return (
    <>
      <rect y={groundY} width={width} height={height} fill="#e8dcc0" />
      <Sun x={width * 0.8} y={height * 0.17} radius={compact ? 26 : 44} />
      <HotelTower tower={tower} groundY={groundY} />
      <Pool pool={pool} groundY={groundY} />
      {resorts.map(({ id, x, y }) => (
        <ResortHut key={id} x={x} y={y} size={hutSize} groundY={groundY} />
      ))}
      {kiosks.map(({ id, x, y }) => (
        <rect key={id} x={x - 3} y={y - 9} width={hutSize + 6} height={9} rx={3} fill="#6f5fae" />
      ))}
      {!compact && (
        <>
          <PalmTree x={width * 0.4} groundY={groundY} lean={1} />
          <PalmTree x={width * 0.96} groundY={groundY} lean={-1} />
        </>
      )}
    </>
  );
}

function Labels({ layout, filters }) {
  return layout.labels.map(({ group, x, y }) => (
    <SceneLabel
      key={group}
      dimension="group"
      value={group}
      x={x}
      y={y}
      align="center"
      filters={filters}
    >
      {GROUPS[group].label}
    </SceneLabel>
  ));
}

export const typesScene = {
  stageClass: 'stage--framed-windows',
  computeLayout,
  Scenery,
  Labels,
};
