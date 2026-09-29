// Stage geometry, laid out from the viewport.
// Lobby: the reels sit on a fixed circle (joined by the film ring) around the marquee.
// Projecting: the intact circle slides left with the chosen reel on the lens at its centre,
// and the screen takes a fixed right half. All sizes scale by `k` above 1920x1080, so the
// composition keeps its proportions up to 2560x1440 instead of stretching.
import { REEL_COUNT, isVisible, type ReelMode } from "../data/programme";
import { clamp } from "./math";

export const TOP_BAR = 64;
export const BOT_BAR = 58;
/** Below this the orbit becomes a list and the screen a full-screen sheet (mirrors the CSS media query). */
export const isCompactViewport = (w: number, h: number) => w < 861 || h < 540;

export interface Pt {
  x: number;
  y: number;
}
export interface ConeGeom {
  L: Pt;
  T: Pt;
  B: Pt;
}
export interface ReelTarget {
  x: number;
  y: number;
  scale: number;
  opacity: number;
  /** vertical offset of the name tag below the reel centre */
  tagY: number;
  z: number;
}
export interface OrbitGeom {
  cx: number;
  cy: number;
  R: number;
}
export interface MarqueeGeom {
  cx: number;
  cy: number;
  w: number;
  cta: boolean;
}
export interface ProjectorGeom {
  cx: number;
  cy: number;
  /** diameter of the projected reel */
  rsP: number;
  ringR: number;
  lensX: number;
  lensR: number;
}
export interface ScreenGeom {
  x: number;
  y: number;
  w: number;
  h: number;
  strip: number;
}
export interface StageLayout {
  curtain: number;
  /** large-screen scale unit, 1 at or below 1920x1080 */
  k: number;
  /** DOM size of a reel disc; targets scale relative to it */
  rsBase: number;
  orbit: OrbitGeom;
  reels: ReelTarget[];
  ghost: { x: number; y: number; size: number } | null;
  marquee: MarqueeGeom;
  spot: ConeGeom;
  projector: ProjectorGeom;
  screen: ScreenGeom;
  beam: ConeGeom;
}

export interface LayoutInput {
  w: number;
  h: number;
  mode: ReelMode;
  sel: number;
  /** before the intro drops the reels they wait, folded, at the centre */
  holdAtCentre: boolean;
}

const slotAngle = (pos: number, n: number) => -Math.PI / 2 + (pos * 2 * Math.PI) / n;

function lobbyOrbit(w: number, h: number, curtain: number, k: number) {
  const top = TOP_BAR * k + 14;
  const bot = h - BOT_BAR * k - 4;
  const avail = bot - top;
  const R = Math.max(90, Math.min((avail / 2 - 44) / 1.18, (w - 2 * curtain) / 2 - 120, 430 * k));
  const rsAll = clamp(R * 0.33, 52, 112 * k);
  return { cx: w / 2, cy: (top + bot) / 2 + 2, R, rsAll, cta: avail >= 620 };
}

/** Largest marquee that clears every reel, its name tag, the ticker and the prompt below the sign. */
function fitMarquee(R: number, rs: number, n: number, cta: boolean, k: number) {
  const base = clamp(R * 1.55, 300, 700 * k);
  const clears = (s: number, signOnly: boolean) => {
    const A = (base * s) / 2;
    const B = (base * s * 0.43) / 2;
    for (let i = 0; i < n; i++) {
      const a = slotAngle(i, n);
      const x = Math.cos(a) * R;
      const y = Math.sin(a) * R;
      const hs = (rs * (1 + 0.1 * Math.sin(a))) / 2;
      const hw = Math.max(hs, 50);
      const x0 = x - hw;
      const x1 = x + hw;
      const y0 = y - hs;
      const y1 = y + hs + 34;
      if (x1 > -A - 8 && x0 < A + 8 && y1 > -B - 10 && y0 < B + 10) return false; // sign
      if (signOnly) continue;
      if (x1 > -180 && x0 < 180 && y1 > B + 20 && y0 < B + 50) return false; // ticker
      if (cta && x1 > -115 && x0 < 115 && y1 > B + 62 && y0 < B + 82) return false; // prompt
    }
    return true;
  };
  for (const signOnly of [false, true]) {
    for (let s = 1; s >= 0.4; s -= 0.04) if (clears(s, signOnly)) return base * s;
  }
  return base * 0.4;
}

function projectingGeom(w: number, h: number, curtain: number, k: number, n: number) {
  const side = curtain + 14;
  const top = TOP_BAR * k + 12;
  const bot = h - BOT_BAR * k - 2;
  const availH = bot - top;
  const R = clamp(Math.min(availH * 0.34, w * 0.128), 128, 262 * k);
  const rs = clamp(R * 0.36, 54, 86 * k) * (n <= 5 ? 1.12 : 1);
  const rsP = clamp(R * 0.62, 76, 150 * k);
  const orbitW = 2 * (R + rs / 2 + 36);
  const gap = 30 * k;
  const room = w - 2 * side - orbitW - gap;
  const sw = Math.min(1060 * k, room);
  const extra = Math.max(0, room - sw);
  const cx = side + orbitW / 2 + extra * 0.45;
  const cy = top + availH / 2;
  const sx = cx + orbitW / 2 + gap + extra * 0.25;
  const sh = Math.min(availH - 28, 940 * k);
  const sy = top + (availH - sh) / 2;
  const lensR = Math.max(18, rsP * 0.19);
  return {
    orbit: { cx, cy, R },
    rs,
    projector: { cx, cy, rsP, ringR: rsP * 0.86, lensX: cx + rsP / 2 + 20, lensR },
    screen: { x: sx, y: sy, w: sw, h: sh, strip: Math.round(clamp(sw * 0.048, 24, 36 * k)) },
  };
}

export function computeStageLayout({ w, h, mode, sel, holdAtCentre }: LayoutInput): StageLayout {
  const curtain = clamp(w * 0.045, 34, 88);
  const k = clamp(Math.min(w / 1920, h / 1080), 1, 1.6);
  const visible: number[] = [];
  for (let m = 0; m < REEL_COUNT; m++) if (isVisible(m, mode)) visible.push(m);
  const n = visible.length;

  const lobby = lobbyOrbit(w, h, curtain, k);
  const rsBase = lobby.rsAll;
  const rsLobby = n <= 5 ? rsBase * 1.16 : rsBase;
  const mqW = fitMarquee(lobby.R, rsLobby, n, lobby.cta, k);
  const proj = projectingGeom(w, h, curtain, k, n);
  const projecting = sel >= 0;
  const orbit: OrbitGeom = projecting ? proj.orbit : { cx: lobby.cx, cy: lobby.cy, R: lobby.R };

  let ghost: StageLayout["ghost"] = null;
  const reels: ReelTarget[] = [];
  for (let m = 0; m < REEL_COUNT; m++) {
    const pos = visible.indexOf(m);
    const folded = { x: orbit.cx, y: orbit.cy, scale: holdAtCentre ? 0.35 : 0.3, opacity: 0 };
    let t: Omit<ReelTarget, "tagY" | "z">;
    if (holdAtCentre || pos < 0) {
      t = folded;
    } else {
      const a = slotAngle(pos, n);
      const x = orbit.cx + Math.cos(a) * orbit.R;
      const y = orbit.cy + Math.sin(a) * orbit.R;
      if (projecting && m === sel) {
        ghost = { x, y, size: proj.rs * 0.9 };
        t = { x: proj.projector.cx, y: proj.projector.cy, scale: proj.projector.rsP / rsBase, opacity: 1 };
      } else if (projecting) {
        t = { x, y, scale: proj.rs / rsBase, opacity: 1 };
      } else {
        // a touch of depth: reels at the front of the circle read slightly larger
        t = { x, y, scale: (rsLobby / rsBase) * (1 + 0.1 * Math.sin(a)), opacity: 1 };
      }
    }
    const isSel = projecting && m === sel && !holdAtCentre;
    reels.push({
      ...t,
      tagY: (isSel ? proj.projector.ringR : (rsBase * t.scale) / 2) + 9,
      z: isSel ? 90 : 10 + Math.round(t.y),
    });
  }

  const { projector, screen } = proj;
  return {
    curtain,
    k,
    rsBase,
    orbit,
    reels,
    ghost,
    marquee: { cx: lobby.cx, cy: lobby.cy, w: mqW, cta: lobby.cta },
    spot: {
      L: { x: lobby.cx, y: -50 },
      T: { x: lobby.cx - mqW * 0.78, y: lobby.cy + mqW * 0.3 },
      B: { x: lobby.cx + mqW * 0.78, y: lobby.cy + mqW * 0.3 },
    },
    projector,
    screen,
    beam: {
      L: { x: projector.lensX + 6, y: projector.cy },
      T: { x: screen.x + 10, y: screen.y + 6 },
      B: { x: screen.x + 10, y: screen.y + screen.h - 6 },
    },
  };
}
