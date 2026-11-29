import gsap from 'gsap';
import { useEffect, useRef } from 'react';
import { content } from '../data/content';
import { motion, useStore } from '../state/store';
import { activePartIndex, within } from '../state/timeline';
import './LeaderLine.css';

/** Thin line from the lifted food to its panel, drawn as the part comes into focus. */
export default function LeaderLine() {
  const index = useStore(activePartIndex);
  const path = useRef<SVGPathElement>(null);
  const dot = useRef<SVGCircleElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const part = content.parts[index];

  useEffect(() => {
    if (!part) return;
    const draw = () => {
      const panel = document.getElementById('part-panel');
      if (!panel || !path.current || !dot.current || !svg.current) return;
      const local = within(part.range);
      const amount = Math.min(within([0.1, 0.35], local), 1 - within([0.82, 0.95], local));
      const frame = svg.current.getBoundingClientRect();
      const box = panel.getBoundingClientRect();
      const { x, y, visible } = motion.anchor;
      const narrow = window.innerWidth < 900;
      const endX = narrow
        ? box.left + box.width / 2 - frame.left
        : (part.camera.side === 'left' ? box.right : box.left) - frame.left;
      const endY = (narrow ? box.top : box.top + box.height / 2) - frame.top;
      const bendX = narrow ? x : (x + endX) / 2;
      const bendY = narrow ? (y + endY) / 2 : endY;
      path.current.setAttribute('d', `M${x} ${y} L${bendX} ${bendY} L${endX} ${endY}`);
      path.current.style.strokeDashoffset = String(1 - amount);
      dot.current.setAttribute('cx', String(x));
      dot.current.setAttribute('cy', String(y));
      svg.current.style.opacity = visible && amount > 0 ? '1' : '0';
    };
    gsap.ticker.add(draw);
    return () => gsap.ticker.remove(draw);
  }, [part]);

  if (!part) return null;

  return (
    <svg ref={svg} className={`leader accent--${part.color}`} aria-hidden="true">
      <path ref={path} pathLength={1} />
      <circle ref={dot} r={7} />
    </svg>
  );
}
