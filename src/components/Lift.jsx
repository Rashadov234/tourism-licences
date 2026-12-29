import { CLASSIFICATIONS } from '../constants/categories';
import { getLiftPosition } from '../scenes/gradesScene';

/** The lift of the "Stars" stage. `layout` is null until the stage has been measured. */
export default function Lift({ layout, floor }) {
  if (!layout) return <div className="lift" aria-hidden="true" />;

  const { x, y } = getLiftPosition(layout, floor);
  return (
    <div className="lift" style={{ transform: `translate(${x}px,${y}px)` }} aria-hidden="true">
      {CLASSIFICATIONS[floor].floorSign}
    </div>
  );
}
