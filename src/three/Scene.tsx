import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { content } from '../data/content';
import AnchorTracker from './AnchorTracker';
import CameraRig from './CameraRig';
import Floaters from './Floaters';
import LidAnchor from './LidAnchor';
import Lights from './Lights';
import OmprengModel from './OmprengModel';
import Steam from './Steam';

const START = content.shots.ready;

export default function Scene() {
  return (
    <Canvas
      shadows="percentage"
      dpr={[1, 2]}
      camera={{ fov: 40, position: START.position }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl, camera }) => {
        gl.toneMappingExposure = 1.1;
        camera.lookAt(...START.target);
      }}
      aria-label={content.ui.sceneLabel}
      role="img"
    >
      <Lights shadows />
      <Suspense fallback={null}>
        <OmprengModel />
        <LidAnchor />
      </Suspense>
      <CameraRig />
      <AnchorTracker />
      <Steam count={36} />
      <Floaters ambient={12} themed={22} />
    </Canvas>
  );
}
