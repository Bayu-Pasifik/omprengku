import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { useEffect } from 'react';
import { prefersReducedMotion } from './useMediaQuery';
import { getPhase, subscribe } from '../state/store';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;

export function scrollToPosition(top: number) {
  if (lenis) lenis.scrollTo(top, { duration: 1.4, immediate: prefersReducedMotion() });
  else window.scrollTo({ top });
}

const isLocked = () => ['loading', 'ready', 'opening'].includes(getPhase());

/** Lenis driven by the GSAP ticker; scrolling stays locked until the tray has opened. */
export function useSmoothScroll() {
  useEffect(() => {
    history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    const instance = new Lenis({ smoothWheel: !prefersReducedMotion() });
    lenis = instance;
    instance.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    let locked: boolean | null = null;
    const sync = () => {
      const next = isLocked();
      if (next === locked) return;
      locked = next;
      document.documentElement.classList.toggle('is-locked', next);
      if (next) instance.stop();
      else instance.start();
    };
    sync();
    const unsubscribe = subscribe(sync);

    return () => {
      unsubscribe();
      gsap.ticker.remove(tick);
      instance.destroy();
      lenis = null;
      document.documentElement.classList.remove('is-locked');
    };
  }, []);
}
