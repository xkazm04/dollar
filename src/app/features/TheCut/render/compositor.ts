/** Frame entry point: renders the current segment (or both sides of a transition) and film post. */
import { sceneBackground } from "./background";
import { drawSceneChrome } from "./chrome";
import { MOTIFS } from "./motifs";
import { lerp } from "./primitives";
import { drawScreenshotInset } from "./screenshotInset";
import { drawTitleCard } from "./title";
import { compositeTransition } from "./transitions";
import type { Ctx, FrameDesc, Layout, RenderContext, StageEnv } from "./types";

export function computeLayout(W: number, H: number, hold: number, phone: boolean, reduce: boolean, dpr: number): Layout {
  const e = phone ? 0 : hold;
  const aw = lerp(0.62 * W, 0.4 * W, e);
  const ah = 0.82 * H;
  return {
    W,
    H,
    hold,
    fade: phone ? 0 : hold,
    phone,
    reduce,
    dpr,
    cx: lerp(0.65 * W, 0.215 * W, e),
    cy: lerp(0.44 * H, 0.5 * H, e),
    aw,
    ah,
    u: Math.min(aw, ah) * 0.5,
  };
}

function renderSegment(x: Ctx, i: number, t: number, L: Layout, rc: RenderContext) {
  x.setTransform(L.dpr, 0, 0, L.dpr, 0, 0);
  x.globalAlpha = 1;
  x.globalCompositeOperation = "source-over";
  x.shadowColor = "transparent";
  const N = rc.edit.count;
  if (i < 0) {
    drawTitleCard(x, L, L.reduce ? 3.45 : t, false, rc);
    return;
  }
  if (i >= N) {
    drawTitleCard(x, L, L.reduce ? 2.9 : 2.75 + Math.min(t, 6) * 0.05, true, rc);
    return;
  }
  const sc = rc.edit.scenes[i];
  const tt = L.reduce ? sc.settle : t;
  x.save();
  sceneBackground(x, L, sc);
  x.save();
  MOTIFS[sc.direction.motif](x, tt, L, sc, rc);
  x.restore();
  drawScreenshotInset(x, tt, L, sc, rc);
  x.restore();
  x.save();
  drawSceneChrome(x, i, tt, L, rc);
  x.restore();
}

/** Projector flicker and the odd scratch. */
function filmPost(x: Ctx, L: Layout) {
  if (L.reduce) return;
  x.setTransform(L.dpr, 0, 0, L.dpr, 0, 0);
  if (Math.random() < 0.05) {
    x.fillStyle = "rgba(255,255,255,.09)";
    x.fillRect(Math.random() * L.W, 0, 1, L.H);
  }
  const fl = (Math.random() - 0.5) * 0.04;
  x.fillStyle = fl > 0 ? `rgba(255,240,220,${fl})` : `rgba(0,0,0,${-fl})`;
  x.fillRect(0, 0, L.W, L.H);
}

export function drawFrame(E: StageEnv, d: FrameDesc, rc: RenderContext) {
  const L = computeLayout(E.W, E.H, d.hold, d.phone, d.reduce, E.dpr);
  if (!d.tr) renderSegment(E.ctx, d.a.i, d.a.t, L, rc);
  else {
    renderSegment(E.xB, d.a.i, d.a.t, L, rc);
    renderSegment(E.xA, d.tr.from.i, d.tr.from.t, L, rc);
    compositeTransition(E, d.tr, L);
  }
  filmPost(E.ctx, L);
}
