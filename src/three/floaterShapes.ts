import {
  BufferGeometry,
  CircleGeometry,
  DoubleSide,
  IcosahedronGeometry,
  MeshStandardMaterial,
  OctahedronGeometry,
  Shape,
  ShapeGeometry,
} from 'three';
import type { Floater } from '../data/content';

function leafGeometry() {
  const shape = new Shape();
  shape.moveTo(-1, 0);
  shape.quadraticCurveTo(0, 0.75, 1, 0);
  shape.quadraticCurveTo(0, -0.75, -1, 0);
  return new ShapeGeometry(shape, 8);
}

interface Look {
  geometry: () => BufferGeometry;
  color: string;
  size: number;
  glow?: number;
}

/** Colours repeat the STYLE.md palette, which three materials cannot read from CSS. */
const LOOKS: Record<Floater, Look> = {
  grain: { geometry: () => new IcosahedronGeometry(1).scale(1, 0.45, 0.45), color: '#fffbea', size: 0.12 },
  spice: { geometry: () => new OctahedronGeometry(1).scale(1.4, 0.5, 0.5), color: '#e4572e', size: 0.13 },
  bean: { geometry: () => new IcosahedronGeometry(1, 1).scale(1, 0.75, 0.6), color: '#e8b861', size: 0.12 },
  leaf: { geometry: leafGeometry, color: '#4c9f5e', size: 0.22 },
  orange: { geometry: () => new CircleGeometry(1, 16, 0, Math.PI), color: '#ff9a1f', size: 0.22 },
  drop: { geometry: () => new IcosahedronGeometry(1, 2).scale(0.75, 1, 0.75), color: '#ffffff', size: 0.12 },
  sparkle: { geometry: () => new OctahedronGeometry(1).scale(0.35, 1, 0.35), color: '#ffe08a', size: 0.11, glow: 0.9 },
};

export function createLook(kind: Floater) {
  const { geometry, color, size, glow = 0.15 } = LOOKS[kind];
  const material = new MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: glow,
    roughness: 0.6,
    side: DoubleSide,
  });
  return { geometry: geometry(), material, size };
}
