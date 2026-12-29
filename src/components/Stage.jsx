import { useMemo, useRef, useState } from 'react';
import { useStageSize } from '../hooks/useStageSize';
import { SCENES } from '../scenes';
import EstablishmentWindows from './EstablishmentWindows';
import Lift from './Lift';
import WindowTooltip from './WindowTooltip';

/**
 * The box where one view's 137 windows live.
 *
 * Layers, back to front: scenery (SVG), labels, lift, windows, tooltip.
 * `view` also names the stage's windows (see getWindowElementId).
 */
export default function Stage({ view, filters, liftFloor, onOpenRoom }) {
  const stageRef = useRef(null);
  const size = useStageSize(stageRef);
  const [tooltip, setTooltip] = useState({ windowElement: null, isVisible: false });

  const scene = SCENES[view];
  const layout = useMemo(() => size && scene.computeLayout(size), [size, scene]);
  const { Scenery, Labels } = scene;

  // The last window is kept while hiding, so the tooltip fades out with its text.
  const hideTooltip = () => setTooltip((current) => ({ ...current, isVisible: false }));

  const updateTooltip = (event) => {
    const windowElement = event.target.closest('.window');
    if (windowElement) setTooltip({ windowElement, isVisible: true });
    else hideTooltip();
  };

  return (
    <div
      ref={stageRef}
      className={`box stage ${scene.stageClass ?? ''}`}
      onPointerOver={updateTooltip}
      onFocus={updateTooltip}
      onPointerLeave={hideTooltip}
    >
      <svg
        className="stage__scenery"
        viewBox={size ? `0 0 ${size.width} ${size.height}` : undefined}
        aria-hidden="true"
      >
        {layout && <Scenery layout={layout} filters={filters} />}
      </svg>

      <div className="stage__labels">
        {layout && Labels && <Labels layout={layout} filters={filters} />}
      </div>

      {view === 'grades' && <Lift layout={layout} floor={liftFloor} />}

      <EstablishmentWindows
        scope={view}
        positions={layout?.positions}
        litIds={filters.litIds}
        onOpen={onOpenRoom}
      />

      <WindowTooltip {...tooltip} stageRef={stageRef} />
    </div>
  );
}
