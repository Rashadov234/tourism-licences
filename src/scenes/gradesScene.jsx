import { CLASSIFICATION_KEYS, getLabel, getShortLabel } from '../constants/categories';
import { useI18n } from '../i18n';
import SceneLabel from '../components/SceneLabel';
import { byGroupName, getEstablishments, isCompact } from './sceneHelpers';

/**
 * One floor per classification, top grade first. Each floor is a light band with the
 * grade's name on the left and one window per licence.
 */
const TOP = 6;
const BOTTOM = 6;
const WINDOWS_PER_ROW = 19; // fuller floors get a second row
const WINDOWS_INSET = 10;

function computeLayout({ width, height }) {
  const compact = isCompact(width);
  const floorsLeft = (compact ? 84 : 158) + 4;
  const windowsLeft = floorsLeft + WINDOWS_INSET;
  const floorHeight = (height - TOP - BOTTOM) / CLASSIFICATION_KEYS.length;
  const columnWidth = Math.min((width - windowsLeft - 14) / WINDOWS_PER_ROW, 30);
  const windowHeight = Math.min(floorHeight * 0.36, 18);
  const positions = {};

  const floors = CLASSIFICATION_KEYS.map((classification, index) => {
    const y = TOP + index * floorHeight;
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

    return { classification, y, isOdd: index % 2 === 1 };
  });

  return { width, height, compact, floorsLeft, floorHeight, floors, positions };
}

function Scenery({ layout }) {
  const { width, floorsLeft, floorHeight, floors } = layout;

  return floors.map(({ classification, y, isOdd }) => (
    <rect
      key={classification}
      x={floorsLeft}
      y={y}
      width={width - floorsLeft - 8}
      height={floorHeight - 2}
      fill={isOdd ? '#fff' : '#f6fafc'}
      stroke="#e3ebf1"
    />
  ));
}

function Labels({ layout, filters }) {
  const { compact, floorHeight, floors } = layout;
  const { lang } = useI18n();

  return floors.map(({ classification, y }) => (
    <SceneLabel
      key={classification}
      dimension="classification"
      value={classification}
      x={2}
      y={y + floorHeight / 2 - (compact ? 11 : 13)}
      filters={filters}
    >
      {compact
        ? getShortLabel('classification', classification, lang)
        : getLabel('classification', classification, lang)}
    </SceneLabel>
  ));
}

export const gradesScene = { computeLayout, Scenery, Labels };
