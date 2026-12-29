import lebanonMap from '../data/lebanonMap.json';
import { getLabel, getMobileLabel } from '../constants/categories';
import { useI18n } from '../i18n';
import SceneLabel from '../components/SceneLabel';
import { byGroupName, getEstablishments, isCompact } from './sceneHelpers';

// "Map units" are the coordinates used by the shapes in lebanonMap.json.
const MAP_LEFT = -215; // leaves room for the sea, west of the coast
const MAP_WIDTH = 965;
const MAP_HEIGHT = 845;
const MAP_TOP = 14;

const SEA_CLUSTER_RIGHT = 20;
const BEIRUT_COLUMNS = 6;
const UNPLACED_COLUMNS = 7;
const WAVE_COUNT = 9;

/** `count` points in rows of `columns`, starting at (left, top). */
function createGrid({ count, columns, left, top, spacing }) {
  return Array.from({ length: count }, (_, index) => ({
    x: left + (index % columns) * spacing,
    y: top + Math.floor(index / columns) * spacing,
  }));
}

function computeLayout({ width, height }) {
  const compact = isCompact(width);
  const scale = Math.min((height - 20) / MAP_HEIGHT, (width - 10) / MAP_WIDTH);
  const offsetX = (width - MAP_WIDTH * scale) / 2 - MAP_LEFT * scale;
  const offsetY = (height - MAP_HEIGHT * scale) / 2 - MAP_TOP * scale;
  const toStage = ({ x, y }) => ({ x: offsetX + x * scale, y: offsetY + y * scale });

  const windowSize = Math.max(7, lebanonMap.windowSpacing * scale * 0.76);
  const clusterSpacing = Math.max(lebanonMap.windowSpacing, (windowSize + 2) / scale);
  const beirutLeft = SEA_CLUSTER_RIGHT - clusterSpacing * 5;
  const unplacedLeft = SEA_CLUSTER_RIGHT - clusterSpacing * 6;

  // Beirut and the unplaced licences sit at sea; the others inside their governorate.
  const pointsByGovernorate = {
    ...lebanonMap.windowPoints,
    beirut: createGrid({
      count: getEstablishments('governorate', 'beirut').length,
      columns: BEIRUT_COLUMNS,
      left: beirutLeft,
      top: 470,
      spacing: clusterSpacing,
    }),
    unspecified: createGrid({
      count: getEstablishments('governorate', 'unspecified').length,
      columns: UNPLACED_COLUMNS,
      left: unplacedLeft,
      top: 62,
      spacing: clusterSpacing,
    }),
  };

  const positions = {};
  Object.entries(pointsByGovernorate).forEach(([governorate, points]) => {
    getEstablishments('governorate', governorate)
      .sort(byGroupName)
      .forEach(({ id }, index) => {
        const center = toStage(points[index]);
        positions[id] = {
          x: center.x - windowSize / 2,
          y: center.y - windowSize / 2,
          width: windowSize,
          height: windowSize,
        };
      });
  });

  const labels = [
    { governorate: 'north', x: 345, y: 95, align: 'right' },
    { governorate: 'mount-lebanon', x: 235, y: 345, align: 'right' },
    { governorate: 'beirut', x: beirutLeft - 10, y: 412, align: 'left' },
    { governorate: 'unspecified', x: unplacedLeft - 10, y: 2, align: 'left' },
    { governorate: 'south', x: 105, y: 650, align: 'right' },
    compact
      ? { governorate: 'bekaa', x: 735, y: 480, align: 'right' }
      : { governorate: 'bekaa', x: 590, y: 480, align: 'left' },
  ].map((label) => ({ ...label, ...toStage(label) }));

  return {
    width,
    height,
    compact,
    scale,
    offsetX,
    offsetY,
    positions,
    labels,
    beirutLine: {
      from: toStage({ x: 28 + clusterSpacing * 0.6, y: 500 }),
      to: toStage({ x: lebanonMap.beirut.x + 8, y: lebanonMap.beirut.y + 10 }),
    },
  };
}

function Waves({ width, height }) {
  return Array.from({ length: WAVE_COUNT }, (_, index) => {
    // Spreads the waves over the left third without a visible pattern.
    const x = (((index * 137) % 100) / 100) * width * 0.34;
    const y = 30 + (index * (height - 60)) / WAVE_COUNT;
    return (
      <path
        key={index}
        d={`M${x} ${y}q6 -6 12 0t12 0t12 0`}
        fill="none"
        stroke="#c4e1ea"
        strokeWidth="2"
      />
    );
  });
}

function Scenery({ layout, filters }) {
  const { width, height, scale, offsetX, offsetY, beirutLine } = layout;
  const { from, to } = beirutLine;

  return (
    <>
      <rect width={width} height={height} fill="#edf7fa" />
      <Waves width={width} height={height} />

      <g transform={`translate(${offsetX} ${offsetY}) scale(${scale})`}>
        {lebanonMap.districts.map(({ governorate, path }) => (
          <path
            key={path}
            d={path}
            className={`map-district ${
              filters.isSelected('governorate', governorate) ? 'map-district--selected' : ''
            }`}
            onClick={() => filters.toggle('governorate', governorate)}
          />
        ))}
      </g>

      <path
        d={`M${from.x} ${from.y}L${to.x} ${to.y}`}
        stroke="#1e3a5f"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <circle cx={to.x} cy={to.y} r="4" fill="#1e3a5f" />
    </>
  );
}

function Labels({ layout, filters }) {
  const { lang } = useI18n();
  return layout.labels.map(({ governorate, x, y, align }) => {
    const label = getLabel('governorate', governorate, lang);
    const mobileLabel = getMobileLabel('governorate', governorate, lang);
    return (
      <SceneLabel
        key={governorate}
        dimension="governorate"
        value={governorate}
        x={x}
        y={y}
        align={align}
        filters={filters}
      >
        {layout.compact ? mobileLabel : label}
      </SceneLabel>
    );
  });
}

export const mapScene = { computeLayout, Scenery, Labels };
