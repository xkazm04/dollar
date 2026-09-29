/** Vibeman: tasks spiralling in to a core that checks them off. */
import { RG, TAU, clamp, glow, lerp, smooth } from "../primitives";
import type { Motif } from "../types";

export const orbit: Motif = (x, t, L, sc) => {
  const c = sc.rgb;
  const { u, cx, cy } = L;
  const ry = 0.66;
  const n = 26;
  const R0 = Math.min(L.aw * 0.52, u * 2.05);
  let flash = 0;
  x.save();
  x.globalCompositeOperation = "lighter";
  x.lineWidth = 1;
  for (let k = 1; k <= 4; k++) {
    x.strokeStyle = RG(c, 0.15);
    x.beginPath();
    x.ellipse(cx, cy, (R0 * k) / 4, ((R0 * k) / 4) * ry, 0, 0, TAU);
    x.stroke();
  }
  for (let k = 0; k < n; k++) {
    const ph = (t * 0.34 + k / n + (k % 3) * 0.07) % 1;
    const r0 = (0.4 + ((k * 0.618) % 1) * 0.6) * R0;
    const th0 = k * 2.399;
    const w = (0.9 + ((k * 0.37) % 1) * 0.8) * (k % 2 ? 1 : -1);
    const fade = smooth(0, 0.12, ph);
    let hx: number | undefined;
    let hy = 0;
    x.beginPath();
    for (let s = 0; s < 12; s++) {
      const pp = ph - s * 0.02;
      if (pp < 0) break;
      const q = Math.pow(1 - pp, 1.5);
      const th = th0 + w * (pp * 5 + t * 0.15);
      const px = cx + Math.cos(th) * r0 * q;
      const py = cy + Math.sin(th) * r0 * q * ry;
      if (s === 0) {
        x.moveTo(px, py);
        hx = px;
        hy = py;
      } else x.lineTo(px, py);
    }
    x.strokeStyle = RG(c, 0.6 * fade);
    x.lineWidth = 1.6;
    x.stroke();
    if (hx !== undefined) {
      const sz = 4 + (1 - ph) * 6;
      x.fillStyle = RG(c, 0.95 * fade);
      x.fillRect(hx - sz / 2, hy - sz / 2, sz, sz);
      x.strokeStyle = RG([255, 255, 255], 0.5 * fade);
      x.lineWidth = 1;
      x.strokeRect(hx - sz / 2, hy - sz / 2, sz, sz);
    }
    if (ph > 0.9) flash += (ph - 0.9) * 10;
  }
  flash = Math.min(1, flash);
  glow(x, cx, cy, u * (0.35 + flash * 0.35), c, 0.25 + flash * 0.5);
  x.strokeStyle = RG([255, 255, 255], 0.85);
  x.lineWidth = 1.6;
  x.beginPath();
  x.arc(cx, cy, u * 0.1 * (1 + flash * 0.15), 0, TAU);
  x.stroke();
  const cyc = (t % 2.2) / 2.2;
  const cp = clamp((cyc - 0.5) / 0.3);
  if (cp > 0) {
    x.strokeStyle = RG([255, 255, 255], 0.95);
    x.lineWidth = 2.4;
    x.lineCap = "round";
    x.beginPath();
    const a1 = [cx - u * 0.045, cy + u * 0.005];
    const a2 = [cx - u * 0.01, cy + u * 0.04];
    const a3 = [cx + u * 0.05, cy - u * 0.035];
    x.moveTo(a1[0], a1[1]);
    const f1 = clamp(cp * 2);
    x.lineTo(lerp(a1[0], a2[0], f1), lerp(a1[1], a2[1], f1));
    if (cp > 0.5) {
      const f2 = (cp - 0.5) * 2;
      x.lineTo(lerp(a2[0], a3[0], f2), lerp(a2[1], a3[1], f2));
    }
    x.stroke();
  }
  x.restore();
};
