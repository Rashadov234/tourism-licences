import { ESTABLISHMENTS } from '../utils/establishments';
import { GROUP_KEYS } from '../constants/categories';

/** Below this stage width the scenes switch to their compact layout. */
const COMPACT_STAGE_WIDTH = 600;

export const isCompact = (stageWidth) => stageWidth < COMPACT_STAGE_WIDTH;

/** Every establishment with the given value, e.g. ('year', 2007). */
export function getEstablishments(dimension, value) {
  return ESTABLISHMENTS.filter((establishment) => establishment[dimension] === value);
}

/** Sort comparers that keep windows of the same type (same colour) together. */
export const byGroupName = (a, b) => a.typeGroup.localeCompare(b.typeGroup);
export const byGroupOrder = (a, b) =>
  GROUP_KEYS.indexOf(a.typeGroup) - GROUP_KEYS.indexOf(b.typeGroup);

export function Sun({ x, y, radius }) {
  return <circle cx={x} cy={y} r={radius} fill="#fde2ac" />;
}

/** Text drawn inside a scene's SVG. */
export function SceneText({ children, ...svgProps }) {
  return (
    <text fontFamily="Cairo,sans-serif" fontWeight="800" fill="#1e3a5f" {...svgProps}>
      {children}
    </text>
  );
}
