import { lazy, Suspense, useRef } from 'react';
import CTA from './components/CTA';
import Interlude from './components/Interlude';
import LeaderLine from './components/LeaderLine';
import Loader from './components/Loader';
import OpenTitle from './components/OpenTitle';
import PartPanel from './components/PartPanel';
import PartsText from './components/PartsText';
import ProgressRail from './components/ProgressRail';
import ScrollHint from './components/ScrollHint';
import SummaryPlate from './components/SummaryPlate';
import { useScrollTimeline } from './hooks/useScrollTimeline';
import { useSmoothScroll } from './hooks/useSmoothScroll';

const Scene = lazy(() => import('./three/Scene'));

/** The scroll driven 3D experience: loader, opening, dissection and summary. */
export default function Journey() {
  const stage = useRef<HTMLElement>(null);
  useSmoothScroll();
  useScrollTimeline(stage);

  return (
    <>
      <div className="journey">
        <main ref={stage} className="stage">
          <PartsText />
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
          <ScrollHint />
          <OpenTitle />
          <LeaderLine />
          <PartPanel />
          <Interlude />
          <SummaryPlate />
          <CTA />
          <ProgressRail />
        </main>
      </div>
      <Loader />
    </>
  );
}
