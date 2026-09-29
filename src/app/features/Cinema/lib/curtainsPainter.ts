// Oxblood velvet curtains with brass piping, tie-backs and a fringed valance, painted on Canvas 2D.
// `o` is how far the curtains are gathered: 0 = closed across the screen, 1 = tied back to the sides.
import { clamp, lerp } from "./math";

function panel(g: CanvasRenderingContext2D, H: number, x0: number, x1: number, o: number, mirror: boolean) {
  const a = Math.min(x0, x1);
  const b = Math.max(x0, x1);
  const w = b - a;
  if (w < 1) return;
  const folds = lerp(10.5, 4.6, o);
  const depth = lerp(0.5, 0.9, o);
  const step = 2;
  for (let px = a; px < b; px += step) {
    const u = mirror ? (b - px) / w : (px - a) / w;
    const ph = u * folds * 6.2832 + 0.45 * Math.sin(u * 5.1 + (mirror ? 1.7 : 0));
    const f = Math.pow(0.5 + 0.5 * Math.cos(ph), 1.35);
    let sh = 1 - depth + depth * f;
    sh *= 0.88 + 0.12 * Math.sin(u * 8.3 + 1.1);
    const spec = Math.pow(f, 7) * 0.5;
    const r = 24 + 128 * sh + 92 * spec;
    const gg = 4 + 20 * sh + 40 * spec;
    const bb = 8 + 26 * sh + 30 * spec;
    g.fillStyle = `rgb(${r | 0},${gg | 0},${bb | 0})`;
    g.fillRect(px, 0, step + 0.7, H);
  }
}

function valance(g: CanvasRenderingContext2D, W: number, H: number) {
  const vh = clamp(H * 0.072, 42, 78);
  const n = Math.max(5, Math.round(W / 190));
  const sw = W / n;
  const swags = () => {
    for (let i = n - 1; i >= 0; i--) g.quadraticCurveTo((i + 0.5) * sw, vh * 1.42, i * sw, vh * 0.72);
  };
  g.save();
  g.beginPath();
  g.moveTo(0, 0);
  g.lineTo(W, 0);
  g.lineTo(W, vh * 0.72);
  swags();
  g.closePath();
  const body = g.createLinearGradient(0, 0, 0, vh * 1.3);
  body.addColorStop(0, "#1a0407");
  body.addColorStop(0.55, "#6a0f16");
  body.addColorStop(1, "#3a080d");
  g.fillStyle = body;
  g.fill();
  g.clip();
  for (let i = 0; i < n; i++) {
    const sg = g.createLinearGradient(i * sw, 0, (i + 1) * sw, 0);
    sg.addColorStop(0, "rgba(0,0,0,.5)");
    sg.addColorStop(0.5, "rgba(255,90,70,.22)");
    sg.addColorStop(1, "rgba(0,0,0,.5)");
    g.fillStyle = sg;
    g.fillRect(i * sw, 0, sw, vh * 1.5);
  }
  g.restore();
  // brass edge and gold fringe
  g.lineWidth = 3;
  g.strokeStyle = "#d9ad52";
  g.beginPath();
  g.moveTo(W, vh * 0.72);
  swags();
  g.stroke();
  g.strokeStyle = "rgba(233,185,92,.85)";
  g.lineWidth = 1.2;
  for (let i = 0; i < n; i++) {
    for (let t = 0; t <= 1; t += 1 / 16) {
      const x = i * sw + t * sw;
      const y = (1 - t) * (1 - t) * vh * 0.72 + 2 * (1 - t) * t * vh * 1.42 + t * t * vh * 0.72;
      g.beginPath();
      g.moveTo(x, y + 1.5);
      g.lineTo(x, y + 8 + 3 * Math.sin(x * 0.9));
      g.stroke();
    }
  }
  const sd = g.createLinearGradient(0, vh * 0.7, 0, vh * 2.1);
  sd.addColorStop(0, "rgba(0,0,0,.55)");
  sd.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = sd;
  g.fillRect(0, vh * 0.8, W, vh * 1.4);
}

export function paintCurtains(g: CanvasRenderingContext2D, dpr: number, W: number, H: number, o: number, gathered: number) {
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, W, H);
  const half = W / 2 + 3;
  const ex = lerp(half, gathered + 4, o);
  panel(g, H, 0, ex, o, false);
  panel(g, H, W, W - ex, o, true);

  // top/bottom falloff and the warm glow of the leader projected on the closed velvet
  g.save();
  g.globalCompositeOperation = "source-atop";
  const v = g.createLinearGradient(0, 0, 0, H);
  v.addColorStop(0, "rgba(0,0,0,.78)");
  v.addColorStop(0.2, "rgba(0,0,0,.05)");
  v.addColorStop(0.72, "rgba(0,0,0,0)");
  v.addColorStop(1, "rgba(0,0,0,.6)");
  g.fillStyle = v;
  g.fillRect(0, 0, W, H);
  const lp = g.createRadialGradient(W / 2, H * 0.55, 0, W / 2, H * 0.55, W * 0.55);
  lp.addColorStop(0, `rgba(255,170,96,${(0.2 * (1 - o)).toFixed(3)})`);
  lp.addColorStop(1, "rgba(255,170,96,0)");
  g.fillStyle = lp;
  g.fillRect(0, 0, W, H);
  g.restore();

  // leading edges: brass piping and the shadow cast on the hall
  for (const [x, dir] of [
    [ex, -1],
    [W - ex, 1],
  ] as const) {
    const sh = g.createLinearGradient(x, 0, x + dir * 48, 0);
    sh.addColorStop(0, `rgba(0,0,0,${o > 0.02 ? 0.62 : 0.35})`);
    sh.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = sh;
    g.fillRect(dir > 0 ? x : x - 48, 0, 48, H);
    const gp = g.createLinearGradient(0, 0, 0, H);
    gp.addColorStop(0, "#5b3f0f");
    gp.addColorStop(0.2, "#e8bd62");
    gp.addColorStop(0.4, "#9c711d");
    gp.addColorStop(0.65, "#e8bd62");
    gp.addColorStop(1, "#6a4a12");
    g.fillStyle = gp;
    g.fillRect(dir > 0 ? x : x - 5, 0, 5, H);
  }

  // brass tie-backs once gathered
  if (o > 0.5) {
    const ty = H * 0.64;
    g.globalAlpha = clamp((o - 0.5) * 2, 0, 1);
    for (const [s0, s1] of [
      [0, ex],
      [W - ex, W],
    ] as const) {
      const gb = g.createLinearGradient(0, ty, 0, ty + 12);
      gb.addColorStop(0, "#f2cf7a");
      gb.addColorStop(0.5, "#b07f22");
      gb.addColorStop(1, "#5e410c");
      g.fillStyle = gb;
      g.fillRect(s0, ty, s1 - s0, 11);
      const tx = s0 === 0 ? ex - 12 : W - ex + 12;
      g.fillStyle = "#c99a3a";
      g.beginPath();
      g.arc(tx, ty + 34, 7, 0, 6.283);
      g.fill();
      g.fillRect(tx - 1.5, ty + 10, 3, 24);
      g.fillStyle = "rgba(255,230,160,.9)";
      g.fillRect(tx - 5, ty + 40, 10, 22);
      g.fillStyle = "rgba(0,0,0,.25)";
      g.fillRect(tx, ty + 40, 5, 22);
    }
    g.globalAlpha = 1;
  }
  valance(g, W, H);
}
