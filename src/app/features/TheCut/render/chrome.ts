/** Scene chrome: kicker, kinetic app name, status line and the three chapter lower thirds. */
import { BONE, HALO, SIG, TAU, clamp, easeOut, p2, setDisplay, setLetterSpacing, setMono, smooth } from "./primitives";
import { fitSize, kineticText } from "./kinetic";
import type { Ctx, Layout, RenderContext } from "./types";

export function drawSceneChrome(x: Ctx, i: number, t: number, L: Layout, rc: RenderContext) {
  const { edit } = rc;
  const sc = edit.scenes[i];
  const p = sc.project;
  const a = 1 - L.fade;
  if (a < 0.01) return;
  const { W, H } = L;
  const paper = sc.direction.palette === "paper";
  const ink = paper ? "#14161b" : BONE;
  const mute = paper ? "rgba(20,22,27,.62)" : "rgba(236,230,216,.6)";
  const acc = paper ? "#2c313a" : sc.ui;
  const kx = W * 0.05;
  x.save();
  x.globalAlpha = a;
  x.textBaseline = "alphabetic";
  x.textAlign = "left";

  // kicker
  const ks = Math.max(10, H * 0.024);
  const kp = easeOut((t - 0.15) / 0.5);
  const ky = H * 0.655 - H * 0.31 * 0.72 - H * 0.05;
  if (kp > 0) {
    setMono(x, ks, 600);
    x.globalAlpha = a * kp;
    x.fillStyle = mute;
    const num = `SCENE ${p2(i + 1)} / ${p2(edit.count)}`;
    x.fillText(num, kx, ky);
    const nw = x.measureText(num).width;
    const rx = kx + nw + 12;
    const rw = kp * W * 0.05;
    x.fillStyle = acc;
    x.fillRect(rx, ky - ks * 0.36, rw, 1.5);
    x.fillText(`${sc.category.label.toUpperCase()}  —  ${sc.live ? "NOW SHOWING" : "IN PRODUCTION"}`, rx + rw + 12, ky);
  }

  // title
  x.globalAlpha = a;
  const name = p.name.toUpperCase();
  const size = fitSize(x, name, W * (L.phone ? 0.9 : 0.86), H * 0.31);
  const tp = clamp((t - 0.2) / 1.15);
  const baseY = H * 0.655;
  if (tp > 0) {
    if (tp > 0.55) {
      x.save();
      x.globalAlpha = a * 0.32 * smooth(0.55, 1, tp);
      x.lineWidth = 1;
      x.strokeStyle = acc;
      setDisplay(x, size);
      setLetterSpacing(x, size * 0.016);
      x.strokeText(name, kx + size * 0.05, baseY - size * 0.06);
      setLetterSpacing(x, 0);
      x.restore();
    }
    kineticText(x, name, kx, baseY, size, tp, sc.direction.titleStyle, ink, t, {
      acc,
      halo: paper ? "rgba(236,232,222,.85)" : HALO,
    });
  }

  // status
  const spr = easeOut((t - 1.0) / 0.5);
  const sy = H * 0.725;
  if (spr > 0) {
    x.globalAlpha = a * spr;
    const ss = Math.max(10, H * 0.026);
    if (sc.live) {
      x.fillStyle = SIG;
      x.beginPath();
      x.arc(kx + ss * 0.4, sy - ss * 0.3, ss * 0.32 + Math.sin(t * 6) * 0.6, 0, TAU);
      x.fill();
      setMono(x, ss, 700);
      x.fillStyle = ink;
      x.fillText("LIVE NOW", kx + ss * 1.2, sy);
      const lw = x.measureText("LIVE NOW  ").width;
      setMono(x, ss, 500);
      x.fillStyle = mute;
      x.fillText(String(p.url || "").replace(/^https?:\/\//, ""), kx + ss * 1.2 + lw + 6, sy);
    } else {
      const bw = W * (L.phone ? 0.3 : 0.2);
      const bh = Math.max(5, H * 0.013);
      const by = sy - bh - ss * 0.05;
      const grow = easeOut((t - 1.05) / 0.8);
      const pr = (sc.progress / 100) * grow;
      x.strokeStyle = mute;
      x.lineWidth = 1;
      x.strokeRect(kx + 0.5, by + 0.5, bw, bh);
      x.beginPath();
      x.strokeStyle = paper ? "rgba(20,22,27,.3)" : "rgba(236,230,216,.34)";
      for (let hx = kx + bw * pr; hx < kx + bw; hx += 5) {
        x.moveTo(hx, by + bh);
        x.lineTo(hx + bh, by);
      }
      x.stroke();
      x.fillStyle = acc;
      x.fillRect(kx, by, bw * pr, bh);
      setMono(x, ss, 700);
      x.fillStyle = ink;
      x.fillText(`RENDER ${Math.round(sc.progress * grow)}%`, kx + bw + 12, sy);
      const rw2 = x.measureText("RENDER 100%  ").width;
      setMono(x, ss, 500);
      x.fillStyle = mute;
      x.fillText("IN PRODUCTION", kx + bw + 12 + rw2, sy);
    }
  }

  // lower thirds = the three features, one chapter marker each
  const feats = p.features ?? [];
  const lh = Math.max(13, H * 0.056);
  for (let j = 0; j < feats.length && j < edit.chapterTimes.length; j++) {
    const lp = clamp((t - edit.chapterTimes[j]) / 0.45);
    if (lp <= 0) continue;
    const y = H * (0.835 + 0.054 * j);
    const e = easeOut(lp);
    x.save();
    x.beginPath();
    x.rect(kx - 6, y - lh, W * 0.58 * e, lh * 1.4);
    x.clip();
    x.globalAlpha = a;
    x.fillStyle = acc;
    x.fillRect(kx, y - lh * 0.78, 3, lh * 0.82);
    const fs = Math.max(12, H * 0.036);
    setDisplay(x, fs, 700);
    x.fillStyle = ink;
    const lab = feats[j].label.toUpperCase();
    x.fillText(lab, kx + 12, y);
    if (!L.phone) {
      const lw2 = x.measureText(lab).width;
      setMono(x, Math.max(9, H * 0.022), 500);
      x.fillStyle = mute;
      x.fillText(feats[j].description, kx + 12 + lw2 + 12, y - 1);
    }
    x.restore();
  }
  x.restore();
}
