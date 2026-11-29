import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo } from 'react';
import { Group, Mesh, type Object3D } from 'three';
import { motion, setModelReady } from '../state/store';
import { closingAmount } from '../state/timeline';
import { prefersReducedMotion } from '../hooks/useMediaQuery';
import { useClips } from './useClips';
import { usePropThemes } from './usePropThemes';

const MODEL_URL = `${import.meta.env.BASE_URL}models/ompreng.glb`;
const DRACO_PATH = `${import.meta.env.BASE_URL}draco/`;
const SWAY = 0.1;

function prepare(root: Object3D) {
  root.traverse((node) => {
    if (!(node instanceof Mesh)) return;
    const flat = node.name.startsWith('prop_bg') || node.name.startsWith('prop_mid_table');
    node.castShadow = !flat;
    node.receiveShadow = true;
    for (const material of [node.material].flat()) material.flatShading = false;
  });
}

function dispose(root: Object3D) {
  root.traverse((node) => {
    if (!(node instanceof Mesh)) return;
    node.geometry.dispose();
    for (const material of [node.material].flat()) material.dispose();
  });
}

/** Wraps the tray in a group so code can sway it without fighting the baked clips. */
function pivotFor(scene: Object3D) {
  const existing = scene.getObjectByName('tray_pivot');
  if (existing) return existing;
  const tray = scene.getObjectByName('tray_root');
  const pivot = new Group();
  pivot.name = 'tray_pivot';
  if (tray) pivot.add(tray);
  scene.add(pivot);
  return pivot;
}

export default function OmprengModel() {
  const { scene, animations } = useGLTF(MODEL_URL, DRACO_PATH);
  const pivot = useMemo(() => pivotFor(scene), [scene]);
  useClips(animations, scene);
  usePropThemes(scene);

  useEffect(() => {
    prepare(scene);
    setModelReady();
    // Disposing only frees GPU buffers, so a remount uploads them again safely.
    return () => dispose(scene);
  }, [scene]);

  useFrame(({ clock }) => {
    // A slow turn whenever the lid is shut: before opening and again at the end.
    const shut = prefersReducedMotion() ? 0 : Math.max(1 - motion.open, closingAmount());
    pivot.rotation.y = Math.sin(clock.elapsedTime * 0.5) * SWAY * shut;
  });

  return <primitive object={scene} />;
}
