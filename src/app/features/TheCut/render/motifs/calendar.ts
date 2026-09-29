/** Meat Me: a month grid scanning for a free slot, booking it, the reminder bell ringing. */
import { BONE, RG, TAU, clamp, easeOut, glow, roundRect, setDisplay, setMono } from "../primitives";
import type { Motif } from "../types";

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];

export const calendar: Motif = (x, t, L, sc) => {
  const c = sc.rgb;
  const cols = 7;
  const rows = 5;
  const cell = Math.min((L.ah * 0.6) / rows, (L.aw * 0.78) / cols);
  const gap = cell * 0.13;
  const gw = cols * (cell + gap) - gap;
  const gh = rows * (cell + gap) - gap;
  const gx = L.cx - gw / 2;
  const gy = L.cy - gh / 2 + L.ah * 0.06;
  const tt = t % 4.6;
  x.save();
  setMono(x, Math.max(8, cell * 0.28), 600);
  x.fillStyle = "rgba(236,230,216,.55)";
  x.textAlign = "center";
  x.textBaseline = "middle";
  for (let k = 0; k < cols; k++) x.fillText(DAYS[k], gx + k * (cell + gap) + cell / 2, gy - cell * 0.42);
  x.textAlign = "left";
  x.fillStyle = RG(c, 0.95);
  setDisplay(x, cell * 0.5, 700);
  x.fillText("SEPTEMBER", gx, gy - cell * 1.05);
  const tgt = 2 * cols + 4;
  const scan = Math.floor(tt * 10) % (cols * rows);
  const bookT = 1.7;
  for (let k = 0; k < cols * rows; k++) {
    const px = gx + (k % cols) * (cell + gap);
    const py = gy + Math.floor(k / cols) * (cell + gap);
    const h1 = Math.abs(Math.imul(k + 3, 2654435761) >>> 9);
    const busy = h1 % 100 < 38 && k !== tgt;
    x.globalAlpha = easeOut(t * 2.4 - k * 0.03);
    if (busy) {
      x.fillStyle = RG(c, 0.16);
      roundRect(x, px, py, cell, cell, cell * 0.16);
      x.fill();
      x.save();
      roundRect(x, px, py, cell, cell, cell * 0.16);
      x.clip();
      x.strokeStyle = RG(c, 0.22);
      x.lineWidth = 1;
      x.beginPath();
      for (let d = -cell; d < cell * 2; d += 6) {
        x.moveTo(px + d, py + cell);
        x.lineTo(px + d + cell, py);
      }
      x.stroke();
      x.restore();
    } else {
      x.strokeStyle = RG(c, 0.34);
      x.lineWidth = 1.2;
      roundRect(x, px, py, cell, cell, cell * 0.16);
      x.stroke();
    }
    const dist = (scan - k + cols * rows) % (cols * rows);
    if (tt < bookT && dist < 4 && !busy) {
      x.fillStyle = RG(c, (1 - dist / 4) * 0.55);
      roundRect(x, px, py, cell, cell, cell * 0.16);
      x.fill();
    }
    x.globalAlpha = 1;
  }
  if (tt >= bookT) {
    const b = clamp((tt - bookT) / 0.4);
    const tx = gx + (tgt % cols) * (cell + gap);
    const ty = gy + Math.floor(tgt / cols) * (cell + gap);
    const sc2 = 1 + 0.22 * Math.sin(Math.min(1, b) * Math.PI);
    x.save();
    x.globalCompositeOperation = "lighter";
    glow(x, tx + cell / 2, ty + cell / 2, cell * 2.6, c, 0.55 * b);
    x.restore();
    x.save();
    x.translate(tx + cell / 2, ty + cell / 2);
    x.scale(sc2, sc2);
    x.fillStyle = RG(c, 1);
    roundRect(x, -cell / 2, -cell / 2, cell, cell, cell * 0.16);
    x.fill();
    x.restore();
    const ch = clamp((tt - bookT - 0.3) / 0.5);
    const cw = cell * 3.1;
    const chh = cell * 0.78;
    const chx = tx + cell * 1.25;
    const chy = ty - cell * 1.15;
    if (ch > 0) {
      x.save();
      x.globalAlpha = ch;
      x.translate(0, (1 - easeOut(ch)) * 10);
      x.fillStyle = "#0c1210";
      roundRect(x, chx, chy, cw, chh, 6);
      x.fill();
      x.strokeStyle = RG(c, 1);
      x.lineWidth = 1.6;
      x.stroke();
      x.fillStyle = RG(c, 1);
      x.beginPath();
      x.arc(chx + chh * 0.5, chy + chh / 2, chh * 0.24, 0, TAU);
      x.fill();
      x.strokeStyle = "#06100c";
      x.lineWidth = 2;
      x.beginPath();
      x.moveTo(chx + chh * 0.4, chy + chh / 2);
      x.lineTo(chx + chh * 0.48, chy + chh * 0.6);
      x.lineTo(chx + chh * 0.62, chy + chh * 0.4);
      x.stroke();
      x.fillStyle = BONE;
      setDisplay(x, chh * 0.42, 700);
      x.textAlign = "left";
      x.fillText("14:30 BOOKED", chx + chh * 0.95, chy + chh * 0.52);
      x.restore();
    }
  }
  // reminder bell
  const bx = gx + gw + cell * 0.55;
  const by = gy - cell * 0.95;
  const ring = Math.sin(t * 9) * (tt > bookT + 1 ? 0.35 : 0.03);
  x.save();
  x.translate(bx, by);
  x.rotate(ring);
  x.strokeStyle = RG(c, 0.9);
  x.lineWidth = 1.8;
  x.beginPath();
  x.moveTo(-cell * 0.3, cell * 0.28);
  x.quadraticCurveTo(-cell * 0.3, -cell * 0.3, 0, -cell * 0.3);
  x.quadraticCurveTo(cell * 0.3, -cell * 0.3, cell * 0.3, cell * 0.28);
  x.closePath();
  x.stroke();
  x.beginPath();
  x.arc(0, cell * 0.38, cell * 0.08, 0, TAU);
  x.stroke();
  x.restore();
  x.restore();
};
