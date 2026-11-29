import { useAnimations } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useEffect } from 'react';
import type { AnimationAction, AnimationClip, Object3D } from 'three';
import { content } from '../data/content';
import { motion } from '../state/store';
import { closingAmount, within } from '../state/timeline';

const FOCUS_SCALE = 0.08;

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
    // The same clip closes the lid again at the end of the journey.
    scrub(actions.lid_open, motion.open * (1 - closingAmount()));
    for (const part of content.parts) {
      const local = within(part.range);
      scrub(actions[part.clip], local);
      // A slight grow marks the focused food without dimming anything around it.
      root.getObjectByName(part.node)?.scale.setScalar(1 + Math.sin(Math.PI * local) * FOCUS_SCALE);
    }
  });
}
