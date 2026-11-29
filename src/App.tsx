import { lazy, Suspense } from 'react';
import Loader from './components/Loader';

const Scene = lazy(() => import('./three/Scene'));

export default function App() {
  return (
    <>
      <main className="stage">
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </main>
      <Loader />
    </>
  );
}
