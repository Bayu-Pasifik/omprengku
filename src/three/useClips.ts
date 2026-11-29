import { useAnimations } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useEffect } from 'react';
import type { AnimationAction, AnimationClip, Object3D } from 'three';
import { motion } from '../state/store';

/** Sets a paused action to a 0..1 position, staying just short of the end so it never wraps. */
function scrub(action: AnimationAction | null | undefined, amount: number) {
  if (action) action.time = Math.min(amount, 0.999) * action.getClip().duration;
}

export function useClips(clips: AnimationClip[], root: Object3D) {
  const { actions } = useAnimations(clips, root);

  useEffect(() => {
    for (const [name, action] of Object.entries(actions)) {
      if (!action) continue;
      action.play();
      action.paused = name !== 'tray_idle';
    }
  }, [actions]);

  useFrame(() => {
    scrub(actions.lid_open, motion.open);
  });
}
