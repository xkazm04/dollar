/** Canvas drawing primitives: easing, colour, shapes, fonts. */
import { displayFont, monoFont } from "../fonts";
import { rgba, type RGB } from "../lib/color";
import type { Ctx } from "./types";

export const TAU = Math.PI * 2;
export const BONE = "#ece6d8";
export const SIG = "#d6ff3a";
export const HALO = "rgba(6,6,8,.7)";

const FALLBACK_DISPLAY = 'Bahnschrift,"DIN Condensed","Arial Narrow",Impact,Arial,sans-serif';
const FALLBACK_MONO = '"Cascadia Mono","SF Mono",ui-monospace,Consolas,monospace';
const DISP = `${displayFont.style.fontFamily},${FALLBACK_DISPLAY}`;
const MONO = `${monoFont.style.fontFamily},${FALLBACK_MONO}`;

export const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const easeOut = (p: number) => 1 - Math.pow(1 - clamp(p), 3);
export function easeIO(p: number) {
  p = clamp(p);
  return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
}
export function easeBack(p: number) {
  p = clamp(p);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2);
}
export function smooth(a: number, b: number, v: number) {
  const k = clamp((v - a) / (b - a));
  return k * k * (3 - 2 * k);
}
export const p2 = (n: number) => (n < 10 ? "0" + n : "" + n);

/** Deterministic PRNG (mulberry32) so procedural art is identical on every render. */
export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const RG = (c: RGB, a: number) => rgba(c, a);

export function roundRect(x: Ctx, a: number, b: number, w: number, h: number, r: number) {
  r = Math.min(r, w / 2, h / 2);
  x.beginPath();
  x.moveTo(a + r, b);
  x.arcTo(a + w, b, a + w, b + h, r);
  x.arcTo(a + w, b + h, a, b + h, r);
  x.arcTo(a, b + h, a, b, r);
  x.arcTo(a, b, a + w, b, r);
  x.closePath();
}

type StretchCtx = Ctx & { fontStretch?: string; letterSpacing?: string };

export function setDisplay(x: Ctx, size: number, weight = 700) {
  x.font = `${weight} ${size.toFixed(1)}px ${DISP}`;
  const s = x as StretchCtx;
  if ("fontStretch" in s) s.fontStretch = "normal";
}

export function setMono(x: Ctx, size: number, weight = 500) {
  x.font = `${weight} ${size.toFixed(1)}px ${MONO}`;
  const s = x as StretchCtx;
  if ("fontStretch" in s) s.fontStretch = "normal";
}

export function setLetterSpacing(x: Ctx, px: number) {
  const s = x as StretchCtx;
  if ("letterSpacing" in s) s.letterSpacing = `${px.toFixed(2)}px`;
}

export function glow(x: Ctx, px: number, py: number, r: number, c: RGB, a: number) {
  const g = x.createRadialGradient(px, py, 0, px, py, r);
  g.addColorStop(0, RG(c, a));
  g.addColorStop(0.4, RG(c, a * 0.35));
  g.addColorStop(1, RG(c, 0));
  x.fillStyle = g;
  x.fillRect(px - r, py - r, r * 2, r * 2);
}

export function glowSoft(x: Ctx, px: number, py: number, r: number, c: RGB, a: number) {
  x.save();
  x.globalCompositeOperation = "lighter";
  glow(x, px, py, r, c, a);
  x.restore();
}

export function tcStr(s: number) {
  const fr = Math.floor(s * 24 + 1e-6);
  const ss = Math.floor(fr / 24);
  return "00:" + p2(Math.floor(ss / 60) % 60) + ":" + p2(ss % 60) + ":" + p2(fr % 24);
}
