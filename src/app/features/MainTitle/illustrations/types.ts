import type { Poly } from "../lib/geometry";

/**
 * Paper stock a shape is cut from. Resolved against the scene's tone at render time, so one
 * motif works in any accent colour:
 *   K  black ink paper      W  cream paper
 *   D  the tone's deep hue  H  the tone's highlight hue
 */
export type PaperStock = "K" | "W" | "D" | "H";

export interface ShapeOptions {
  /** Stamped in (scale down from 1.9x with a twist) instead of flying in from off-frame. */
  stamp?: boolean;
  /** Explicit entrance offset: [dx, dy, rotationDeg]. Overrides the default fly-in. */
  from?: [number, number, number];
  /** Entrance duration override, e.g. ".9s" for long strokes. */
  duration?: string;
}

/** One cut piece of paper. Several sub-polygons render as one path with even-odd holes (rings). */
export interface CutShape {
  subs: Poly[];
  stock: PaperStock;
  options: ShapeOptions;
}

/** A motif is an ordered list of pieces, back to front, drawn in a 500x500 space. */
export type MotifBuilder = () => CutShape[];
