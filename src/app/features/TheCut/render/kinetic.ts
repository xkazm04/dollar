/** Kinetic type: per-letter title animations and letter-spaced lines. */
import type { TitleStyle } from "../lib/edit";
import { SIG, HALO, clamp, easeIO, easeOut, setDisplay, setMono } from "./primitives";
import type { Ctx } from "./types";

let widthCache = new Map<string, number[]>();

/** Drop cached glyph metrics (call when web fonts finish loading). */
export function resetTypeMetrics() {
  widthCache = new Map();
}

export function letterWidths(x: Ctx, str: string, size: number): number[] {
  const key = str + "|" + Math.round(size * 2);
  const hit = widthCache.get(key);
  if (hit) return hit;
  setDisplay(x, size);
  const a: number[] = [];
  for (let i = 0; i < str.length; i++) a.push(x.measureText(str[i]).width);
  if (widthCache.size > 400) widthCache = new Map();
  widthCache.set(key, a);
  return a;
}

export function fitSize(x: Ctx, str: string, maxW: number, maxS: number) {
  const a = letterWidths(x, str, 100);
  let tot = 0;
  for (const w of a) tot += w;
  tot += 100 * 0.02 * (a.length - 1);
  return Math.min(maxS, maxW / (tot / 100));
}

/** Glyph with a dark halo so type stays legible over bright key art. */
export function haloGlyph(x: Ctx, ch: string, px: number, py: number, size: number, halo?: string) {
  x.save();
  x.lineJoin = "round";
  x.lineWidth = Math.max(2, size * 0.05);
  x.strokeStyle = halo || HALO;
  x.strokeText(ch, px, py);
  x.restore();
  x.fillText(ch, px, py);
}

const SCRAMBLE = "0123456789$%#&@+=";

export type KineticStyle = TitleStyle | "default";

export interface KineticOptions {
  acc?: string;
  halo?: string;
  hollow?: { from: number; sweep: number } | null;
}

export interface KineticResult {
  x0: number;
  total: number;
  pos: number[];
  ws: number[];
}

export function kineticText(
  x: Ctx,
  str: string,
  x0: number,
  y: number,
  size: number,
  prog: number,
  style: KineticStyle,
  col: string,
  t: number,
  opt: KineticOptions = {},
): KineticResult {
  const n = str.length;
  const ws = letterWidths(x, str, size);
  const tr = size * (0.3 * (1 - easeOut(prog)) + 0.016);
  let total = 0;
  for (let k = 0; k < n; k++) total += ws[k];
  total += tr * (n - 1);
  const st = 0.42 / Math.max(1, n);
  let px = x0;
  const pos: number[] = [];
  setDisplay(x, size);
  x.textBaseline = "alphabetic";
  x.textAlign = "left";
  x.save();
  if (style === "rise") {
    x.beginPath();
    x.rect(x0 - 8, y - size * 0.9, total + 16, size * 1.08);
    x.clip();
  }
  if (style === "wipe") {
    const ew = easeIO(prog);
    x.beginPath();
    x.rect(x0 - 8, y - size, total * ew + 8, size * 1.2);
    x.clip();
  }
  for (let k = 0; k < n; k++) {
    const ch = str[k];
    const w = ws[k];
    const lp = style === "wipe" ? 1 : clamp((prog - k * st) / (1 - st * (n - 1)));
    const e = easeOut(lp);
    pos.push(px);
    if (ch !== " " && lp > 0) {
      x.save();
      x.fillStyle = col;
      const hollow = opt.hollow && k >= opt.hollow.from;
      const hl = opt.halo;
      switch (style) {
        case "flip":
          x.translate(px + w / 2, y - size * 0.35);
          x.scale(Math.max(0.03, Math.abs(Math.cos((1 - e) * 1.5708))), 1);
          x.textAlign = "center";
          haloGlyph(x, ch, 0, size * 0.35, size, hl);
          break;
        case "slide": {
          const xo = (1 - e) * size * 1.7;
          x.globalAlpha = e;
          if (lp < 1) {
            x.fillStyle = col;
            x.globalAlpha = 0.35 * (1 - e);
            x.fillRect(px + xo + w * 0.4, y - size * 0.5, (1 - e) * size * 2.6, 1.5);
            x.fillRect(px + xo + w * 0.4, y - size * 0.25, (1 - e) * size * 1.8, 1);
            x.globalAlpha = e;
          }
          haloGlyph(x, ch, px + xo, y, size, hl);
          break;
        }
        case "eq":
          x.translate(px, y);
          x.scale(1, 0.18 + 0.82 * e + (lp >= 1 ? 0.07 * Math.sin(t * 7 + k * 1.3) : 0));
          haloGlyph(x, ch, 0, 0, size, hl);
          break;
        case "scramble": {
          const show = lp >= 0.85 ? ch : SCRAMBLE[(Math.floor(t * 30) + k * 7) % SCRAMBLE.length];
          if (lp < 0.85) x.fillStyle = opt.acc || col;
          x.globalAlpha = Math.min(1, lp * 3);
          haloGlyph(x, show, px, y, size, hl);
          break;
        }
        case "converge": {
          const ang = k * 2.4 + (1 - e) * 4;
          const R = (1 - e) * size * 2.4;
          x.globalAlpha = e;
          haloGlyph(x, ch, px + Math.cos(ang) * R, y + Math.sin(ang) * R * 0.55, size, hl);
          break;
        }
        case "slice":
          for (let s = 0; s < 3; s++) {
            x.save();
            x.translate((s - 1) * (1 - e) * size * 0.9, 0);
            x.beginPath();
            x.rect(px - 4, y - size * 0.88 + s * size * 0.34, w + 8, size * 0.35);
            x.clip();
            haloGlyph(x, ch, px, y, size, hl);
            x.restore();
          }
          break;
        case "tick": {
          const e2 = Math.floor(lp * 5) / 5;
          const s3 = 1 + (1 - e2) * 0.35;
          x.translate(px + w / 2, y - size * 0.35);
          x.scale(s3, s3);
          x.globalAlpha = 0.35 + 0.65 * e2;
          x.textAlign = "center";
          haloGlyph(x, ch, 0, size * 0.35, size, hl);
          break;
        }
        case "link":
          x.globalAlpha = e;
          haloGlyph(x, ch, px, y - (1 - e) * size * 1.3 - Math.sin(e * Math.PI) * size * 0.08, size, hl);
          break;
        case "wipe":
          haloGlyph(x, ch, px, y, size, hl);
          break;
        default:
          if (hollow && opt.hollow) {
            const yy = y + (1 - e) * size * 0.95;
            x.lineJoin = "round";
            x.lineWidth = Math.max(2.4, size * 0.03);
            x.strokeStyle = col;
            x.strokeText(ch, px, yy);
            x.fillStyle = "#050506";
            x.fillText(ch, px, yy);
            const f = clamp(opt.hollow.sweep * (n - opt.hollow.from) - (k - opt.hollow.from));
            if (f > 0) {
              x.save();
              x.beginPath();
              x.rect(px - 4, y - size, (w + 8) * f, size * 1.2);
              x.clip();
              x.fillStyle = col;
              x.fillText(ch, px, yy);
              x.restore();
            }
          } else haloGlyph(x, ch, px, y + (1 - e) * size * 0.95, size, hl);
      }
      x.restore();
    }
    px += w + tr;
  }
  if (style === "link" && prog > 0.3) {
    x.strokeStyle = col;
    x.lineWidth = 1;
    x.globalAlpha = 0.5 * clamp((prog - 0.3) / 0.5);
    x.beginPath();
    for (let k = 0; k < n; k++) {
      if (str[k] === " ") continue;
      const cxk = pos[k] + ws[k] / 2;
      const cyk = y - size * 0.35;
      if (k === 0 || str[k - 1] === " ") x.moveTo(cxk, cyk);
      else x.lineTo(cxk, cyk);
    }
    x.stroke();
  }
  if (style === "wipe" && prog < 1 && prog > 0) {
    x.globalAlpha = 1;
    x.fillStyle = opt.acc || SIG;
    x.fillRect(x0 + total * easeIO(prog) - 1, y - size * 0.95, 3, size * 1.1);
  }
  x.restore();
  return { x0, total, pos, ws };
}

/** A centred, letter-spaced line that types on left to right as `alpha` goes 0..1. */
export function spacedLine(
  x: Ctx,
  str: string,
  cx: number,
  y: number,
  size: number,
  sp: number,
  alpha: number,
  col: string,
  mono = false,
) {
  if (mono) setMono(x, size, 500);
  else setDisplay(x, size, 600);
  const n = str.length;
  const ws: number[] = [];
  let tot = 0;
  for (let k = 0; k < n; k++) {
    ws[k] = x.measureText(str[k]).width;
    tot += ws[k];
  }
  tot += sp * (n - 1);
  let px = cx - tot / 2;
  x.textAlign = "left";
  x.fillStyle = col;
  for (let k = 0; k < n; k++) {
    const a = clamp(alpha * (n + 6) - k);
    if (a > 0 && str[k] !== " ") {
      x.globalAlpha = a;
      x.fillText(str[k], px, y);
    }
    px += ws[k] + sp;
  }
  x.globalAlpha = 1;
  return tot;
}
