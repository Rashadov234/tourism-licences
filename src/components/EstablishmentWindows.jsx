import { memo } from 'react';
import { GROUPS } from '../constants/categories';
import { ESTABLISHMENTS, getName } from '../utils/establishments';

/** Each stage has its own 137 windows, so ids carry the stage's scope. */
export const getWindowElementId = (scope, establishmentId) => `${scope}-window-${establishmentId}`;

function getWindowStyle(position) {
  return {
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
 * The 137 windows of one stage. They are never re-created: when the stage is
 * resized only their position changes, and the CSS transition on `.window` moves them.
 */
function EstablishmentWindows({ scope, positions, litIds, lang, onOpen }) {
  return (
    <div onKeyDown={handleArrowKeys}>
      {ESTABLISHMENTS.map((establishment) => {
        const { id, typeGroup, legibility } = establishment;
        const offClass = litIds.has(id) ? '' : 'window--off';

        return (
          <button
            key={id}
            id={getWindowElementId(scope, id)}
            type="button"
            className={`window window--${legibility} ${offClass}`}
            style={{
              '--window-color': GROUPS[typeGroup].color,
              ...(positions && getWindowStyle(positions[id])),
            }}
            data-establishment-id={id}
            aria-label={getName(establishment, lang)}
            onClick={(event) => onOpen(establishment, event.currentTarget, scope)}
          />
        );
      })}
    </div>
  );
}

export default memo(EstablishmentWindows);
