// Procedural film grain and paper stock, drawn once per session on canvas and reused as
// background images. Browser-only: call from effects.

import { rng } from "./random";

let grainUrl: string | null = null;
let paperUrl: string | null = null;

/** 192px tile of grey noise, blended as overlay and jittered by CSS to read as moving grain. */
export function grainTexture(): string {
  if (grainUrl) return grainUrl;
  const size = 192;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d");
  if (!ctx) return "";
  const img = ctx.createImageData(size, size);
  const d = img.data;
  const R = rng(1337);
  for (let i = 0; i < d.length; i += 4) {
    const v = (R() * 255) | 0;
    d[i] = d[i + 1] = d[i + 2] = v;
    d[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  grainUrl = c.toDataURL();
  return grainUrl;
}

/** 256px seamless tile of paper: soft stains, fibres and specks, blended as multiply. */
export function paperTexture(): string {
  if (paperUrl) return paperUrl;
  const size = 256;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const y = c.getContext("2d");
  if (!y) return "";
  y.fillStyle = "#fff";
  y.fillRect(0, 0, size, size);
  const R = rng(77);

  for (let b = 0; b < 90; b++) {
    const gx = R() * size;
    const gy = R() * size;
    const gr = 10 + R() * 46;
    const grd = y.createRadialGradient(gx, gy, 0, gx, gy, gr);
    const a = 0.035 + R() * 0.05;
    grd.addColorStop(0, `rgba(120,100,70,${a})`);
    grd.addColorStop(1, "rgba(120,100,70,0)");
    y.fillStyle = grd;
    // Draw each stain in all 9 wrap positions so the tile repeats seamlessly.
    for (let ox = -size; ox <= size; ox += size) {
      for (let oy = -size; oy <= size; oy += size) {
        y.save();
        y.translate(ox, oy);
        y.beginPath();
        y.arc(gx, gy, gr, 0, 7);
        y.fill();
        y.restore();
      }
    }
  }

  y.lineCap = "round";
  for (let f = 0; f < 420; f++) {
    const fx = R() * size;
    const fy = R() * size;
    const fl = 3 + R() * 14;
    const fa = R() * Math.PI;
    y.strokeStyle = `rgba(90,70,40,${0.05 + R() * 0.12})`;
    y.lineWidth = 0.5 + R() * 0.7;
    y.beginPath();
    y.moveTo(fx, fy);
    y.quadraticCurveTo(fx + Math.cos(fa) * fl * 0.5 + R() * 3, fy + Math.sin(fa) * fl * 0.5 + R() * 3, fx + Math.cos(fa) * fl, fy + Math.sin(fa) * fl);
    y.stroke();
  }

  for (let s = 0; s < 1400; s++) {
    y.fillStyle = `rgba(60,45,25,${R() * 0.16})`;
    y.fillRect(R() * size, R() * size, 1, 1);
  }
  paperUrl = c.toDataURL();
  return paperUrl;
}
