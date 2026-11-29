import gsap from 'gsap';
import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../hooks/useMediaQuery';

const SECONDS = 0.6;

/** Counts up the leading number of a value such as "150 g"; other text is shown as is. */
export default function FactValue({ value }: { value: string }) {
  const visual = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const match = /^(\d+)(.*)$/.exec(value);
    const element = visual.current;
    if (!match || !element || prefersReducedMotion()) return;
    const counter = { amount: 0 };
    const tween = gsap.to(counter, {
      amount: Number(match[1]),
      duration: SECONDS,
      ease: 'power3.out',
      onUpdate: () => {
        element.textContent = `${Math.round(counter.amount)}${match[2]}`;
      },
    });
    return () => void tween.kill();
  }, [value]);

  return (
    <span className="fact-value">
      <span ref={visual} aria-hidden="true">
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
