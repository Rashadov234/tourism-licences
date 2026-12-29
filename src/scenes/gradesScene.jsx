import { CLASSIFICATION_KEYS, getLabel, getMobileLabel } from '../constants/categories';
import { useI18n } from '../i18n';
import SceneLabel from '../components/SceneLabel';
import { byGroupName, getEstablishments, isCompact } from './sceneHelpers';

const ROOF_HEIGHT = 26;
const WINDOWS_PER_ROW = 19; // fuller floors get a second row
const LIFT_HEIGHT = 38;
const SHAFT_WIDTH = 34;
const FIRST_POOL_FLOOR = CLASSIFICATION_KEYS.indexOf('grade-1');

function computeLayout({ width, height }) {
  const compact = isCompact(width);
  const buildingLeft = (compact ? 84 : 158) + 4;
  const windowsLeft = buildingLeft + 44;
  const floorHeight = (height - 36) / CLASSIFICATION_KEYS.length;
  const columnWidth = Math.min((width - windowsLeft - 14) / WINDOWS_PER_ROW, 30);
  const windowHeight = Math.min(floorHeight * 0.36, 18);
  const positions = {};

  const floors = CLASSIFICATION_KEYS.map((classification, index) => {
    const y = ROOF_HEIGHT + index * floorHeight;
    const establishments = getEstablishments('classification', classification).sort(byGroupName);
    const hasTwoRows = establishments.length > WINDOWS_PER_ROW;

    establishments.forEach(({ id }, position) => {
      const row = Math.floor(position / WINDOWS_PER_ROW);
      const rowOffset = hasTwoRows
        ? floorHeight * 0.09 + row * floorHeight * 0.44
        : (floorHeight - windowHeight) / 2;

      positions[id] = {
        x: windowsLeft + (position % WINDOWS_PER_ROW) * columnWidth,
        y: y + rowOffset,
        width: columnWidth * 0.76,
        height: windowHeight,
      };
    });

    return { classification, y, isPool: index >= FIRST_POOL_FLOOR, isOdd: index % 2 === 1 };
  });

  return { width, height, compact, buildingLeft, floorHeight, floors, positions };
}

/** Where the lift stops for a given classification. */
export function getLiftPosition(layout, classification) {
  const floor = layout.floors[CLASSIFICATION_KEYS.indexOf(classification)];
  return {
    x: layout.buildingLeft + 4,
    y: floor.y + (layout.floorHeight - 2 - LIFT_HEIGHT) / 2,
  };
}

function Floor({ floor, layout }) {
  const { width, buildingLeft, floorHeight } = layout;
  const roomColor = floor.isOdd ? '#fff' : '#f6fafc';

  return (
    <rect
      x={buildingLeft}
      y={floor.y}
      width={width - buildingLeft - 8}
      height={floorHeight - 2}
      fill={floor.isPool ? '#d8eef5' : roomColor}
      stroke={floor.isPool ? undefined : '#e3ebf1'}
    />
  );
}

function Scenery({ layout }) {
  const { width, buildingLeft, floorHeight, floors } = layout;
  const waterY = ROOF_HEIGHT + FIRST_POOL_FLOOR * floorHeight - 1;
  const waves = 'q8 -7 16 0t16 0'.repeat(Math.ceil((width - buildingLeft) / 32));

  return (
    <>
      {floors.map((floor) => (
        <Floor key={floor.classification} floor={floor} layout={layout} />
      ))}
      <path
        d={`M${buildingLeft - 8} ${ROOF_HEIGHT}h${width - buildingLeft}l-24 -18H${buildingLeft + 16}z`}
        fill="#1e3a5f"
      />
      <rect
        x={buildingLeft + 2}
        y={ROOF_HEIGHT}
        width={SHAFT_WIDTH}
        height={floors.length * floorHeight - 2}
        fill="#e9eff4"
      />
      <path d={`M${buildingLeft} ${waterY}${waves}`} fill="none" stroke="#0c9fc1" strokeWidth="3" />
    </>
  );
}

function Labels({ layout, filters }) {
  const { compact, floorHeight, floors } = layout;
  const { lang } = useI18n();

  return floors.map(({ classification, y }) => {
    const label = getLabel('classification', classification, lang);
    const mobileLabel = getMobileLabel('classification', classification, lang);
    return (
      <SceneLabel
        key={classification}
        dimension="classification"
        value={classification}
        x={2}
        y={y + floorHeight / 2 - (compact ? 11 : 13)}
        filters={filters}
      >
        {compact ? mobileLabel : label}
      </SceneLabel>
    );
  });
}

export const gradesScene = { stageClass: 'stage--with-lift', computeLayout, Scenery, Labels };
