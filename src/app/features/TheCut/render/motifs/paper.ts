/** Paper Craft: sheets folding and being cut on a drafting table (the one light scene). */
import { TAU, clamp, easeIO } from "../primitives";
import type { Ctx, Motif } from "../types";

const INK = "rgba(46,50,58,";

function sheet(x: Ctx, t: number, sw: number, sh: number, px: number, py: number, ang: number, fold?: number, cut?: number) {
  x.save();
  x.translate(px, py);
  x.rotate(ang);
  x.fillStyle = "rgba(20,20,30,.07)";
  for (let k = 3; k > 0; k--) x.fillRect(-sw / 2 - k * 2, -sh / 2 + k * 2.5, sw + k * 4, sh + k * 3);
  x.fillStyle = "rgba(250,248,242,.9)";
  if (fold === undefined) {
    x.fillRect(-sw / 2, -sh / 2, sw, sh);
  } else {
    x.fillRect(-sw / 2, -sh / 2, sw / 2, sh);
    x.save();
    x.scale(Math.cos(fold), 1);
    const under = fold > 1.5708;
    x.fillStyle = under ? "rgba(226,222,212,.96)" : "rgba(250,248,242,.94)";
    x.fillRect(0, -sh / 2, sw / 2, sh);
    x.fillStyle = `rgba(30,34,44,${Math.sin(fold) * 0.22})`;
    x.fillRect(0, -sh / 2, sw / 2, sh);
    x.restore();
  }
  // text bars
  x.fillStyle = INK + ".22)";
  for (let k = 0; k < 9; k++) {
    const lw = sw * (0.7 - ((k * 37) % 5) * 0.07);
    x.fillRect(-sw / 2 + sw * 0.12, -sh / 2 + sh * 0.14 + k * sh * 0.062, lw, 3);
  }
  x.fillStyle = INK + ".5)";
  x.fillRect(-sw / 2 + sw * 0.12, -sh / 2 + sh * 0.07, sw * 0.3, 6);
  if (cut !== undefined) {
    const cy2 = sh * 0.06;
    const cxp = -sw / 2 + sw * cut;
    x.strokeStyle = INK + ".7)";
    x.lineWidth = 1.5;
    x.setLineDash([7, 6]);
    x.lineDashOffset = -t * 20;
    x.beginPath();
    x.moveTo(-sw / 2 - 12, cy2);
    x.lineTo(sw / 2 + 12, cy2);
    x.stroke();
    x.setLineDash([]);
    x.strokeStyle = INK + ".9)";
    x.lineWidth = 2.4;
    x.beginPath();
    x.moveTo(-sw / 2, cy2);
    x.lineTo(cxp, cy2);
    x.stroke();
    // scissors
    x.save();
    x.translate(cxp, cy2);
    x.strokeStyle = "rgba(20,22,28,.95)";
    x.lineWidth = 2;
    const op = 0.2 + 0.12 * Math.sin(t * 14);
    x.beginPath();
    x.moveTo(-14, -9 * op * 4);
    x.lineTo(8, 0);
    x.moveTo(-14, 9 * op * 4);
    x.lineTo(8, 0);
    x.stroke();
    x.beginPath();
    x.arc(-17, -9 * op * 4 - 2, 4, 0, TAU);
    x.arc(-17, 9 * op * 4 + 2, 4, 0, TAU);
    x.stroke();
    x.restore();
  }
  x.restore();
}

export const paper: Motif = (x, t, L) => {
  const { cx, cy } = L;
  const sh = L.ah * 0.8;
  const sw = sh * 0.72;
  x.save();
  const lp = t % 3.6;
  const fold =
    lp < 1.3 ? easeIO(lp / 1.3) * Math.PI : lp < 1.9 ? Math.PI : lp < 3.2 ? (1 - easeIO((lp - 1.9) / 1.3)) * Math.PI : 0;
  sheet(x, t, sw, sh, cx - sw * 0.78, cy + 6, -0.11, fold);
  sheet(x, t, sw, sh, cx + sw * 0.74, cy - 4, 0.09);
  sheet(x, t, sw, sh, cx, cy, -0.02 + Math.sin(t * 0.7) * 0.012, undefined, clamp(((t % 3.6) - 0.3) / 1.7));
  x.restore();
  // guide lines & registration marks in the grey accent
  x.save();
  x.strokeStyle = "rgba(107,114,128,.55)";
  x.lineWidth = 1;
  const mark = (px: number, py: number) => {
    x.beginPath();
    x.moveTo(px - 8, py);
    x.lineTo(px + 8, py);
    x.moveTo(px, py - 8);
    x.lineTo(px, py + 8);
    x.stroke();
    x.beginPath();
    x.arc(px, py, 4, 0, TAU);
    x.stroke();
  };
  mark(cx - L.aw * 0.46, cy - L.ah * 0.46);
  mark(cx + L.aw * 0.46, cy - L.ah * 0.46);
  mark(cx - L.aw * 0.46, cy + L.ah * 0.46);
  mark(cx + L.aw * 0.46, cy + L.ah * 0.46);
  x.restore();
};
