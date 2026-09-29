/** Main title (approval band, burn, DOLLAR STORE) and end card, plus the film-burn light leak. */
import { BRAND } from "../lib/brand";
import { BONE, SIG, clamp, easeIO, easeOut, glow, setDisplay, setMono, smooth, tcStr } from "./primitives";
import { fitSize, kineticText, letterWidths, spacedLine } from "./kinetic";
import type { Ctx, Layout, RenderContext } from "./types";

const LEAK_BLOBS: ReadonlyArray<readonly [number, number, number, string]> = [
  [0.04, 0.5, 0.62, "255,92,28"],
  [0.28, 0.85, 0.5, "255,44,108"],
  [0.55, 0.08, 0.62, "255,176,64"],
  [0.92, 0.6, 0.46, "255,110,40"],
];

export function lightLeak(x: Ctx, W: number, H: number, a: number, tt: number) {
  if (a <= 0.002) return;
  x.save();
  x.globalCompositeOperation = "lighter";
  LEAK_BLOBS.forEach((b, k) => {
    const bx = (b[0] + Math.sin(tt * 0.9 + k * 1.7) * 0.06) * W;
    const by = (b[1] + Math.cos(tt * 0.7 + k) * 0.08) * H;
    const r = b[2] * W;
    const g = x.createRadialGradient(bx, by, 0, bx, by, r);
    g.addColorStop(0, `rgba(${b[3]},${Math.min(1, a * 0.95)})`);
    g.addColorStop(0.5, `rgba(${b[3]},${a * 0.34})`);
    g.addColorStop(1, `rgba(${b[3]},0)`);
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
  });
  for (let k = 0; k < 3; k++) {
    const sx = ((k * 0.37 + tt * 0.12) % 1) * W;
    const g2 = x.createLinearGradient(sx - W * 0.12, 0, sx + W * 0.12, 0);
    g2.addColorStop(0, "rgba(255,200,120,0)");
    g2.addColorStop(0.5, `rgba(255,200,120,${a * 0.32})`);
    g2.addColorStop(1, "rgba(255,200,120,0)");
    x.fillStyle = g2;
    x.fillRect(sx - W * 0.12, 0, W * 0.24, H);
  }
  if (a > 0.55) {
    x.fillStyle = `rgba(255,238,214,${(a - 0.55) * 2.1})`;
    x.fillRect(0, 0, W, H);
  }
  x.restore();
}

/** The green "approved for all budgets" preview band. */
function approvalBand(x: Ctx, L: Layout, t: number) {
  const { W, H } = L;
  const k = easeOut(t / 0.22);
  const bh = H * 0.36 * k;
  x.fillStyle = SIG;
  x.fillRect(0, H / 2 - bh / 2, W, bh);
  if (t > 0.16) {
    x.fillStyle = "#0d1206";
    x.textAlign = "center";
    x.textBaseline = "alphabetic";
    setDisplay(x, Math.max(11, H * 0.04), 600);
    x.fillText("THE FOLLOWING PREVIEW HAS BEEN APPROVED FOR", W / 2, H / 2 - H * 0.075);
    const s = fitSize(x, "ALL BUDGETS", W * 0.6, H * 0.17);
    setDisplay(x, s, 700);
    x.fillText("ALL BUDGETS", W / 2, H / 2 + s * 0.32);
    setMono(x, Math.max(8, H * 0.026), 600);
    x.fillText("BY THE ACCESSIBLE PRICE ASSOCIATION", W / 2, H / 2 + H * 0.145);
    x.textAlign = "left";
  }
  if (t > 0.84) {
    x.fillStyle = `rgba(255,255,255,${clamp((t - 0.84) / 0.07)})`;
    x.fillRect(0, 0, W, H);
  }
}

export function drawTitleCard(x: Ctx, L: Layout, t: number, isEnd: boolean, rc: RenderContext) {
  const { W, H } = L;
  const { edit } = rc;
  x.fillStyle = "#040405";
  x.fillRect(0, 0, W, H);
  if (!isEnd && t < 0.92) {
    approvalBand(x, L, t);
    return;
  }
  const tt = isEnd ? t : t - 0.92;
  const name = BRAND.name.toUpperCase();
  // anamorphic streak + halo
  x.save();
  x.globalCompositeOperation = "lighter";
  const sk = smooth(0.1, 0.9, tt) * 0.5 + 0.12;
  const yb = H * 0.53;
  const g = x.createLinearGradient(0, 0, W, 0);
  g.addColorStop(0, "rgba(255,170,90,0)");
  g.addColorStop(0.5, `rgba(255,190,120,${sk * 0.55})`);
  g.addColorStop(1, "rgba(255,170,90,0)");
  x.fillStyle = g;
  x.fillRect(0, yb - H * 0.11 - 1, W, 2);
  glow(x, W / 2, yb - H * 0.1, W * 0.34, [255, 120, 50], 0.1 + 0.08 * smooth(0, 1, tt));
  x.restore();

  const size = fitSize(x, name, W * 0.82, H * 0.42);
  const tp = clamp((tt - 0.1) / 1.25);
  const sp = name.indexOf(" ");
  const ws = letterWidths(x, name, size);
  let wtot = 0;
  for (const w of ws) wtot += w;
  wtot += size * 0.016 * (ws.length - 1);
  const x0 = (W - wtot) / 2;
  const sweep = L.reduce ? 1 : smooth(1.6, 2.2, tt);
  const res = kineticText(x, name, x0, yb, size, tp, "default", BONE, tt, {
    hollow: sp > 0 ? { from: sp + 1, sweep } : null,
  });
  // hairline "timeline" rule
  const rp = easeIO(clamp((tt - 0.55) / 0.9));
  const ry = yb + H * 0.05;
  x.fillStyle = "rgba(236,230,216,.28)";
  x.fillRect(res.x0, ry, res.total * rp, 1);
  x.fillStyle = SIG;
  x.fillRect(res.x0 + res.total * rp - 2, ry - 5, 2, 11);
  // tagline + facts
  const tag = BRAND.tagline.toUpperCase();
  x.save();
  spacedLine(x, tag, W / 2, yb + H * 0.155, Math.max(11, H * 0.034), Math.max(3, H * 0.019), clamp((tt - 1.15) / 0.9), BONE);
  x.restore();
  const n = edit.count;
  const info = `${n} APPS  ·  ${edit.liveCount} LIVE  ·  ${n - edit.liveCount} IN PRODUCTION  ·  TRT ${tcStr(edit.totalSeconds)}`;
  x.save();
  spacedLine(x, info, W / 2, yb + H * 0.235, Math.max(9, H * 0.022), Math.max(1.5, H * 0.006), clamp((tt - 1.5) / 0.9), "rgba(236,230,216,.55)", true);
  x.restore();
  x.save();
  spacedLine(
    x,
    isEnd ? "END OF TRAILER" : `A TRAILER IN ${numberWord(n)} SCENES`,
    W / 2,
    yb - size * 0.92,
    Math.max(9, H * 0.022),
    Math.max(2, H * 0.009),
    clamp((tt - 0.5) / 0.8),
    SIG,
    true,
  );
  x.restore();
  if (!isEnd && !L.reduce) {
    lightLeak(x, W, H, smooth(0, 0.4, tt) * (1 - smooth(0.45, 1.25, tt)) * 0.95 + smooth(2.0, 2.58, tt), tt);
  }
}

const WORDS = ["ZERO", "ONE", "TWO", "THREE", "FOUR", "FIVE", "SIX", "SEVEN", "EIGHT", "NINE", "TEN", "ELEVEN", "TWELVE"];
const numberWord = (n: number) => WORDS[n] ?? String(n);
