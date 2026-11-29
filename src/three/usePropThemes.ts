import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Object3D } from 'three';
import { content } from '../data/content';
import { within } from '../state/timeline';

const GROW = 0.14;

/** Props that match the active part swell slightly, so the surroundings follow the theme. */
export function usePropThemes(root: Object3D) {
  const rest = useRef(new Map<string, number>());

  useFrame(() => {
    const boost = new Map<string, number>();
    for (const part of content.parts) {
      const amount = Math.sin(Math.PI * within(part.range));
      for (const name of part.theme.props) {
        boost.set(name, Math.max(boost.get(name) ?? 0, amount));
      }
    }
    for (const [name, amount] of boost) {
      const node = root.getObjectByName(name);
      if (!node) continue;
      if (!rest.current.has(name)) rest.current.set(name, node.scale.x);
      node.scale.setScalar(rest.current.get(name)! * (1 + amount * GROW));
    }
  });
}
