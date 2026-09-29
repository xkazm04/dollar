/** Hyper: a branching story tree growing from a seed, one path pulsing through it. */
import { RG, TAU, clamp, glow, rng } from "../primitives";
import type { Motif } from "../types";

interface Segment {
  x: number;
  y: number;
  x2: number;
  y2: number;
  d: number;
  path: boolean;
  leaf: boolean;
}

/** Deterministic tree (seeded), normalised to a unit box. */
const TREE: Segment[] = (() => {
  const r = rng(7);
  const segs: Segment[] = [];
  const choose = [1, 0, 1, 1, 0, 1, 0];
  const grow = (px: number, py: number, ang: number, len: number, d: number, on: boolean) => {
    if (d > 6) return;
    const nx = px + Math.cos(ang) * len;
    const ny = py + Math.sin(ang) * len;
    segs.push({ x: px, y: py, x2: nx, y2: ny, d, path: on, leaf: d === 6 });
    const kids = d < 2 ? 2 : r() < 0.62 ? 2 : 1;
    for (let q = 0; q < kids; q++) {
      const da = kids === 1 ? (r() - 0.5) * 0.5 : (q ? 1 : -1) * (0.3 + r() * 0.38);
      grow(nx, ny, ang + da, len * 0.8, d + 1, on && (kids === 1 || q === choose[d]));
    }
  };
  grow(0, 0, 0, 0.19, 0, true);
  let mx = 0;
  let my = 0;
  segs.forEach((s) => {
    mx = Math.max(mx, s.x2);
    my = Math.max(my, Math.abs(s.y2));
  });
  segs.forEach((s) => {
    s.x /= mx;
    s.x2 /= mx;
    s.y /= my * 2;
    s.y2 /= my * 2;
  });
  return segs;
})();

export const branching: Motif = (x, t, L, sc) => {
  const c = sc.rgb;
  const ox = L.cx - L.aw * 0.47;
  const oy = L.cy;
  const sx = L.aw * 0.94;
  const sy = L.ah * 0.96;
  x.save();
  x.globalCompositeOperation = "lighter";
  x.lineCap = "round";
  for (const s of TREE) {
    const g = clamp((t * 1.25 - s.d * 0.2) / 0.4);
    if (g <= 0) continue;
    const x1 = ox + s.x * sx;
    const y1 = oy + s.y * sy;
    const x2 = ox + (s.x + (s.x2 - s.x) * g) * sx;
    const y2 = oy + (s.y + (s.y2 - s.y) * g) * sy;
    const pulse = s.path ? Math.max(0, 1 - Math.abs(((t * 1.5) % 9) - s.d - 0.5) / 1.4) : 0;
    const base = s.path ? 0.6 : 0.3;
    x.strokeStyle = RG(c, clamp(base - s.d * 0.03 + pulse * 0.5));
    x.lineWidth = Math.max(0.8, 2.6 - s.d * 0.28 + pulse * 1.8);
    x.beginPath();
    x.moveTo(x1, y1);
    x.lineTo(x2, y2);
    x.stroke();
    if (g >= 1) {
      x.fillStyle = RG(c, 0.5 + 0.5 * pulse);
      x.beginPath();
      x.arc(x2, y2, (s.leaf ? 3.2 : 2) + pulse * 3, 0, TAU);
      x.fill();
    }
  }
  for (let k = 0; k < 3; k++) {
    const ph = (t * 0.5 + k / 3) % 1;
    x.strokeStyle = RG(c, (1 - ph) * 0.5);
    x.lineWidth = 1.5;
    x.beginPath();
    x.arc(ox, oy, 6 + ph * L.u * 0.5, 0, TAU);
    x.stroke();
  }
  glow(x, ox, oy, L.u * 0.5, c, 0.35);
  x.restore();
};
