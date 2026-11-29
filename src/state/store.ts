import { useSyncExternalStore } from 'react';
import { content } from '../data/content';

export type Phase = 'loading' | 'ready' | 'opening' | 'exploring' | 'summary';

const TRANSITIONS: Record<Phase, Phase[]> = {
  loading: ['ready'],
  ready: ['opening'],
  opening: ['exploring'],
  exploring: ['summary'],
  summary: ['exploring'],
};

/** Per-frame values read straight from the render loop, so they never re-render React. */
export const motion = {
  progress: 0,
  open: 0,
  lid: { x: 0, y: 0, width: 0 },
  anchor: { x: 0, y: 0, visible: false },
};

let phase: Phase = 'loading';
let modelReady = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export const getPhase = () => phase;
export const isModelReady = () => modelReady;
export const getProgress = () => motion.progress;

export function setPhase(next: Phase) {
  if (!TRANSITIONS[phase].includes(next)) return;
  phase = next;
  emit();
}

export function setModelReady() {
  modelReady = true;
  emit();
}

export function setProgress(value: number) {
  motion.progress = value;
  if (phase === 'exploring' || phase === 'summary') {
    setPhase(value >= content.timeline.summary[0] ? 'summary' : 'exploring');
  }
  emit();
}

/** Components re-render only when the selected primitive changes. */
export function useStore<T extends string | number | boolean>(select: () => T): T {
  return useSyncExternalStore(subscribe, select);
}
