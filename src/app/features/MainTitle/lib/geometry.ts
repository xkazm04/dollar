// Cut-paper geometry: clean polygons in, hand-cut (jittered) SVG paths out.
// Coordinates live in the 500x500 motif space unless stated otherwise.

import { rng } from "./random";

export type Point = [number, number];
export type Poly = Point[];

export function rotate(pts: Poly, deg: number, center?: Point): Poly {
  if (!deg) return pts;
  const a = (deg * Math.PI) / 180;
  const co = Math.cos(a);
  const si = Math.sin(a);
  let c = center;
  if (!c) {
    let sx = 0;
    let sy = 0;
    for (const p of pts) {
      sx += p[0];
      sy += p[1];
    }
    c = [sx / pts.length, sy / pts.length];
  }
  const [cx, cy] = c;
  return pts.map(([px, py]) => {
    const x = px - cx;
    const y = py - cy;
    return [cx + x * co - y * si, cy + x * si + y * co];
  });
}

/** Primitive shapes. Curves are sampled roughly every 15 units so the jitter reads as scissor cuts. */
export const G = {
  rect(x: number, y: number, w: number, h: number, r = 0): Poly {
    return rotate(
      [
        [x, y],
        [x + w, y],
        [x + w, y + h],
        [x, y + h],
      ],
      r,
    );
  },
  circ(cx: number, cy: number, r: number): Poly {
    const n = Math.max(9, Math.round((2 * Math.PI * r) / 15));
    const out: Poly = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      out.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
    }
    return out;
  },
  ell(cx: number, cy: number, rx: number, ry: number, r = 0): Poly {
    const n = Math.max(10, Math.round((Math.PI * (rx + ry)) / 15));
    const out: Poly = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      out.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
    }
    return rotate(out, r, [cx, cy]);
  },
  /** Pie slice from a0 to a1 degrees. */
  arc(cx: number, cy: number, r: number, a0: number, a1: number): Poly {
    const out: Poly = [[cx, cy]];
    const n = Math.max(4, Math.round((Math.abs(a1 - a0) * r) / 15));
    for (let i = 0; i <= n; i++) {
      const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
      out.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
    }
    return out;
  },
  /** A polyline widened into a ribbon of width w. */
  thick(pts: Poly, w: number): Poly {
    const left: Poly = [];
    const right: Poly = [];
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const a = pts[Math.max(0, i - 1)];
      const b = pts[Math.min(pts.length - 1, i + 1)];
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const l = Math.hypot(dx, dy) || 1;
      const nx = ((-dy / l) * w) / 2;
      const ny = ((dx / l) * w) / 2;
      left.push([p[0] + nx, p[1] + ny]);
      right.push([p[0] - nx, p[1] - ny]);
    }
    return left.concat(right.reverse());
  },
  bar(x1: number, y1: number, x2: number, y2: number, w: number): Poly {
    return G.thick(
      [
        [x1, y1],
        [x2, y2],
      ],
      w,
    );
  },
  poly(p: Poly): Poly {
    return p;
  },
};

/**
 * Turn clean sub-polygons into one jittered SVG path. Each edge is split roughly every 22 units
 * and every vertex nudged along the edge normal, so the same seed always gives the same cut.
 */
export function roughPath(subs: Poly[], rough: number, seed: number): string {
  const R = rng(seed);
  let d = "";
  for (const pts of subs) {
    const out: Poly = [];
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % n];
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const L = Math.hypot(dx, dy) || 1;
      const segs = Math.max(1, Math.round(L / 22));
      const nx = -dy / L;
      const ny = dx / L;
      for (let s = 0; s < segs; s++) {
        const t = s / segs;
        const j = (R() - 0.5) * 2 * rough * (s === 0 ? 0.7 : 1);
        const cx = s === 0 ? (R() - 0.5) * rough * 0.8 : 0;
        const cy = s === 0 ? (R() - 0.5) * rough * 0.8 : 0;
        out.push([a[0] + dx * t + nx * j + cx, a[1] + dy * t + ny * j + cy]);
      }
    }
    d += "M" + out.map((p) => p[0].toFixed(1) + " " + p[1].toFixed(1)).join("L") + "Z";
  }
  return d;
}
