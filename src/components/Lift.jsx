import { useState } from 'react';
import { CLASSIFICATIONS } from '../constants/categories';
import { getLiftPosition } from '../scenes/gradesScene';

/**
 * The lift of the "Stars" scene. `layout` is that scene's layout, or null in any
 * other scene: the lift then stays where it was, hidden by CSS.
 */
export default function Lift({ layout, floor }) {
  const [lastLayout, setLastLayout] = useState(null);
  if (layout && layout !== lastLayout) setLastLayout(layout);

  if (!lastLayout) return <div className="lift" aria-hidden="true" />;

  const { x, y } = getLiftPosition(lastLayout, floor);
  return (
    <div className="lift" style={{ transform: `translate(${x}px,${y}px)` }} aria-hidden="true">
      {CLASSIFICATIONS[floor].floorSign}
    </div>
  );
}
