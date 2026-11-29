import { useFrame, useThree } from '@react-three/fiber';
import { useRef } from 'react';
import { Box3, Vector3 } from 'three';
import { getPhase, motion } from '../state/store';

/** While loading, reports where the 3D lid sits on screen so the loader lid can land on it. */
export default function LidAnchor() {
  const scene = useThree((state) => state.scene);
  const work = useRef({ box: new Box3(), point: new Vector3() });

  useFrame(({ camera, size }) => {
    if (getPhase() !== 'loading') return;
    const lid = scene.getObjectByName('tray_lid');
    if (!lid) return;
    const { box, point } = work.current;
    box.setFromObject(lid);
    let left = Infinity;
    let right = -Infinity;
    let top = Infinity;
    let bottom = -Infinity;
    for (let corner = 0; corner < 8; corner += 1) {
      point.set(
        corner & 1 ? box.max.x : box.min.x,
        corner & 2 ? box.max.y : box.min.y,
        corner & 4 ? box.max.z : box.min.z,
      );
      point.project(camera);
      const x = ((point.x + 1) / 2) * size.width;
      const y = ((1 - point.y) / 2) * size.height;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
    motion.lid.x = (left + right) / 2;
    motion.lid.y = (top + bottom) / 2;
    motion.lid.width = right - left;
  });

  return null;
}
