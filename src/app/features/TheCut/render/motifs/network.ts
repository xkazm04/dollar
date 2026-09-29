/** Aj Kju: a client network around a hub, each contact lighting in turn. */
import { RG, TAU, glow, lerp } from "../primitives";
import type { Motif } from "../types";

export const network: Motif = (x, t, L, sc) => {
  const c = sc.rgb;
  const { cx, cy, u } = L;
  const rx = Math.min(L.aw * 0.44, L.u * 1.8);
  const ry = L.ah * 0.4;
  const n = 9;
  const pts: Array<[number, number]> = [];
  for (let k = 0; k < n; k++) {
    const a = (k / n) * TAU + t * 0.09 + Math.sin(k * 2.1) * 0.25;
    const rad = 0.6 + 0.34 * ((k * 0.37) % 1);
    pts.push([cx + Math.cos(a) * rx * rad, cy + Math.sin(a) * ry * rad]);
  }
  x.save();
  x.globalCompositeOperation = "lighter";
  x.lineWidth = 1;
  const lit = (i: number) => {
    let d = Math.abs(((t * 1.1) % n) - i);
    d = Math.min(d, n - d);
    return Math.max(0, 1 - d / 1.3);
  };
  for (let k = 0; k < n; k++) {
    const p = pts[k];
    const q = pts[(k + 1) % n];
    const r = pts[(k + 3) % n];
    x.strokeStyle = RG(c, 0.16 + lit(k) * 0.3);
    x.beginPath();
    x.moveTo(cx, cy);
    x.lineTo(p[0], p[1]);
    x.stroke();
    x.strokeStyle = RG(c, 0.2);
    x.beginPath();
    x.moveTo(p[0], p[1]);
    x.lineTo(q[0], q[1]);
    x.stroke();
    if (k % 2 === 0) {
      x.strokeStyle = RG(c, 0.1);
      x.beginPath();
      x.moveTo(p[0], p[1]);
      x.lineTo(r[0], r[1]);
      x.stroke();
    }
    const s = (t * 0.5 + k * 0.13) % 1;
    x.fillStyle = RG(c, 0.85);
    x.beginPath();
    x.arc(lerp(cx, p[0], s), lerp(cy, p[1], s), 2, 0, TAU);
    x.fill();
    const s2 = (t * 0.4 + k * 0.21) % 1;
    x.beginPath();
    x.arc(lerp(p[0], q[0], s2), lerp(p[1], q[1], s2), 1.8, 0, TAU);
    x.fill();
  }
  for (let k = 0; k < n; k++) {
    const pp = pts[k];
    const l = lit(k);
    const rad2 = u * 0.1;
    if (l > 0) glow(x, pp[0], pp[1], rad2 * 3, c, l * 0.55);
    x.fillStyle = "#0a0a14";
    x.beginPath();
    x.arc(pp[0], pp[1], rad2, 0, TAU);
    x.fill();
    x.strokeStyle = RG(c, 0.55 + l * 0.45);
    x.lineWidth = 1.6;
    x.stroke();
    x.fillStyle = RG(c, 0.7 + l * 0.3);
    x.beginPath();
    x.arc(pp[0], pp[1] - rad2 * 0.18, rad2 * 0.3, 0, TAU);
    x.fill();
    x.beginPath();
    x.arc(pp[0], pp[1] + rad2 * 0.72, rad2 * 0.5, Math.PI * 1.08, Math.PI * 1.92);
    x.lineTo(pp[0] + rad2 * 0.45, pp[1] + rad2 * 0.6);
    x.fill();
  }
  glow(x, cx, cy, u * 0.55, c, 0.3);
  x.fillStyle = RG([255, 255, 255], 0.95);
  x.beginPath();
  x.arc(cx, cy, u * 0.09, 0, TAU);
  x.fill();
  x.strokeStyle = RG(c, 0.9);
  x.lineWidth = 2;
  x.beginPath();
  x.arc(cx, cy, u * 0.14 + Math.sin(t * 3) * 2, 0, TAU);
  x.stroke();
  x.restore();
};
