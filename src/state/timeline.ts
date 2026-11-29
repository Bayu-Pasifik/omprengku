import { content, type Range } from '../data/content';
import { motion } from './store';

export const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/** 0..1 position of the scroll progress inside a range. */
export const within = ([start, end]: Range, value = motion.progress) =>
  clamp01((value - start) / (end - start));

/** Index of the part under the scroll position, or -1 between sections. */
export const activePartIndex = () =>
  content.parts.findIndex(
    ({ range }) => motion.progress >= range[0] && motion.progress < range[1],
  );

export const smooth = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

/** 0 while open, 1 once the lid has shut again; done early so the closed tray can be seen. */
export function closingAmount() {
  const [start, end] = content.timeline.closing;
  return smooth(within([start, start + (end - start) * 0.75]));
}
