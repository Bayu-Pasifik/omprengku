import gsap from 'gsap';
import { prefersReducedMotion } from '../hooks/useMediaQuery';
import { motion } from '../state/store';

/** Slides the loader lid onto the 3D lid, then dissolves the loader to reveal the scene. */
export function matchCut(root: HTMLElement, onDone: () => void) {
  const lid = root.querySelector<SVGElement>('.loader__lid');
  const rest = root.querySelectorAll('.loader__ring, .loader__steam, .loader__text, .loader__percent');
  const timeline = gsap.timeline({ onComplete: onDone });
  timeline.to(rest, { opacity: 0, duration: 0.25, ease: 'power2.out' });
  if (lid && motion.lid.width > 0 && !prefersReducedMotion()) {
    const from = lid.getBoundingClientRect();
    timeline.to(lid, {
      x: motion.lid.x - (from.left + from.width / 2),
      y: motion.lid.y - (from.top + from.height / 2),
      scale: motion.lid.width / from.width,
      duration: 0.7,
      ease: 'power2.inOut',
    });
  }
  timeline.to(root, { opacity: 0, duration: 0.45, ease: 'power2.inOut' });
  return timeline;
}
