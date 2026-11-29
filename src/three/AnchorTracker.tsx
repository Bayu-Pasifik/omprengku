import { useFrame, useThree } from '@react-three/fiber';
import { useRef } from 'react';
import { type Object3D, Vector3 } from 'three';
import { content } from '../data/content';
import { motion } from '../state/store';
import { activePartIndex } from '../state/timeline';

/** Projects the active food onto the screen for the leader line. */
export default function AnchorTracker() {
  const scene = useThree((state) => state.scene);
  const point = useRef(new Vector3());
  const nodes = useRef(new Map<string, Object3D>());

  useFrame(({ camera, size }) => {
    const part = content.parts[activePartIndex()];
    let node = part && nodes.current.get(part.node);
    if (part && !node) {
      node = scene.getObjectByName(part.node);
      if (node) nodes.current.set(part.node, node);
    }
    motion.anchor.visible = Boolean(node);
    if (!node) return;
    node.getWorldPosition(point.current).project(camera);
    motion.anchor.x = ((point.current.x + 1) / 2) * size.width;
    motion.anchor.y = ((1 - point.current.y) / 2) * size.height;
  });

  return null;
}
