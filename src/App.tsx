import { lazy, Suspense, useRef } from 'react';
import Loader from './components/Loader';
import LeaderLine from './components/LeaderLine';
import OpenTitle from './components/OpenTitle';
import PartPanel from './components/PartPanel';
import ProgressRail from './components/ProgressRail';
import ScrollHint from './components/ScrollHint';
import { useScrollTimeline } from './hooks/useScrollTimeline';
import { useSmoothScroll } from './hooks/useSmoothScroll';

const Scene = lazy(() => import('./three/Scene'));

export default function App() {
  const stage = useRef<HTMLElement>(null);
  useSmoothScroll();
  useScrollTimeline(stage);

  return (
    <>
      <div className="journey">
        <main ref={stage} className="stage">
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
          <ScrollHint />
          <OpenTitle />
          <LeaderLine />
          <PartPanel />
          <ProgressRail />
        </main>
      </div>
      <Loader />
    </>
  );
}
