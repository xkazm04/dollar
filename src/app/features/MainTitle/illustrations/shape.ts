import { G, type Poly } from "../lib/geometry";
import type { CutShape, PaperStock, ShapeOptions } from "./types";

function isPolyList(geo: Poly | Poly[]): geo is Poly[] {
  return Array.isArray(geo[0]) && Array.isArray((geo as Poly[])[0][0]);
}

/** Cut one piece: a polygon (or several, for holes) from a paper stock. */
export function cut(geo: Poly | Poly[], stock: PaperStock, options: ShapeOptions = {}): CutShape {
  return { subs: isPolyList(geo) ? geo : [geo], stock, options };
}

/** Annulus: outer and inner circles, rendered with even-odd fill. */
export function ring(cx: number, cy: number, r1: number, r2: number): Poly[] {
  return [G.circ(cx, cy, r1), G.circ(cx, cy, r2)];
}

export const STAMP: ShapeOptions = { stamp: true };
