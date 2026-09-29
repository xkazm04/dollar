/** Bill Pilot: a scrolling receipt, a PAID stamp and a paper plane carrying the invoice away. */
import { RG, TAU, clamp, easeOut, p2, roundRect, setDisplay, setMono } from "../primitives";
import type { Motif } from "../types";

const LINES = ["SUBSCRIPTION", "CONSULTING", "HOSTING", "DESIGN WORK", "LICENCE", "SUPPORT", "RETAINER", "TRAVEL", "DOMAIN", "PRINTING", "MAINTENANCE", "TRAINING"];

export const receipt: Motif = (x, t, L, sc) => {
  const c = sc.rgb;
  const u = L.u;
  const rx = L.cx - L.aw * 0.16;
  const pw = u * 0.74;
  const top = L.cy - L.ah * 0.56;
  const bot = L.cy + L.ah * 0.56;
  const rh = u * 0.1;
  // paper strip
  x.save();
  x.beginPath();
  x.rect(rx - pw / 2, top, pw, bot - top);
  x.clip();
  x.fillStyle = "rgba(226,238,230,.96)";
  x.fillRect(rx - pw / 2, top, pw, bot - top);
  const sp = u * 0.3;
  const off = (t * sp) % rh;
  const base = Math.floor((t * sp) / rh);
  const rows = Math.ceil((bot - top) / rh) + 1;
  x.textBaseline = "middle";
  x.fillStyle = "#16211b";
  const fs = Math.max(7, rh * 0.5);
  setMono(x, fs, 600);
  for (let k = 0; k < rows; k++) {
    const idx = base - k;
    const y = top + k * rh + off + rh / 2;
    const h1 = Math.abs(Math.imul(idx, 2654435761) >>> 8);
    x.globalAlpha = 0.82;
    x.textAlign = "left";
    x.fillText(LINES[h1 % LINES.length], rx - pw / 2 + pw * 0.09, y);
    x.textAlign = "right";
    x.fillText(String(10 + ((h1 >> 4) % 480)) + "." + p2((h1 >> 9) % 100), rx + pw / 2 - pw * 0.09, y);
    x.globalAlpha = 0.18;
    x.fillRect(rx - pw / 2 + pw * 0.09, y + rh * 0.42, pw * 0.82, 1);
  }
  x.globalAlpha = 1;
  // total band
  const fy = L.cy + L.ah * 0.28;
  x.fillStyle = "#11201a";
  x.fillRect(rx - pw / 2, fy, pw, rh * 1.5);
  const tot = 12480 + Math.floor(t * 3170);
  setMono(x, fs * 1.15, 700);
  x.fillStyle = RG(c, 1);
  x.textAlign = "left";
  x.fillText("TOTAL", rx - pw / 2 + pw * 0.09, fy + rh * 0.75);
  x.textAlign = "right";
  x.fillText(String(tot).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + ".00", rx + pw / 2 - pw * 0.09, fy + rh * 0.75);
  x.restore();
  // jagged edge
  x.save();
  x.fillStyle = "#060608";
  for (let k = 0; k < pw / 8; k++) {
    const zx = rx - pw / 2 + k * 8;
    x.beginPath();
    x.moveTo(zx, top);
    x.lineTo(zx + 4, top + 5);
    x.lineTo(zx + 8, top);
    x.fill();
  }
  x.restore();
  // PAID stamp
  const st = clamp((t - 1.35) / 0.35);
  if (st > 0) {
    x.save();
    x.translate(rx + pw * 0.1, L.cy - L.ah * 0.2);
    x.rotate(-0.21);
    const sk = 1 + (1 - easeOut(st)) * 1.4;
    x.scale(sk, sk);
    x.globalAlpha = st;
    setDisplay(x, u * 0.3, 700);
    x.textAlign = "center";
    x.textBaseline = "middle";
    const tw = x.measureText("PAID").width;
    x.lineWidth = 3;
    x.strokeStyle = RG(c, 1);
    roundRect(x, -tw / 2 - 12, -u * 0.19, tw + 24, u * 0.38, 4);
    x.stroke();
    x.fillStyle = RG(c, 1);
    x.fillText("PAID", 0, 2);
    x.restore();
  }
  // paper plane path
  x.save();
  x.globalCompositeOperation = "lighter";
  const p0 = [rx + pw / 2 + u * 0.15, L.cy + L.ah * 0.32];
  const p1 = [rx + pw / 2 + u * 0.9, L.cy + L.ah * 0.3];
  const p2_ = [rx + pw / 2 + u * 0.9, L.cy - L.ah * 0.4];
  const p3 = [Math.min(L.cx + L.aw * 0.48, rx + pw / 2 + u * 1.9), L.cy - L.ah * 0.36];
  const bz = (s: number) => {
    const a = 1 - s;
    return [
      a * a * a * p0[0] + 3 * a * a * s * p1[0] + 3 * a * s * s * p2_[0] + s * s * s * p3[0],
      a * a * a * p0[1] + 3 * a * a * s * p1[1] + 3 * a * s * s * p2_[1] + s * s * s * p3[1],
    ];
  };
  x.setLineDash([6, 8]);
  x.lineDashOffset = -t * 26;
  x.strokeStyle = RG(c, 0.5);
  x.lineWidth = 1.5;
  x.beginPath();
  x.moveTo(p0[0], p0[1]);
  x.bezierCurveTo(p1[0], p1[1], p2_[0], p2_[1], p3[0], p3[1]);
  x.stroke();
  x.setLineDash([]);
  const s = (t * 0.2) % 1;
  const pp = bz(s);
  const pn = bz(Math.min(1, s + 0.01));
  const ang = Math.atan2(pn[1] - pp[1], pn[0] - pp[0]);
  for (let k = 1; k < 10; k++) {
    const tp = bz(Math.max(0, s - k * 0.012));
    x.fillStyle = RG(c, 0.3 * (1 - k / 10));
    x.beginPath();
    x.arc(tp[0], tp[1], 3 - k * 0.2, 0, TAU);
    x.fill();
  }
  x.translate(pp[0], pp[1]);
  x.rotate(ang);
  const ps = u * 0.16;
  x.fillStyle = "rgba(236,240,236,.95)";
  x.beginPath();
  x.moveTo(ps, 0);
  x.lineTo(-ps * 0.8, -ps * 0.55);
  x.lineTo(-ps * 0.4, 0);
  x.lineTo(-ps * 0.8, ps * 0.55);
  x.closePath();
  x.fill();
  x.restore();
};
