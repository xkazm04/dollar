/** Aidio Gen: a mirrored waveform with a playhead sweeping through the set. */
import { BONE, RG, clamp, easeOut, glow, p2, setMono } from "../primitives";
import type { Motif } from "../types";

export const waveform: Motif = (x, t, L, sc) => {
  const c = sc.rgb;
  const n = Math.max(24, Math.floor(L.aw / 10));
  const width = L.aw * 0.94;
  const x0 = L.cx - width / 2;
  const bw = (width / n) * 0.62;
  const cy = L.cy;
  const maxH = L.ah * 0.46;
  const play = x0 + ((t * 0.13 + 0.12) % 1) * width;
  x.save();
  x.globalCompositeOperation = "lighter";
  for (let k = 0; k < n; k++) {
    const bx = x0 + ((k + 0.5) * width) / n;
    const env = Math.pow(Math.sin((Math.PI * (k + 0.5)) / n), 0.55);
    const amp = clamp(
      0.14 + 0.86 * Math.abs(Math.sin(k * 0.29 + t * 2.2) * Math.sin(k * 0.11 - t * 1.3)) + 0.18 * Math.sin(k * 0.9 + t * 4.1),
      0.05,
      1,
    );
    const h = amp * env * maxH * easeOut(t * 1.6 - k * 0.004);
    const played = bx < play;
    const near = Math.max(0, 1 - Math.abs(bx - play) / (width * 0.05));
    x.fillStyle = RG(c, played ? 0.95 : 0.26 + near * 0.4);
    x.fillRect(bx - bw / 2, cy - h, bw, h);
    x.fillStyle = RG(c, played ? 0.55 : 0.14);
    x.fillRect(bx - bw / 2, cy + 2, bw, h * 0.82);
    if (near > 0.5) {
      x.fillStyle = RG([255, 255, 255], (near - 0.5) * 0.8);
      x.fillRect(bx - bw / 2, cy - h, bw, 2);
    }
  }
  x.fillStyle = RG(c, 0.3);
  x.fillRect(x0, cy - 0.5, width, 1);
  glow(x, play, cy, L.u * 0.5, c, 0.28);
  x.fillStyle = RG([255, 255, 255], 0.9);
  x.fillRect(play - 0.5, cy - maxH * 1.12, 1.5, maxH * 2.3);
  x.beginPath();
  x.moveTo(play - 5, cy - maxH * 1.12);
  x.lineTo(play + 5, cy - maxH * 1.12);
  x.lineTo(play, cy - maxH * 1.12 + 7);
  x.fill();
  x.restore();
  x.save();
  setMono(x, Math.max(9, L.H * 0.022), 600);
  x.fillStyle = BONE;
  x.textAlign = "left";
  const sec = Math.floor(((play - x0) / width) * 214);
  x.fillText(p2(Math.floor(sec / 60)) + ":" + p2(sec % 60), play + 8, cy - maxH * 1.08);
  x.restore();
};
