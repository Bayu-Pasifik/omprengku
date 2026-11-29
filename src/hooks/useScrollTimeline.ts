import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, type RefObject } from 'react';
import { content } from '../data/content';
import { setProgress } from '../state/store';
import { prefersReducedMotion } from './useMediaQuery';
import { scrollToPosition } from './useSmoothScroll';

gsap.registerPlugin(ScrollTrigger);

let master: ScrollTrigger | null = null;

/** Scrolls to a point on the master timeline, used by the progress rail. */
export function jumpToProgress(progress: number) {
  if (master) scrollToPosition(master.start + (master.end - master.start) * progress);
}

/** The single pin and scrubbed master timeline that drives the whole journey. */
export function useScrollTimeline(stage: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const proxy = { progress: 0 };
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: stage.current,
          start: 'top top',
          end: () => `+=${window.innerHeight * (content.timeline.screens - 1)}`,
          pin: true,
          scrub: prefersReducedMotion() ? true : 0.6,
          invalidateOnRefresh: true,
        },
      });
      timeline.to(proxy, {
        progress: 1,
        duration: 1,
        ease: 'none',
        onUpdate: () => setProgress(proxy.progress),
      });
      master = timeline.scrollTrigger ?? null;
    });
    return () => {
      context.revert();
      master = null;
    };
  }, [stage]);
}
