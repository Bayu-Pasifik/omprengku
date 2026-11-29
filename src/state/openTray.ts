import gsap from 'gsap';
import { prefersReducedMotion } from '../hooks/useMediaQuery';
import { getPhase, motion, setPhase } from './store';

const OPEN_SECONDS = 1.1;
const FADE_SECONDS = 0.35;
const done = () => setPhase('exploring');

/** ready -> opening -> exploring. Safe to call from any trigger; only the first one wins. */
export function openTray() {
  if (getPhase() !== 'ready') return;
  setPhase('opening');
  if (!prefersReducedMotion()) {
    gsap.to(motion, { open: 1, duration: OPEN_SECONDS, ease: 'power2.inOut', onComplete: done });
    return;
  }
  // Reduced motion: cross-fade to the opened tray instead of animating the lid.
  gsap
    .timeline({ onComplete: done })
    .to('.stage canvas', { opacity: 0, duration: FADE_SECONDS })
    .set(motion, { open: 1 })
    .to('.stage canvas', { opacity: 1, duration: FADE_SECONDS }, '+=0.1');
}
