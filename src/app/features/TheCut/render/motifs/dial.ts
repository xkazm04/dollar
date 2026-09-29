/** Time Pulse: a radar-swept dial with focus rings filling and a running clock. */
import { BONE, RG, TAU, easeOut, p2, setDisplay, setMono } from "../primitives";
import type { Motif } from "../types";

const RINGS: ReadonlyArray<readonly [number, number]> = [
  [0.3, 0.72],
  [0.42, 0.55],
  [0.54, 0.9],
];

export const dial: Motif = (x, t, L, sc) => {
  const c = sc.rgb;
  const cx = L.cx + L.W * 0.07 * (1 - L.hold);
  const cy = L.cy;
  const R = Math.min(L.ah * 0.5, L.aw * 0.48) * 0.98;
  x.save();
  x.globalCompositeOperation = "lighter";
  const sw = t * 1.35;
  for (let k = 0; k < 60; k++) {
    const a = (k / 60) * TAU - Math.PI / 2;
    const major = k % 5 === 0;
    const d = (((sw - (a + Math.PI / 2)) % TAU) + TAU) % TAU;
    const lit = d < 1 ? 1 - d : 0;
    x.strokeStyle = RG(c, (major ? 0.55 : 0.25) + lit * 0.5);
    x.lineWidth = major ? 2.2 : 1;
    const r1 = R * (major ? 0.86 : 0.92);
    x.beginPath();
    x.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    x.lineTo(cx + Math.cos(a) * R * 0.99, cy + Math.sin(a) * R * 0.99);
    x.stroke();
  }
  const ha = sw - Math.PI / 2;
  for (let k = 0; k < 28; k++) {
    x.fillStyle = RG(c, Math.pow(1 - k / 28, 2) * 0.26);
    x.beginPath();
    x.moveTo(cx, cy);
    x.arc(cx, cy, R * 0.95, ha - (k + 1) * 0.035, ha - k * 0.035);
    x.closePath();
    x.fill();
  }
  x.strokeStyle = RG([255, 255, 255], 0.85);
  x.lineWidth = 1.6;
  x.beginPath();
  x.moveTo(cx, cy);
  x.lineTo(cx + Math.cos(ha) * R * 0.93, cy + Math.sin(ha) * R * 0.93);
  x.stroke();
  for (let k = 0; k < 3; k++) {
    const ph = (t * 0.7 + k / 3) % 1;
    x.strokeStyle = RG(c, Math.pow(1 - ph, 2) * 0.55);
    x.lineWidth = 1.5;
    x.beginPath();
    x.arc(cx, cy, R * (0.12 + ph * 1.02), 0, TAU);
    x.stroke();
  }
  const gr = easeOut(t * 0.6);
  x.lineCap = "round";
  for (const [rf, fill] of RINGS) {
    const rr = R * rf;
    x.lineWidth = R * 0.045;
    x.strokeStyle = RG(c, 0.14);
    x.beginPath();
    x.arc(cx, cy, rr, 0, TAU);
    x.stroke();
    x.strokeStyle = RG(c, 0.95);
    x.beginPath();
    x.arc(cx, cy, rr, -Math.PI / 2, -Math.PI / 2 + TAU * fill * gr);
    x.stroke();
  }
  x.restore();
  x.save();
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.fillStyle = BONE;
  const mins = 9 * 60 + 41 + Math.floor(t * 2);
  setDisplay(x, R * 0.2, 700);
  x.fillText(p2(Math.floor(mins / 60)) + ":" + p2(mins % 60), cx, cy + R * 0.01);
  setMono(x, Math.max(8, R * 0.055), 600);
  x.fillStyle = RG(c, 0.95);
  x.fillText("FOCUS", cx, cy - R * 0.14);
  x.restore();
};
