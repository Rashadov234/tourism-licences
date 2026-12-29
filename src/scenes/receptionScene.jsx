import { ESTABLISHMENTS, sortEstablishments } from '../utils/establishments';
import { SceneText, Sun } from './sceneHelpers';

// 13 × 11 windows, minus a 3 × 2 entrance, is exactly 137.
const COLUMNS = 13;
const ROWS = 11;
const ENTRANCE = { firstColumn: 5, columns: 3, firstRow: 9, rows: 2 };

const isEntrance = (row, column) =>
  row >= ENTRANCE.firstRow &&
  column >= ENTRANCE.firstColumn &&
  column < ENTRANCE.firstColumn + ENTRANCE.columns;

function computeLayout({ width, height }) {
  const groundY = height - 34;
  const cell = Math.min((groundY - 70) / ROWS, (width - 36) / (COLUMNS + 1));
  const facadeWidth = COLUMNS * cell;
  const left = (width - facadeWidth) / 2;
  const top = groundY - ROWS * cell - 4;

  const positions = {};
  const oldestFirst = sortEstablishments(ESTABLISHMENTS, 'oldest');
  let next = 0;

  for (let row = 0; row < ROWS; row += 1) {
    for (let column = 0; column < COLUMNS; column += 1) {
      if (isEntrance(row, column)) continue;
      positions[oldestFirst[next].id] = {
        x: left + column * cell + cell * 0.17,
        y: top + row * cell + cell * 0.14,
        width: cell * 0.66,
        height: cell * 0.72,
      };
      next += 1;
    }
  }

  return { width, height, groundY, cell, facadeWidth, left, top, positions };
}

function Tree({ x, groundY, scale }) {
  return (
    <>
      <path d={`M${x} ${groundY}v${-26 * scale}`} stroke="#8fb8a4" strokeWidth={4 * scale} />
      <circle cx={x} cy={groundY - 40 * scale} r={20 * scale} fill="#bfe0cf" />
      <circle cx={x + 10 * scale} cy={groundY - 30 * scale} r={14 * scale} fill="#a5d3bb" />
    </>
  );
}

function Entrance({ x, y, cell, groundY }) {
  const doorY = y + cell * 0.35;
  const door = { y: doorY, width: cell * 1.1, height: groundY - doorY, rx: 3, fill: '#0a7f9c' };
  const awning = `M${x - cell * 0.12} ${y + cell * 0.36}h${cell * 3.24}l${-cell * 0.2} ${-cell * 0.34}h${-cell * 2.84}z`;

  return (
    <>
      <rect x={x} y={y} width={3 * cell} height={groundY - y} rx={4} fill="#dcecf2" />
      <rect x={x + cell * 0.35} {...door} />
      <rect x={x + cell * 1.55} {...door} />
      <path d={awning} fill="#f59e0b" />
    </>
  );
}

function Scenery({ layout }) {
  const { width, height, groundY, cell, facadeWidth, left, top } = layout;
  const hasRoomForAllTrees = left > 110;

  return (
    <>
      <rect y={groundY} width={width} height={height} fill="#e3eff4" />
      <Sun x={width * 0.87} y={height * 0.16} radius={Math.min(42, width * 0.07)} />

      <Tree x={left * 0.35} groundY={groundY} scale={1.2} />
      {hasRoomForAllTrees && (
        <>
          <Tree x={left * 0.72} groundY={groundY} scale={1.7} />
          <Tree x={width - left * 0.45} groundY={groundY} scale={1.8} />
        </>
      )}
      <Tree x={width - left * 0.15} groundY={groundY} scale={1.1} />

      <rect
        x={left - 10}
        y={top - 12}
        width={facadeWidth + 20}
        height={groundY - top + 12}
        rx={6}
        fill="#fff"
        stroke="#d3e2ea"
        strokeWidth="1.5"
      />
      <rect x={left - 18} y={top - 20} width={facadeWidth + 36} height={11} rx={4} fill="#1e3a5f" />
      <Entrance
        x={left + ENTRANCE.firstColumn * cell}
        y={top + ENTRANCE.firstRow * cell}
        cell={cell}
        groundY={groundY}
      />
      <SceneText x={width / 2} y={top - 28} textAnchor="middle" fontSize={Math.min(26, cell * 0.7)}>
        Hotel 137
      </SceneText>
    </>
  );
}

export const receptionScene = { stageClass: 'stage--framed-windows', computeLayout, Scenery };
