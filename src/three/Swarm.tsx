import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import { type InstancedMesh, Object3D } from 'three';
import type { Floater, Vec3 } from '../data/content';
import { createLook } from './floaterShapes';

interface Props {
  kind: Floater;
  count: number;
  centre: Vec3;
  spread: Vec3;
  /** Returns 0..1; instances grow with it, so a hidden swarm costs no fill rate. */
  presence?: () => number;
}

/** Deterministic pseudo random number in 0..1 for a given instance and channel. */
const seeded = (index: number, channel: number) =>
  Math.abs(Math.sin(index * 12.9898 + channel * 78.233) * 43758.5453) % 1;

export default function Swarm({ kind, count, centre, spread, presence }: Props) {
  const mesh = useRef<InstancedMesh>(null);
  const dummy = useMemo(() => new Object3D(), []);
  const look = useMemo(() => createLook(kind), [kind]);

  useEffect(
    () => () => {
      look.geometry.dispose();
      look.material.dispose();
    },
    [look],
  );

  useFrame(({ clock }) => {
    const target = mesh.current;
    if (!target) return;
    const amount = presence ? presence() : 1;
    target.visible = amount > 0.01;
    if (!target.visible) return;
    const time = clock.elapsedTime;
    for (let index = 0; index < count; index += 1) {
      const phase = seeded(index, 3) * Math.PI * 2;
      dummy.position.set(
        centre[0] + (seeded(index, 0) - 0.5) * spread[0] + Math.sin(time * 0.35 + phase) * 0.18,
        centre[1] + (seeded(index, 1) - 0.5) * spread[1] + Math.sin(time * 0.6 + phase) * 0.22,
        centre[2] + (seeded(index, 2) - 0.5) * spread[2],
      );
      dummy.rotation.set(time * 0.3 + phase, time * 0.22 + phase * 2, phase);
      dummy.scale.setScalar(look.size * (0.6 + seeded(index, 4) * 0.7) * amount);
      dummy.updateMatrix();
      target.setMatrixAt(index, dummy.matrix);
    }
    target.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      key={`${kind}-${count}`}
      ref={mesh}
      args={[look.geometry, look.material, count]}
      frustumCulled={false}
      dispose={null}
    />
  );
}
