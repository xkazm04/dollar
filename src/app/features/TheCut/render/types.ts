import type { Scene, TrailerEdit, TransitionType } from "../lib/edit";

export type Ctx = CanvasRenderingContext2D;

/** The on-screen canvas plus two offscreen buffers used to composite transitions. */
export interface StageEnv {
  ctx: Ctx;
  xA: Ctx;
  xB: Ctx;
  cA: HTMLCanvasElement;
  cB: HTMLCanvasElement;
  W: number;
  H: number;
  dpr: number;
}

/** Where the key art sits: right of the title while playing, left of the reader when held. */
export interface Layout {
  W: number;
  H: number;
  hold: number;
  /** How far the scene chrome (kinetic title, lower thirds) has faded for the reader. */
  fade: number;
  phone: boolean;
  reduce: boolean;
  dpr: number;
  cx: number;
  cy: number;
  aw: number;
  ah: number;
  u: number;
}

export interface Segment {
  i: number;
  t: number;
}

export interface TransitionDesc {
  type: TransitionType;
  p: number;
  from: Segment;
}

export interface FrameDesc {
  a: Segment;
  tr: TransitionDesc | null;
  hold: number;
  reduce: boolean;
  phone: boolean;
}

/** Everything a motif may need beyond the frame itself. */
export interface RenderContext {
  edit: TrailerEdit;
  images: ReadonlyMap<string, HTMLImageElement>;
}

/** A key-art motif: draws one scene's procedural art at scene time `t`. */
export type Motif = (x: Ctx, t: number, L: Layout, sc: Scene, rc: RenderContext) => void;
