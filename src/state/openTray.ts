import gsap from 'gsap';
import { getPhase, motion, setPhase } from './store';

const OPEN_SECONDS = 1.1;

/** ready -> opening -> exploring. Safe to call from any trigger; only the first one wins. */
export function openTray() {
  if (getPhase() !== 'ready') return;
  setPhase('opening');
  gsap.to(motion, {
    open: 1,
    duration: OPEN_SECONDS,
    ease: 'power2.inOut',
    onComplete: () => setPhase('exploring'),
  });
}
