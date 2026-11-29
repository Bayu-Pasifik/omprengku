import { lazy, Suspense } from 'react';
import ErrorBoundary from './components/ErrorBoundary';
import Fallback2D from './components/Fallback2D';
import Splash from './components/Splash';
import { supportsWebGL2 } from './support';

// Loaded on demand so devices on the 2D version never download three.
const Journey = lazy(() => import('./Journey'));

const canRender3D = supportsWebGL2();

export default function App() {
  const fallback = <Fallback2D />;
  if (!canRender3D) return fallback;

  return (
    <ErrorBoundary fallback={fallback}>
      <Suspense fallback={<Splash />}>
        <Journey />
      </Suspense>
    </ErrorBoundary>
  );
}
