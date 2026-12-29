import { memo, useMemo } from 'react';
import { GROUPS } from '../constants/categories';
import { ESTABLISHMENTS } from '../utils/establishments';

const STAGGER_MS = 3;

/** Each stage has its own 137 windows, so ids carry the stage's scope. */
export const getWindowElementId = (scope, establishmentId) => `${scope}-window-${establishmentId}`;

/** Windows leave one after another, starting from the top left of the new scene. */
function getMoveOrder(positions) {
  const distance = ({ id }) => positions[id].x + positions[id].y * 0.5;
  const sorted = [...ESTABLISHMENTS].sort((a, b) => distance(a) - distance(b));
  return new Map(sorted.map(({ id }, index) => [id, index]));
}

function getWindowStyle(position, delay) {
  return {
    '--move-delay': delay,
    transform: `translate(${position.x.toFixed(1)}px, ${position.y.toFixed(1)}px)`,
    width: `${position.width.toFixed(1)}px`,
    height: `${position.height.toFixed(1)}px`,
  };
}

/** Left and right arrows move the focus between lit windows. */
function handleArrowKeys(event) {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
  if (!step) return;
  const litWindows = [...event.currentTarget.querySelectorAll('.window:not(.window--off)')];
  const { length } = litWindows;
  litWindows[(litWindows.indexOf(event.target) + step + length) % length]?.focus();
}

/**
 * The 137 windows. They are never re-created: only their position changes,
 * and the CSS transition on `.window` turns that into movement.
 */
function EstablishmentWindows({ scope, positions, isStaggered, litIds, onOpen }) {
  const moveOrder = useMemo(() => positions && getMoveOrder(positions), [positions]);

  return (
    <div onKeyDown={handleArrowKeys}>
      {ESTABLISHMENTS.map((establishment) => {
        const { id, nameEn, group, legibility } = establishment;
        const delay = isStaggered && moveOrder ? `${moveOrder.get(id) * STAGGER_MS}ms` : '0s';
        const offClass = litIds.has(id) ? '' : 'window--off';

        return (
          <button
            key={id}
            id={getWindowElementId(scope, id)}
            type="button"
            className={`window window--${legibility} ${offClass}`}
            style={{
              '--window-color': GROUPS[group].color,
              ...(positions && getWindowStyle(positions[id], delay)),
            }}
            data-establishment-id={id}
            aria-label={nameEn}
            onClick={(event) => onOpen(establishment, event.currentTarget, scope)}
          />
        );
      })}
    </div>
  );
}

export default memo(EstablishmentWindows);
