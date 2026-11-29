import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { Vector3 } from 'three';
import { content } from '../data/content';
import { motion } from '../state/store';

const { ready, open } = content.shots;

export default function CameraRig() {
  const work = useRef({
    position: new Vector3(),
    target: new Vector3(),
    next: new Vector3(),
  });

  useFrame(({ camera }) => {
    const { position, target, next } = work.current;
    position.fromArray(ready.position).lerp(next.fromArray(open.position), motion.open);
    target.fromArray(ready.target).lerp(next.fromArray(open.target), motion.open);
    camera.position.copy(position);
    camera.lookAt(target);
  });

  return null;
}
