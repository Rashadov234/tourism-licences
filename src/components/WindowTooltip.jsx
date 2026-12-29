import { useLayoutEffect, useRef } from 'react';
import { getLabel } from '../constants/categories';
import { ESTABLISHMENTS } from '../utils/establishments';

const EDGE_GAP = 6;
const WINDOW_GAP = 8;

/** Centres the tooltip above the window, or below it when there is no room. */
function getTooltipPosition(tooltip, windowElement, stage) {
  const windowRect = windowElement.getBoundingClientRect();
  const stageRect = stage.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = tooltip;

  const centeredX = windowRect.x - stageRect.x + windowRect.width / 2 - width / 2;
  const x = Math.max(EDGE_GAP, Math.min(stageRect.width - width - EDGE_GAP, centeredX));

  const above = windowRect.y - stageRect.y - height - WINDOW_GAP;
  const below = windowRect.bottom - stageRect.y + WINDOW_GAP;
  return { x, y: above < 4 ? below : above };
}

export default function WindowTooltip({ windowElement, isVisible, stageRef }) {
  const tooltipRef = useRef(null);
  const establishment =
    windowElement && ESTABLISHMENTS.find(({ id }) => id === windowElement.dataset.establishmentId);

  useLayoutEffect(() => {
    if (!windowElement || !isVisible) return;
    const { x, y } = getTooltipPosition(tooltipRef.current, windowElement, stageRef.current);
    tooltipRef.current.style.transform = `translate(${x}px,${y}px)`;
  }, [windowElement, isVisible, stageRef]);

  return (
    <div
      ref={tooltipRef}
      className={`window-tooltip ${isVisible ? 'window-tooltip--visible' : ''}`}
      role="status"
    >
      {establishment && (
        <>
          <b className="window-tooltip__name">{establishment.nameEn}</b>
          {getLabel('classification', establishment.classification)},{' '}
          {getLabel('governorate', establishment.governorate)}, {establishment.year}
        </>
      )}
    </div>
  );
}
