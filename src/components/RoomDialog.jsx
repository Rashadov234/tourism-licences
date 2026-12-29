import { useLayoutEffect, useRef } from 'react';
import { prefersReducedMotion } from '../utils/motion';
import { getWindowElementId } from './EstablishmentWindows';
import RoomDetails from './RoomDetails';
import { useI18n } from '../i18n';

const GROW_MS = 480;

/** Grows the dialog out of the element that was clicked. */
function growFrom(originElement, dialog) {
  const from = originElement.getBoundingClientRect();
  const to = dialog.getBoundingClientRect();
  const moveX = from.x + from.width / 2 - to.x - to.width / 2;
  const moveY = from.y + from.height / 2 - to.y - to.height / 2;
  const scale = `${from.width / to.width},${from.height / to.height}`;

  return dialog.animate(
    [
      { transform: `translate(${moveX}px,${moveY}px) scale(${scale})` },
      { transform: 'none' },
    ],
    { duration: GROW_MS, easing: 'cubic-bezier(.2,.8,.2,1)' },
  );
}

/** A small bounce that shows which window the visitor just left. */
function bounceWindow(scope, establishmentId) {
  if (prefersReducedMotion()) return;
  const element = document.getElementById(getWindowElementId(scope, establishmentId));
  if (!element) return;
  const { transform } = element.style;
  element.animate([{ transform: `${transform} scale(2.2)` }, { transform }], {
    duration: 500,
    easing: 'ease-out',
  });
}

/** The establishment's details, grown out of the window that was clicked. */
export default function RoomDialog({ room, onStep, onOpenCategory, onClose }) {
  const { dir } = useI18n();
  const dialogRef = useRef(null);
  const contentRef = useRef(null);

  // Runs for every room, including "Previous" and "Next".
  useLayoutEffect(() => {
    if (!room) return undefined;
    const dialog = dialogRef.current;

    if (!dialog.open) dialog.showModal();
    contentRef.current.scrollTop = 0;

    const { originElement } = room;
    if (prefersReducedMotion() || !originElement) return undefined;

    const animation = growFrom(originElement, dialog);
    return () => animation.cancel();
  }, [room]);

  const close = () => dialogRef.current.close();

  const handleClose = () => {
    bounceWindow(room.scope, room.establishment.id);
    onClose();
  };

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) close();
  };

  // "Next" sits on the side reading goes towards: right in English, left in Arabic.
  const handleKeyDown = (event) => {
    const forward = dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
    const backward = dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft';
    if (event.key === forward) onStep(1);
    if (event.key === backward) onStep(-1);
  };

  const establishment = room?.establishment;

  return (
    <dialog
      ref={dialogRef}
      className="room"
      aria-labelledby="room-name"
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
      onClose={handleClose}
    >
      {establishment && (
        <div ref={contentRef} className="room__content">
          <RoomDetails
            establishment={establishment}
            position={room.neighbours.indexOf(establishment) + 1}
            total={room.neighbours.length}
            onStep={onStep}
            onClose={close}
            onOpenCategory={(dimension, value) => {
              close();
              onOpenCategory(dimension, value);
            }}
          />
        </div>
      )}
    </dialog>
  );
}
