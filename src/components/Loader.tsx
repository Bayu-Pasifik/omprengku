import { useProgress } from '@react-three/drei';
import { useEffect, useRef, useState } from 'react';
import { content } from '../data/content';
import { isModelReady, setPhase, useStore } from '../state/store';
import LoaderLid from './LoaderLid';
import { matchCut } from './matchCut';
import './Loader.css';

const MIN_VISIBLE_MS = 1200;
const FONT_TIMEOUT_MS = 4000;

export default function Loader() {
  const { progress } = useProgress();
  const modelReady = useStore(isModelReady);
  const [fontsReady, setFontsReady] = useState(false);
  const [timeUp, setTimeUp] = useState(false);
  const [gone, setGone] = useState(false);
  const peak = useRef(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setTimeUp(true), MIN_VISIBLE_MS);
    // A blocked font request must not keep the page behind the loader forever.
    const fallback = window.setTimeout(() => setFontsReady(true), FONT_TIMEOUT_MS);
    void document.fonts.ready.then(() => setFontsReady(true));
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(fallback);
    };
  }, []);

  const done = modelReady && fontsReady && timeUp;
  // The loading manager can restart its count, so the shown value never moves backwards.
  peak.current = Math.max(peak.current, modelReady ? 100 : Math.min(progress, 95));
  const percent = Math.round(peak.current);

  useEffect(() => {
    if (!done || !root.current) return;
    const timeline = matchCut(root.current, () => {
      setPhase('ready');
      setGone(true);
    });
    return () => void timeline.kill();
  }, [done]);

  if (gone) return null;

  return (
    <div ref={root} className="loader" role="status" aria-live="polite">
      <LoaderLid percent={percent} />
      <p className="loader__text">{content.ui.loading}</p>
      <p className="loader__percent">{percent}%</p>
    </div>
  );
}
