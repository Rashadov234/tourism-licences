import { useLayoutEffect, useRef } from 'react';
import { GROUPS } from '../constants/categories';
import { prefersReducedMotion } from '../utils/motion';
import { getWindowElementId } from './EstablishmentWindows';
import RoomDetails from './RoomDetails';

const GROW_MS = 480;
const DOOR_DELAY_AFTER_GROW_MS = 560;
const DOOR_DELAY_MS = 180;
const DOOR_SWING_MS = 850;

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

function swingDoorOpen(door, delay) {
  door.style.visibility = '';
  const animation = door.animate(
    [{ transform: 'rotateY(0)' }, { transform: 'rotateY(-112deg)' }],
    { duration: DOOR_SWING_MS, delay, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'both' },
  );
  animation.onfinish = () => {
    door.style.visibility = 'hidden';
  };
  return animation;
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

/** Opens as a closed door that swings away to show the establishment's details. */
export default function RoomDialog({ room, onStep, onOpenCategory, onClose }) {
  const dialogRef = useRef(null);
  const doorRef = useRef(null);
  const contentRef = useRef(null);

  // Runs for every room, including "Previous" and "Next door".
  useLayoutEffect(() => {
    if (!room) return undefined;
    const dialog = dialogRef.current;
    const door = doorRef.current;

    if (!dialog.open) dialog.showModal();
    contentRef.current.scrollTop = 0;

    if (prefersReducedMotion()) {
      door.style.visibility = 'hidden';
      return undefined;
    }

    const { originElement } = room;
    const animations = [
      originElement && growFrom(originElement, dialog),
      swingDoorOpen(door, originElement ? DOOR_DELAY_AFTER_GROW_MS : DOOR_DELAY_MS),
    ];
    return () => animations.forEach((animation) => animation?.cancel());
  }, [room]);

  const close = () => dialogRef.current.close();

  const handleClose = () => {
    bounceWindow(room.scope, room.establishment.id);
    onClose();
  };

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) close();
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') onStep(1);
    if (event.key === 'ArrowLeft') onStep(-1);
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
        <>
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
          <div
            ref={doorRef}
            className="room__door"
            style={{ backgroundColor: GROUPS[establishment.group].color }}
          >
            <b className="room__door-number">{establishment.licenceNumber || '?'}</b>
            <span className="room__door-name">{establishment.nameEn}</span>
          </div>
        </>
      )}
    </dialog>
  );
}
