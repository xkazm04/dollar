/** Mouse of Cards: a fanned hand of post cards, one flipping face up, held by the mouse. */
import { RG, TAU, clamp, easeBack, glowSoft, roundRect } from "../primitives";
import type { Motif } from "../types";

export const cards: Motif = (x, t, L, sc) => {
  const c = sc.rgb;
  const u = L.u;
  const px = L.cx;
  const py = L.cy - u * 0.06;
  const n = 7;
  const cw = u * 0.5;
  const ch = u * 0.86;
  const open = easeBack(t / 1.2) * (1 + 0.03 * Math.sin(t * 1.3));
  x.save();
  x.lineJoin = "round";
  for (let k = 0; k < n; k++) {
    const ang = (k - 3) * 0.24 * open;
    const fl = k === 4 ? clamp((t - 1.5) / 0.5) : 0;
    x.save();
    x.translate(px, py);
    x.rotate(ang);
    const flipS = fl > 0 ? Math.abs(Math.cos(fl * Math.PI)) : 1;
    const face = fl > 0.5;
    x.translate(0, -ch / 2);
    x.scale(Math.max(0.05, face ? flipS : 1), 1);
    if (fl > 0 && !face) x.scale(flipS, 1);
    roundRect(x, -cw / 2, -ch / 2, cw, ch, cw * 0.08);
    if (face) {
      x.fillStyle = "#efe9dc";
      x.fill();
      x.strokeStyle = RG(c, 1);
      x.lineWidth = 2;
      x.stroke();
      x.fillStyle = RG(c, 1);
      x.beginPath();
      x.arc(-cw * 0.22, -ch * 0.3, cw * 0.1, 0, TAU);
      x.fill();
      x.fillStyle = "rgba(30,30,40,.6)";
      x.fillRect(-cw * 0.06, -ch * 0.34, cw * 0.3, 3);
      x.fillRect(-cw * 0.06, -ch * 0.27, cw * 0.2, 3);
      x.fillStyle = "rgba(30,30,40,.18)";
      x.fillRect(-cw * 0.34, -ch * 0.1, cw * 0.68, ch * 0.28);
      x.fillStyle = "rgba(30,30,40,.5)";
      x.fillRect(-cw * 0.34, ch * 0.24, cw * 0.5, 3);
      x.fillRect(-cw * 0.34, ch * 0.3, cw * 0.38, 3);
      x.fillStyle = RG(c, 1);
      x.beginPath();
      x.arc(cw * 0.26, ch * 0.38, cw * 0.05, 0, TAU);
      x.fill();
    } else {
      x.fillStyle = "#12070a";
      x.fill();
      x.strokeStyle = RG(c, 0.85);
      x.lineWidth = 1.6;
      x.stroke();
      x.save();
      roundRect(x, -cw / 2 + 5, -ch / 2 + 5, cw - 10, ch - 10, 3);
      x.clip();
      x.strokeStyle = RG(c, 0.3);
      x.lineWidth = 1;
      x.beginPath();
      for (let d = -ch; d < ch + cw; d += 9) {
        x.moveTo(-cw / 2 + d, -ch / 2);
        x.lineTo(-cw / 2 + d - ch * 0.6, ch / 2);
        x.moveTo(-cw / 2 - d + cw, -ch / 2);
        x.lineTo(-cw / 2 - d + cw + ch * 0.6, ch / 2);
      }
      x.stroke();
      x.restore();
      x.fillStyle = RG(c, 0.55);
      x.beginPath();
      x.arc(0, 0, cw * 0.1, 0, TAU);
      x.fill();
    }
    x.restore();
  }
  // mouse: head + ears
  const mr = u * 0.21;
  x.fillStyle = RG(c, 1);
  x.strokeStyle = "#06060a";
  x.lineWidth = 4;
  for (const e of [-1, 1]) {
    x.beginPath();
    x.arc(px + e * mr * 0.95, py - mr * 1.05, mr * 0.62, 0, TAU);
    x.fill();
    x.stroke();
  }
  x.beginPath();
  x.arc(px, py - mr * 0.1, mr, 0, TAU);
  x.fill();
  x.stroke();
  x.fillStyle = "#06060a";
  const bl = t % 3.4 > 3.3 ? 0.2 : 1;
  x.beginPath();
  x.ellipse(px - mr * 0.36, py - mr * 0.2, mr * 0.1, mr * 0.14 * bl, 0, 0, TAU);
  x.ellipse(px + mr * 0.36, py - mr * 0.2, mr * 0.1, mr * 0.14 * bl, 0, 0, TAU);
  x.fill();
  x.beginPath();
  x.arc(px, py + mr * 0.12, mr * 0.22, 0.2, Math.PI - 0.2);
  x.lineWidth = 3;
  x.stroke();
  x.restore();
  glowSoft(x, px, py - u * 0.3, u * 1.1, c, 0.12);
};
