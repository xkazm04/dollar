// Projector light on Canvas 2D: the house spotlight on the marquee, the flared beam from the lens
// to the screen, and dust motes that sparkle only where the light catches them.
import type { ConeGeom, Pt } from "./geometry";

export interface Mote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  s: number;
  ph: number;
  tw: number;
}

export function createMotes(count: number): Mote[] {
  return Array.from({ length: count }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 9,
    vy: (Math.random() - 0.35) * 8,
    s: 0.6 + Math.random() * 1.7,
    ph: Math.random() * 6.28,
    tw: 0.6 + Math.random() * 1.6,
  }));
}

function paintCone(g: CanvasRenderingContext2D, { L, T, B }: ConeGeom, k: number, rgb: string, t: number, reduced: boolean) {
  const M = { x: (T.x + B.x) / 2, y: (T.y + B.y) / 2 };
  const gr = g.createLinearGradient(L.x, L.y, M.x, M.y);
  gr.addColorStop(0, `rgba(${rgb},${(0.46 * k).toFixed(3)})`);
  gr.addColorStop(0.3, `rgba(${rgb},${(0.2 * k).toFixed(3)})`);
  gr.addColorStop(1, `rgba(${rgb},${(0.075 * k).toFixed(3)})`);
  g.fillStyle = gr;
  g.beginPath();
  g.moveTo(L.x, L.y);
  g.lineTo(T.x, T.y);
  g.lineTo(B.x, B.y);
  g.closePath();
  g.fill();
  // nine slow, wavering shafts inside the cone
  for (let s = 0; s < 9; s++) {
    const f = (s + 0.5) / 9;
    const wob = reduced ? 0.5 : Math.sin(t * 0.00042 * (1 + s * 0.19) + s * 2.1) * 0.5 + 0.5;
    const a = k * (0.03 + 0.1 * wob) * (s % 2 ? 1 : 0.8);
    const w = 0.05 + 0.03 * Math.sin(s * 1.7);
    const p1x = T.x + (B.x - T.x) * (f - w);
    const p1y = T.y + (B.y - T.y) * (f - w);
    const p2x = T.x + (B.x - T.x) * (f + w);
    const p2y = T.y + (B.y - T.y) * (f + w);
    const px = T.x + (B.x - T.x) * f;
    const py = T.y + (B.y - T.y) * f;
    const gs = g.createLinearGradient(L.x, L.y, px, py);
    gs.addColorStop(0, `rgba(${rgb},${(a * 1.7).toFixed(3)})`);
    gs.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = gs;
    g.beginPath();
    g.moveTo(L.x, L.y);
    g.lineTo(p1x, p1y);
    g.lineTo(p2x, p2y);
    g.closePath();
    g.fill();
  }
}

/** How strongly a point is lit by a cone (0..1), brightest on the axis and near the source. */
function coneStrength({ L, T, B }: ConeGeom, x: number, y: number) {
  const mx = (T.x + B.x) / 2 - L.x;
  const my = (T.y + B.y) / 2 - L.y;
  const len = Math.hypot(mx, my) || 1;
  const ux = mx / len;
  const uy = my / len;
  const half = Math.hypot(T.x - B.x, T.y - B.y) / 2;
  const dx = x - L.x;
  const dy = y - L.y;
  const u = dx * ux + dy * uy;
  if (u <= 0 || u > len * 1.05) return 0;
  const v = Math.abs(-dx * uy + dy * ux);
  const w = (u / len) * half;
  if (w < 1) return 0;
  const f = 1 - v / w;
  if (f <= 0) return 0;
  return Math.min(1, f * 3) * (1 - (u / len) * 0.55);
}

const shift = (p: Pt, dx: number, dy: number): Pt => ({ x: p.x + dx, y: p.y + dy });

export interface FxFrame {
  W: number;
  H: number;
  now: number;
  dt: number;
  /** eased light levels */
  beam: number;
  spot: number;
  kick: number;
  flicker: number;
  /** 0 in the lobby, 1 while projecting (fades the ambient dust around the marquee) */
  projectMix: number;
  beamCone: ConeGeom | null;
  spotCone: ConeGeom | null;
  /** parallax offset of the orbit, so the beam leaves the lens where the lens is drawn */
  offset: Pt;
  accent: string;
  ambient: Pt;
  reduced: boolean;
}

export function paintFx(g: CanvasRenderingContext2D, dpr: number, f: FxFrame, motes: Mote[]) {
  const { W, H } = f;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, W, H);
  g.globalCompositeOperation = "lighter";
  const beamK = f.beam * f.flicker * (1 + f.kick * 0.9);
  const spotK = f.spot * (1 - 0.04 * (1 - f.flicker) * 10);
  const beam = f.beamCone ? { ...f.beamCone, L: shift(f.beamCone.L, f.offset.x, f.offset.y) } : null;

  if (spotK > 0.01 && f.spotCone) paintCone(g, f.spotCone, spotK * 0.8, "255,224,170", f.now, f.reduced);
  if (beamK > 0.01 && beam) {
    const { L, T, B } = beam;
    paintCone(g, beam, beamK, "255,238,204", f.now, f.reduced);
    const spread = (B.y - T.y) * 0.04;
    paintCone(g, { L, T: { x: T.x, y: T.y - spread }, B: { x: B.x, y: B.y + spread } }, beamK * 0.22, f.accent, f.now * 1.3, f.reduced);
    // hot core at the lens
    const fl = g.createRadialGradient(L.x, L.y, 0, L.x, L.y, 120 + f.kick * 60);
    fl.addColorStop(0, `rgba(255,248,230,${Math.min(1, 0.95 * beamK)})`);
    fl.addColorStop(0.25, `rgba(255,220,150,${0.4 * beamK})`);
    fl.addColorStop(1, "rgba(255,190,100,0)");
    g.fillStyle = fl;
    g.fillRect(L.x - 180, L.y - 180, 360, 360);
    // horizontal lens streak
    const st = g.createLinearGradient(L.x - 230, 0, L.x + 230, 0);
    st.addColorStop(0, "rgba(255,230,180,0)");
    st.addColorStop(0.5, `rgba(255,244,220,${0.75 * beamK})`);
    st.addColorStop(1, "rgba(255,230,180,0)");
    g.fillStyle = st;
    g.fillRect(L.x - 230, L.y - 1.5, 460, 3);
  }

  if (!f.reduced) {
    const idleMix = 1 - f.projectMix;
    for (const d of motes) {
      d.ph += f.dt * d.tw;
      d.x += ((d.vx + Math.sin(d.ph * 0.7) * 6) * f.dt) / W;
      d.y += ((d.vy + Math.cos(d.ph * 0.5) * 5) * f.dt) / H;
      if (d.x < -0.02) d.x = 1.02;
      else if (d.x > 1.02) d.x = -0.02;
      if (d.y < -0.02) d.y = 1.02;
      else if (d.y > 1.02) d.y = -0.02;
      const px = d.x * W;
      const py = d.y * H;
      let k = 0;
      if (beamK > 0.01 && beam) k = Math.max(k, coneStrength(beam, px, py) * Math.min(1, beamK));
      if (spotK > 0.01 && f.spotCone) k = Math.max(k, coneStrength(f.spotCone, px, py) * Math.min(1, spotK * 1.4));
      const amb = Math.max(0, 1 - Math.hypot((px - f.ambient.x) / (W * 0.34), (py - f.ambient.y) / (H * 0.42))) * 0.22 * idleMix;
      k = Math.max(k, amb);
      if (k < 0.02) continue;
      const tw = 0.55 + 0.45 * Math.sin(d.ph * 2.3);
      g.globalAlpha = Math.min(1, k * (0.35 + 0.65 * tw));
      g.fillStyle = "rgb(255,238,206)";
      if (d.s < 1.3) g.fillRect(px, py, d.s + 0.4, d.s + 0.4);
      else {
        g.beginPath();
        g.arc(px, py, d.s * 0.6, 0, 6.283);
        g.fill();
      }
    }
    g.globalAlpha = 1;
  }
  g.globalCompositeOperation = "source-over";
}
