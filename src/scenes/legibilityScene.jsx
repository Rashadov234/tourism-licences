import { ESTABLISHMENTS, TOTAL } from '../utils/establishments';
import { isCompact, SceneText } from './sceneHelpers';

const PAGE_TOP = 12;
const LONGEST_NAME = 26; // names this long or longer fill the whole line

function computeLayout({ width, height }) {
  const compact = isCompact(width);
  const columns = compact ? 4 : 5;
  const rows = Math.ceil(TOTAL / columns);
  const margin = compact ? 10 : 34;
  const textLeft = margin + (compact ? 8 : 22);
  const linesTop = compact ? 44 : 54;
  const columnWidth = (width - 2 * margin - (compact ? 16 : 44)) / columns;
  const rowHeight = (height - linesTop - 28) / rows;
  const fullLineWidth = columnWidth - (compact ? 8 : 18);
  const positions = {};

  // Registry order: down the first column, then the next.
  ESTABLISHMENTS.forEach(({ id, nameEn }, index) => {
    positions[id] = {
      x: textLeft + Math.floor(index / rows) * columnWidth,
      y: linesTop + (index % rows) * rowHeight,
      width: fullLineWidth * (0.62 + 0.38 * Math.min(1, nameEn.length / LONGEST_NAME)),
      height: rowHeight * 0.62,
    };
  });

  return { width, height, compact, margin, textLeft, positions };
}

function Scenery({ layout }) {
  const { width, height, compact, margin, textLeft } = layout;
  const pageWidth = width - 2 * margin;

  return (
    <>
      <rect
        x={margin - 6}
        y={PAGE_TOP + 4}
        width={pageWidth}
        height={height - 28}
        rx={4}
        fill="#dfe9ef"
        transform={`rotate(.8 ${width / 2} ${height / 2})`}
      />
      <rect
        x={margin}
        y={PAGE_TOP}
        width={pageWidth}
        height={height - 26}
        rx={4}
        fill="#fff"
        stroke="#d3e2ea"
      />
      <SceneText x={textLeft} y={compact ? 34 : 40} fontSize={compact ? 14 : 17}>
        Registry of licensed establishments
      </SceneText>
    </>
  );
}

export const legibilityScene = { stageClass: 'stage--paper', computeLayout, Scenery };
