import { Vector3 } from 'three';
import { content, type Part, type Shot } from '../data/content';
import { smooth, within } from '../state/timeline';

/** Direction from a focused compartment towards the camera: above and slightly in front. */
const VIEW = new Vector3(0, 0.74, 0.67).normalize();
const SIDE_SHIFT = 0.2;

interface Key {
  at: number;
  position: Vector3;
  target: Vector3;
}

const wide = (at: number, shot: Shot, portrait: number): Key => {
  const target = new Vector3(...shot.target);
  // Narrow screens pull back along the same line so the whole tray stays in frame.
  const position = new Vector3(...shot.position).sub(target).multiplyScalar(portrait).add(target);
  return { at, position, target };
};

function focus(at: number, { camera }: Part, aspect: number): Key {
  const narrow = aspect < 1;
  const distance = camera.distance * (narrow ? Math.min(2, 1 / aspect) : 1);
  const target = new Vector3(...camera.focus);
  // Leave room for the panel: beside the food on wide screens, below it on narrow ones.
  if (narrow) target.z += distance * 0.14;
  else target.x += distance * SIDE_SHIFT * (camera.side === 'left' ? -1 : 1);
  return { at, target, position: target.clone().addScaledVector(VIEW, distance) };
}

export function cameraPath(aspect: number): Key[] {
  const { shots, parts, timeline } = content;
  const portrait = Math.max(1, 0.85 / aspect);
  const [summaryStart, summaryEnd] = timeline.summary;
  const keys: Key[] = [
    wide(0, shots.open, portrait),
    wide(parts[0].range[0] - 0.04, shots.open, portrait),
  ];
  for (const part of parts) {
    const [start, end] = part.range;
    keys.push(focus(start + (end - start) * 0.28, part, aspect));
    keys.push(focus(start + (end - start) * 0.8, part, aspect));
  }
  keys.push(
    wide(summaryStart + 0.03, shots.summary, portrait),
    wide(summaryEnd - 0.01, shots.summary, portrait),
    wide(timeline.closing[1] - 0.02, shots.closing, portrait),
  );
  return keys;
}

export function sample(keys: Key[], progress: number, position: Vector3, target: Vector3) {
  const found = keys.findIndex((key) => key.at >= progress);
  const next = keys[found === -1 ? keys.length - 1 : found];
  const previous = keys[Math.max(0, (found === -1 ? keys.length : found) - 1)];
  const t = next === previous ? 1 : smooth(within([previous.at, next.at], progress));
  position.lerpVectors(previous.position, next.position, t);
  target.lerpVectors(previous.target, next.target, t);
}
