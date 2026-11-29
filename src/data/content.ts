import raw from './ompreng.json';

export type Vec3 = [number, number, number];
export type Range = [number, number];
export type PartColor = 'sun' | 'tomato' | 'leaf' | 'berry' | 'steel';

export type Floater = 'grain' | 'spice' | 'bean' | 'leaf' | 'orange' | 'drop' | 'sparkle';

export interface Shot {
  position: Vec3;
  target: Vec3;
}

export interface Part {
  id: string;
  node: string;
  clip: string;
  range: Range;
  title: string;
  role: string;
  text: string;
  facts: { label: string; value: string }[];
  interlude: string;
  color: PartColor;
  theme: { floater: Floater; props: string[] };
  camera: { focus: Vec3; distance: number; side: 'left' | 'right' };
  verified: boolean;
}

export interface Content {
  site: Record<'title' | 'tagline' | 'contact' | 'contactMessage' | 'programUrl', string>;
  ui: Record<keyof typeof raw.ui, string>;
  timeline: { screens: number; summary: Range; closing: Range };
  shots: Record<'ready' | 'open' | 'summary' | 'closing', Shot>;
  parts: Part[];
  summary: { headline: string; points: string[]; verified: boolean };
}

// JSON imports widen tuples and unions, so the shape is asserted once here.
export const content = raw as unknown as Content;
