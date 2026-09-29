/** Postmaniac: air-mail envelopes streaking across, franked with a postmark. */
import { RG, TAU, clamp, easeOut, p2, setMono } from "../primitives";
import type { Motif } from "../types";

export const airmail: Motif = (x, t, L, sc) => {
  const c = sc.rgb;
  const u = L.u;
  x.save();
  x.beginPath();
  x.rect(L.cx - L.aw / 2 - 10, 0, L.aw + 20, L.H);
  x.clip();
  x.globalCompositeOperation = "lighter";
  const ang = -0.3;
  const ca = Math.cos(ang);
  const sa = Math.sin(ang);
  for (let k = 0; k < 8; k++) {
    const r1 = (k * 0.7391) % 1;
    const r2 = (k * 0.3187 + 0.13) % 1;
    const sp = 0.1 + r1 * 0.09;
    const s = (t * sp + k * 0.127) % 1;
    const sz = u * (0.34 + r2 * 0.34);
    const span = L.aw * 1.3;
    const ex = L.cx - span / 2 + s * span;
    const ey = L.cy + (r2 - 0.5) * L.ah * 0.9 + (0.5 - s) * L.ah * 0.55;
    const alpha = Math.min(1, s * 8, (1 - s) * 8) * (0.5 + r1 * 0.5);
    // streaks
    for (let q = 0; q < 3; q++) {
      const ln = sz * (1.2 + q * 0.55);
      const yy = (q - 1) * sz * 0.18;
      const g = x.createLinearGradient(ex - ca * ln, ey - sa * ln, ex, ey);
      g.addColorStop(0, RG(c, 0));
      g.addColorStop(1, RG(c, 0.5 * alpha));
      x.strokeStyle = g;
      x.lineWidth = 1.4;
      x.beginPath();
      x.moveTo(ex - ca * ln + yy * -sa, ey - sa * ln + yy * ca);
      x.lineTo(ex + yy * -sa, ey + yy * ca);
      x.stroke();
    }
    x.save();
    x.translate(ex, ey);
    x.rotate(ang + 0.05);
    x.globalAlpha = alpha;
    const w = sz;
    const h = sz * 0.64;
    x.globalCompositeOperation = "source-over";
    x.fillStyle = "rgba(232,240,246,.94)";
    x.fillRect(-w / 2, -h / 2, w, h);
    x.lineWidth = Math.max(3, h * 0.07);
    x.setLineDash([h * 0.13, h * 0.13]);
    x.strokeStyle = RG(c, 1);
    x.strokeRect(-w / 2 + 2, -h / 2 + 2, w - 4, h - 4);
    x.lineDashOffset = h * 0.13;
    x.strokeStyle = "#e8503a";
    x.strokeRect(-w / 2 + 2, -h / 2 + 2, w - 4, h - 4);
    x.setLineDash([]);
    x.strokeStyle = "rgba(40,50,70,.5)";
    x.lineWidth = 1.2;
    x.beginPath();
    x.moveTo(-w / 2 + 3, -h / 2 + 3);
    x.lineTo(0, h * 0.08);
    x.lineTo(w / 2 - 3, -h / 2 + 3);
    x.stroke();
    x.fillStyle = RG(c, 0.95);
    x.fillRect(w * 0.26, -h * 0.36, w * 0.16, w * 0.12);
    x.fillStyle = "rgba(40,50,70,.55)";
    x.fillRect(-w * 0.3, h * 0.1, w * 0.34, 2);
    x.fillRect(-w * 0.3, h * 0.2, w * 0.22, 2);
    x.restore();
  }
  x.restore();
  const pm = clamp((t - 1.0) / 0.3);
  if (pm > 0) {
    x.save();
    x.translate(L.cx + L.aw * 0.26, L.cy - L.ah * 0.2);
    x.rotate(-0.17);
    const ps = 1 + (1 - easeOut(pm)) * 0.6;
    x.scale(ps, ps);
    x.globalAlpha = pm * 0.92;
    const r = u * 0.3;
    x.strokeStyle = RG(c, 1);
    x.lineWidth = 2.4;
    x.beginPath();
    x.arc(0, 0, r, 0, TAU);
    x.stroke();
    x.lineWidth = 1.2;
    x.beginPath();
    x.arc(0, 0, r * 0.8, 0, TAU);
    x.stroke();
    for (let k = 0; k < 5; k++) {
      x.beginPath();
      for (let m = 0; m <= 20; m++) {
        const xx = r + m * r * 0.09;
        const yy2 = (k - 2) * r * 0.22 + Math.sin(m * 0.9 + k) * 3;
        if (m === 0) x.moveTo(xx, yy2);
        else x.lineTo(xx, yy2);
      }
      x.stroke();
    }
    x.fillStyle = RG(c, 1);
    x.textAlign = "center";
    x.textBaseline = "middle";
    setMono(x, r * 0.2, 700);
    x.fillText("AIR MAIL", 0, -r * 0.1);
    x.fillText(p2((Math.floor(t * 3) % 28) + 1) + " SEP", 0, r * 0.22);
    x.restore();
  }
};
