import { lazy, Suspense } from 'react';

const Scene = lazy(() => import('./three/Scene'));

export default function App() {
  return (
    <main className="stage">
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </main>
  );
}
