import { useFrame } from '@react-three/fiber';
import { useMemo } from 'react';
import type { Object3D } from 'three';
import { content } from '../data/content';
import { within } from '../state/timeline';

const GROW = 0.14;

/** Props that match the active part swell slightly, so the surroundings follow the theme. */
export function usePropThemes(root: Object3D) {
  const props = useMemo(() => {
    const names = new Set(content.parts.flatMap((part) => part.theme.props));
    return [...names].flatMap((name) => {
      const node = root.getObjectByName(name);
      if (!node) return [];
      // The resting scale is remembered on the node so a remount cannot compound it.
      node.userData.restScale ??= node.scale.x;
      const parts = content.parts.filter((part) => part.theme.props.includes(name));
      return [{ node, parts }];
    });
  }, [root]);

  useFrame(() => {
    for (const { node, parts } of props) {
      let amount = 0;
      for (const part of parts) amount = Math.max(amount, Math.sin(Math.PI * within(part.range)));
      node.scale.setScalar((node.userData.restScale as number) * (1 + amount * GROW));
    }
  });
}
