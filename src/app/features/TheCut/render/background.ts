import type { Scene } from "../lib/edit";
import { RG, lerp } from "./primitives";
import type { Ctx, Layout } from "./types";

/** Light drafting-paper ground (Paper Craft). It darkens as the reader opens so the reader stays legible. */
function paperGround(x: Ctx, L: Layout) {
  const { W, H } = L;
  const dk = L.hold;
  const m = (a: number, b: number) => Math.round(lerp(a, b, dk));
  x.fillStyle = `rgb(${m(229, 30)},${m(225, 31)},${m(214, 35)})`;
  x.fillRect(0, 0, W, H);
  const gs = H * 0.06;
  const ox = L.cx % gs;
  const oy = L.cy % gs;
  const gc = dk > 0.5 ? "236,230,216" : "58,63,71";
  x.lineWidth = 1;
  x.beginPath();
  x.strokeStyle = `rgba(${gc},${dk > 0.5 ? 0.05 : 0.08})`;
  for (let gx = ox; gx < W; gx += gs) {
    x.moveTo(gx, 0);
    x.lineTo(gx, H);
  }
  for (let gy = oy; gy < H; gy += gs) {
    x.moveTo(0, gy);
    x.lineTo(W, gy);
  }
  x.stroke();
  x.beginPath();
  x.strokeStyle = `rgba(${gc},${dk > 0.5 ? 0.1 : 0.16})`;
  for (let gx = ox; gx < W; gx += gs * 5) {
    x.moveTo(gx, 0);
    x.lineTo(gx, H);
  }
  for (let gy = oy; gy < H; gy += gs * 5) {
    x.moveTo(0, gy);
    x.lineTo(W, gy);
  }
  x.stroke();
  const pg = x.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, W * 0.62);
  pg.addColorStop(0, "rgba(120,110,90,0)");
  pg.addColorStop(1, `rgba(${m(120, 0)},${m(110, 0)},${m(90, 0)},${lerp(0.32, 0.5, dk)})`);
  x.fillStyle = pg;
  x.fillRect(0, 0, W, H);
}

/** Near-black ground with the scene's accent pooled behind the key art and a horizon line. */
function darkGround(x: Ctx, L: Layout, sc: Scene) {
  const { W, H } = L;
  const c = sc.rgb;
  x.fillStyle = "#060608";
  x.fillRect(0, 0, W, H);
  const g = x.createRadialGradient(L.cx, L.cy, 0, L.cx, L.cy, Math.max(W, H) * 0.6);
  g.addColorStop(0, RG(c, 0.28));
  g.addColorStop(0.45, RG(c, 0.08));
  g.addColorStop(1, RG(c, 0));
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);
  const g2 = x.createLinearGradient(0, L.cy, W, L.cy);
  g2.addColorStop(0, RG(c, 0));
  g2.addColorStop(0.5, RG(c, 0.14));
  g2.addColorStop(1, RG(c, 0));
  x.fillStyle = g2;
  x.fillRect(0, L.cy - 1, W, 2);
}

export function sceneBackground(x: Ctx, L: Layout, sc: Scene) {
  if (sc.direction.palette === "paper") paperGround(x, L);
  else darkGround(x, L, sc);
}
