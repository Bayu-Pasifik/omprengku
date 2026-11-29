import { lazy, Suspense } from 'react';
import Loader from './components/Loader';
import ScrollHint from './components/ScrollHint';
import { useSmoothScroll } from './hooks/useSmoothScroll';

const Scene = lazy(() => import('./three/Scene'));

export default function App() {
  useSmoothScroll();

  return (
    <>
      <main className="stage">
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
        <ScrollHint />
      </main>
      <Loader />
    </>
  );
}
