import { useMemo, useRef, useState } from 'react';
import { useSceneryTransition } from '../hooks/useSceneryTransition';
import { useStageSize } from '../hooks/useStageSize';
import { SCENES } from '../scenes';
import EstablishmentWindows from './EstablishmentWindows';
import Lift from './Lift';
import WindowTooltip from './WindowTooltip';

/**
 * The box where the 137 windows live.
 *
 * Layers, back to front: scenery (SVG), labels, lift, windows, tooltip.
 * On navigation the windows fly to the new scene at once, while the scenery and
 * labels of the old scene fade out and are then replaced (see useSceneryTransition).
 */
export default function Stage({ scope, navigation, filters, liftFloor, onOpenRoom }) {
  const stageRef = useRef(null);
  const size = useStageSize(stageRef, navigation.id);
  const { sceneryView, isFading } = useSceneryTransition(navigation);
  const [tooltip, setTooltip] = useState({ windowElement: null, isVisible: false });

  const scene = SCENES[navigation.view];
  const layout = useMemo(() => size && scene.computeLayout(size), [size, scene]);

  const sceneryScene = SCENES[sceneryView];
  const sceneryLayout = useMemo(
    () => size && sceneryScene.computeLayout(size),
    [size, sceneryScene],
  );

  const { Scenery, Labels } = sceneryScene;
  const fadeClass = isFading ? 'is-faded-out' : '';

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
        className={`stage__scenery ${fadeClass}`}
        viewBox={size ? `0 0 ${size.width} ${size.height}` : undefined}
        aria-hidden="true"
      >
        {sceneryLayout && <Scenery layout={sceneryLayout} filters={filters} />}
      </svg>

      <div className={`stage__labels ${fadeClass}`}>
        {sceneryLayout && Labels && <Labels layout={sceneryLayout} filters={filters} />}
      </div>

      <Lift layout={navigation.view === 'grades' ? layout : null} floor={liftFloor} />

      <EstablishmentWindows
        scope={scope}
        positions={layout?.positions}
        isStaggered={navigation.id !== size?.navigationId}
        litIds={filters.litIds}
        onOpen={onOpenRoom}
      />

      <WindowTooltip {...tooltip} stageRef={stageRef} />
    </div>
  );
}
