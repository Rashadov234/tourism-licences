import { useMemo, useRef, useState } from 'react';
import { useStageSize } from '../hooks/useStageSize';
import { useI18n } from '../i18n';
import { SCENES } from '../scenes';
import EstablishmentWindows from './EstablishmentWindows';
import Lift from './Lift';
import WindowTooltip from './WindowTooltip';

/**
 * The box where one view's 137 windows live.
 *
 * Layers, back to front: scenery (SVG), labels, lift, windows, tooltip.
 * `view` also names the stage's windows (see getWindowElementId).
 * The stage is always laid out left to right, so the scenes' coordinates work in
 * both languages; the labels and tooltip inside it follow the page's language.
 */
export default function Stage({ view, filters, liftFloor, onOpenRoom }) {
  const { lang } = useI18n();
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
      dir="ltr"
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
        lang={lang}
        onOpen={onOpenRoom}
      />

      <WindowTooltip {...tooltip} stageRef={stageRef} />
    </div>
  );
}
