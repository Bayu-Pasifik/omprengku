import { useEffect } from 'react';
import { openTray } from '../state/openTray';

const KEYS = ['ArrowDown', 'PageDown', ' '];
const SWIPE_PX = 12;

/** While ready, the first scroll, swipe, tap or scroll key opens the tray. */
export function useOpenGesture(active: boolean) {
  useEffect(() => {
    if (!active) return;
    let startY = 0;
    const onWheel = (event: WheelEvent) => event.deltaY > 0 && openTray();
    const onKey = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLButtonElement || !KEYS.includes(event.key)) return;
      event.preventDefault();
      openTray();
    };
    const onTouchStart = (event: TouchEvent) => {
      startY = event.touches[0].clientY;
    };
    const onTouchMove = (event: TouchEvent) => {
      if (startY - event.touches[0].clientY > SWIPE_PX) openTray();
    };
    const onClick = () => openTray();

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('keydown', onKey);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('click', onClick);
    };
  }, [active]);
}
