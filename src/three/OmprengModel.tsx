import { useGLTF } from '@react-three/drei';
import { useEffect } from 'react';
import { Mesh, type Object3D } from 'three';
import { setModelReady } from '../state/store';

const MODEL_URL = `${import.meta.env.BASE_URL}models/ompreng.glb`;
const DRACO_PATH = `${import.meta.env.BASE_URL}draco/`;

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

export default function OmprengModel() {
  const { scene } = useGLTF(MODEL_URL, DRACO_PATH);

  useEffect(() => {
    prepare(scene);
    setModelReady();
    // Disposing only frees GPU buffers, so a remount uploads them again safely.
    return () => dispose(scene);
  }, [scene]);

  return <primitive object={scene} />;
}
