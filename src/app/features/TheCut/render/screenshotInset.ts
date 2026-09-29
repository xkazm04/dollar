/** A real product capture pinned into the key art, honestly labelled. Fades out as the reader opens. */
import type { Scene } from "../lib/edit";
import { easeOut, setMono, smooth } from "./primitives";
import type { Ctx, Layout, RenderContext } from "./types";

export function drawScreenshotInset(x: Ctx, t: number, L: Layout, sc: Scene, rc: RenderContext) {
  const shot = sc.direction.screenshot;
  const img = shot ? rc.images.get(shot.src) : undefined;
  if (!img || t < 0.9) return;
  const a = (1 - L.hold) * smooth(0.9, 1.5, t);
  if (a <= 0.01) return;
  const w = Math.min(L.aw * 0.34, L.H * 0.62);
  const h = (w * img.height) / img.width;
  const e = easeOut((t - 0.9) / 0.9);
  const px = L.W * 0.8 - w / 2 + (1 - e) * 70;
  const py = L.H * 0.6 - h / 2 + (L.phone ? -L.H * 0.06 : 0);
  x.save();
  x.globalAlpha = a;
  x.translate(px + w / 2, py + h / 2);
  x.rotate(-0.021);
  x.fillStyle = "rgba(0,0,0,.5)";
  x.fillRect(-w / 2 + 6, -h / 2 + 10, w + 12, h + 12);
  x.fillStyle = "#efe9dc";
  x.fillRect(-w / 2 - 5, -h / 2 - 5, w + 10, h + 10);
  x.drawImage(img, -w / 2, -h / 2, w, h);
  const fs = Math.max(8, L.H * 0.02);
  setMono(x, fs, 700);
  const lb = "REAL SCREENSHOT";
  const lw = x.measureText(lb).width + 12;
  x.fillStyle = "#151540";
  x.fillRect(-w / 2 - 5, h / 2 + 5, lw, fs + 8);
  x.fillStyle = "#efe9dc";
  x.textBaseline = "middle";
  x.fillText(lb, -w / 2 + 1, h / 2 + 5 + (fs + 8) / 2 + 1);
  x.restore();
}
