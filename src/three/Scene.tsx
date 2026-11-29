import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { content } from '../data/content';
import { useIsMobile } from '../hooks/useIsMobile';
import { REDUCED_MOTION, useMediaQuery } from '../hooks/useMediaQuery';
import AnchorTracker from './AnchorTracker';
import CameraRig from './CameraRig';
import Floaters from './Floaters';
import LidAnchor from './LidAnchor';
import Lights from './Lights';
import OmprengModel from './OmprengModel';
import Steam from './Steam';

const START = content.shots.ready;
const DESKTOP = { dpr: 2, steam: 36, ambient: 12, themed: 22 };
const MOBILE = { dpr: 1.5, steam: 18, ambient: 5, themed: 10 };

export default function Scene() {
  const mobile = useIsMobile();
  const still = useMediaQuery(REDUCED_MOTION);
  const profile = mobile ? MOBILE : DESKTOP;

  return (
    <Canvas
      // Shadow support is fixed when the renderer is created, so a profile change remounts it.
      key={mobile ? 'mobile' : 'desktop'}
      shadows={mobile ? false : 'percentage'}
      dpr={[1, profile.dpr]}
      camera={{ fov: 40, position: START.position }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl, camera }) => {
        gl.toneMappingExposure = 1.1;
        camera.lookAt(...START.target);
      }}
      aria-label={content.ui.sceneLabel}
      role="img"
    >
      <Lights shadows={!mobile} />
      <Suspense fallback={null}>
        <OmprengModel />
        <LidAnchor />
      </Suspense>
      <CameraRig />
      <AnchorTracker />
      {!still && <Steam count={profile.steam} />}
      {!still && <Floaters ambient={profile.ambient} themed={profile.themed} />}
    </Canvas>
  );
}
