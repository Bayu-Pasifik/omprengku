import { useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import { MathUtils, Vector3 } from 'three';
import { content } from '../data/content';
import { REDUCED_MOTION, useMediaQuery } from '../hooks/useMediaQuery';
import { motion } from '../state/store';
import { cameraPath, portraitFactor, sample } from './cameraPath';

const PARALLAX = 0.35;
const DAMPING = 5;

export default function CameraRig() {
  const aspect = useThree(({ size }) => size.width / size.height);
  const calm = useMediaQuery(REDUCED_MOTION);
  const keys = useMemo(() => cameraPath(aspect, calm), [aspect, calm]);
  const work = useRef({
    position: new Vector3(),
    target: new Vector3(),
    look: new Vector3(...content.shots.ready.target),
    ready: new Vector3(),
    offset: new Vector3(),
  });

  useFrame(({ camera, pointer }, delta) => {
    const { position, target, look, ready, offset } = work.current;
    const parallax = calm ? 0 : PARALLAX;
    sample(keys, motion.progress, position, target);

    // Blend from the closed-tray shot into the scroll path while the lid lifts.
    ready.fromArray(content.shots.ready.target);
    target.lerpVectors(ready, target, motion.open);
    offset.fromArray(content.shots.ready.position).sub(ready).multiplyScalar(portraitFactor(aspect)).add(ready);
    position.lerpVectors(offset, position, motion.open);

    // Small pointer parallax separates the foreground, tray and background layers.
    position.x += pointer.x * parallax;
    position.y += pointer.y * parallax * 0.5;

    camera.position.x = MathUtils.damp(camera.position.x, position.x, DAMPING, delta);
    camera.position.y = MathUtils.damp(camera.position.y, position.y, DAMPING, delta);
    camera.position.z = MathUtils.damp(camera.position.z, position.z, DAMPING, delta);
    look.lerp(target, 1 - Math.exp(-DAMPING * delta));
    camera.lookAt(look);
  });

  return null;
}
