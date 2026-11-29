import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import { CanvasTexture, type Group, type Sprite, SpriteMaterial } from 'three';
import { motion } from '../state/store';
import { closingAmount } from '../state/timeline';

/** Hot compartments (rice, chicken, vegetables) in scene coordinates. */
const SOURCES: [number, number][] = [
  [-0.82, 0.64],
  [-1.37, -0.72],
  [1.24, 0.64],
];

function puffTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const context = canvas.getContext('2d')!;
  const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, 'rgba(255,255,255,0.9)');
  gradient.addColorStop(1, 'rgba(255,255,255,0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 64, 64);
  return new CanvasTexture(canvas);
}

export default function Steam({ count }: { count: number }) {
  const group = useRef<Group>(null);
  const { texture, materials } = useMemo(() => {
    const map = puffTexture();
    const list = Array.from(
      { length: count },
      () => new SpriteMaterial({ map, transparent: true, depthWrite: false, opacity: 0 }),
    );
    return { texture: map, materials: list };
  }, [count]);

  useEffect(
    () => () => {
      texture.dispose();
      materials.forEach((material) => material.dispose());
    },
    [texture, materials],
  );

  useFrame(({ clock }) => {
    // The burst peaks halfway through the opening and settles into a light ambient steam.
    const burst = Math.sin(Math.PI * motion.open);
    const strength = (motion.open * 0.28 + burst * 0.5) * (1 - closingAmount());
    group.current?.children.forEach((child, index) => {
      const sprite = child as Sprite;
      const life = (clock.elapsedTime * 0.28 + index / count) % 1;
      const [x, z] = SOURCES[index % SOURCES.length];
      const drift = Math.sin(index * 2.4 + clock.elapsedTime * 0.7);
      sprite.position.set(x + drift * 0.28, 0.55 + life * (1.5 + burst), z + Math.cos(index) * 0.2);
      sprite.scale.setScalar(0.3 + life * 0.7 + burst * 0.5);
      sprite.material.opacity = Math.sin(Math.PI * life) * strength;
    });
  });

  return (
    <group ref={group}>
      {materials.map((material, index) => (
        <sprite key={index} material={material} />
      ))}
    </group>
  );
}
