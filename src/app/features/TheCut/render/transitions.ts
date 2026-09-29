/**
 * Transition compositors: each blends buffer A (outgoing frame) into buffer B (incoming frame) on the stage.
 * Registered by `TransitionType`; add one here and in lib/edit.ts `TRANSITIONS` to give the editor a new cut.
 */
import type { TransitionType } from "../lib/edit";
import { lightLeak } from "./title";
import { SIG, TAU, clamp, easeIO, easeOut } from "./primitives";
import type { Layout, StageEnv, TransitionDesc } from "./types";

type Compositor = (E: StageEnv, p: number, tr: TransitionDesc, L: Layout) => void;

const dissolve: Compositor = ({ ctx: x, cA, cB, W, H }, p) => {
  x.drawImage(cA, 0, 0, W, H);
  x.globalAlpha = easeIO(p);
  const z = 1 + (1 - easeIO(p)) * 0.025;
  x.drawImage(cB, (-(z - 1) * W) / 2, (-(z - 1) * H) / 2, W * z, H * z);
  x.globalAlpha = 1;
};

const whip: Compositor = ({ ctx: x, cA, cB, W, H }, p) => {
  const e = easeIO(p);
  const off = e * W;
  const blur = Math.sin(Math.PI * p) * W * 0.07;
  const taps = 6;
  for (let k = 0; k < taps; k++) {
    const d = (k / (taps - 1) - 0.5) * blur;
    x.globalAlpha = 1 / (k + 1);
    x.drawImage(cA, -off + d, 0, W, H);
  }
  for (let k = 0; k < taps; k++) {
    const d = (k / (taps - 1) - 0.5) * blur;
    x.globalAlpha = 1 / (k + 1);
    x.drawImage(cB, W - off + d, 0, W, H);
  }
  x.globalAlpha = 1;
  x.save();
  x.globalCompositeOperation = "lighter";
  const sa = Math.sin(Math.PI * p);
  for (let k = 0; k < 7; k++) {
    const yy = ((k * 0.613 + p * 0.3) % 1) * H;
    x.fillStyle = `rgba(255,240,220,${0.22 * sa})`;
    x.fillRect(0, yy, W, 1 + (k % 3));
  }
  x.restore();
};

const glitch: Compositor = ({ ctx: x, cA, cB, W, H }, p) => {
  x.drawImage(p < 0.5 ? cA : cB, 0, 0, W, H);
  const amp = 1 - Math.abs(2 * p - 1);
  const cw = cA.width;
  const ch = cA.height;
  for (let k = 0; k < 10; k++) {
    const y0 = Math.random() * H;
    const h = (0.02 + Math.random() * 0.12) * H;
    const dx = (Math.random() - 0.5) * W * 0.16 * (0.3 + amp);
    const src = Math.random() < p ? cB : cA;
    x.drawImage(src, 0, (y0 / H) * ch, cw, (h / H) * ch, dx, y0, W, h);
    x.save();
    x.globalCompositeOperation = "lighter";
    x.fillStyle = Math.random() < 0.5 ? "rgba(255,0,90,.16)" : "rgba(0,255,230,.14)";
    x.fillRect(dx, y0, W, h);
    x.restore();
  }
  x.save();
  x.globalCompositeOperation = "difference";
  x.fillStyle = "rgba(255,255,255,.22)";
  for (let k = 0; k < 3; k++) if (Math.random() < 0.5) x.fillRect(0, Math.random() * H, W, 2 + Math.random() * 6);
  x.restore();
};

function irisLike(match: boolean): Compositor {
  return ({ ctx: x, cA, cB, W, H }, p, _tr, L) => {
    const { cx, cy } = L;
    const Rm = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy));
    const r = easeIO(p) * Rm;
    x.drawImage(cA, 0, 0, W, H);
    x.save();
    x.beginPath();
    x.arc(cx, cy, Math.max(0.1, r), 0, TAU);
    x.clip();
    const zz = 1 + (1 - easeIO(p)) * (match ? 0.25 : 0.1);
    x.drawImage(cB, cx - cx * zz, cy - cy * zz, W * zz, H * zz);
    x.restore();
    x.save();
    x.strokeStyle = SIG;
    x.globalAlpha = (1 - p) * 0.9;
    x.lineWidth = 2 + (1 - p) * 5;
    x.beginPath();
    x.arc(cx, cy, Math.max(0.1, r), 0, TAU);
    x.stroke();
    if (match) {
      x.globalAlpha = (1 - p) * 0.5;
      x.lineWidth = 1;
      x.beginPath();
      x.arc(cx, cy, Math.max(0.1, r * 0.8), 0, TAU);
      x.stroke();
    }
    x.restore();
  };
}

const leak: Compositor = ({ ctx: x, cA, cB, W, H }, p, tr) => {
  const fromTitle = tr.from.i === -1;
  let lk: number;
  if (fromTitle) {
    lk = 1 - easeOut(p);
    x.drawImage(cB, 0, 0, W, H);
  } else {
    lk = Math.sin(Math.PI * p);
    x.drawImage(p < 0.5 ? cA : cB, 0, 0, W, H);
  }
  lightLeak(x, W, H, lk * (fromTitle ? 1 : 0.95), tr.from.t);
};

const COMPOSITORS: Record<TransitionType, Compositor> = {
  dissolve,
  whip,
  glitch,
  iris: irisLike(false),
  match: irisLike(true),
  leak,
};

export function compositeTransition(E: StageEnv, tr: TransitionDesc, L: Layout) {
  const x = E.ctx;
  const type: TransitionType = L.reduce ? "dissolve" : tr.type;
  x.setTransform(E.dpr, 0, 0, E.dpr, 0, 0);
  x.globalAlpha = 1;
  x.globalCompositeOperation = "source-over";
  x.fillStyle = "#000";
  x.fillRect(0, 0, E.W, E.H);
  COMPOSITORS[type](E, clamp(tr.p), tr, L);
}
