import { useEffect, useMemo, useRef, type RefObject } from "react";
import { createMotes, paintFx } from "../lib/beamPainter";
import type { ConeGeom, Pt } from "../lib/geometry";
import { clamp, ease } from "../lib/math";

export interface BeamFxParams {
  /** false on the compact layout, which has no projector light */
  enabled: boolean;
  reduced: boolean;
  beamCone: ConeGeom;
  spotCone: ConeGeom;
  /** "r,g,b" tint of the beam's colour cone */
  accent: string;
  ambient: Pt;
  projecting: boolean;
}

type Level = "beam" | "spot";

export interface BeamFx {
  /** eases a light level to `to` over `ms`, after `delay` */
  fade: (level: Level, to: number, ms: number, delay?: number) => void;
  /** a brief surge of the lamp (reel change) */
  kick: (amount: number) => void;
}

interface Fade {
  to: number;
  from: number;
  t0: number;
  ms: number;
  started: boolean;
}

const MOTES = 110;

/**
 * Owns the light canvas: an always-running rAF loop that eases the lamp levels and paints the
 * spotlight, beam and dust. Everything is torn down on unmount.
 */
export function useBeamFx(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  paramsRef: RefObject<BeamFxParams | null>,
  offsetRef: RefObject<Pt>,
): BeamFx {
  const levels = useRef({ beam: 0, spot: 0, kick: 0, mix: 0 });
  const fades = useRef(new Map<Level, Fade>());

  useEffect(() => {
    const canvas = canvasRef.current;
    const g = canvas?.getContext("2d");
    if (!canvas || !g) return;
    const motes = createMotes(MOTES);
    let dpr = 1;
    let W = 0;
    let H = 0;
    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    };
    size();
    window.addEventListener("resize", size);

    let raf = 0;
    let last = performance.now();
    let flicker = 1;
    let flickerAt = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      const p = paramsRef.current;
      const lv = levels.current;
      fades.current.forEach((f, key) => {
        if (now < f.t0) return;
        if (!f.started) {
          f.started = true;
          f.from = lv[key];
        }
        const t = f.ms <= 0 ? 1 : clamp((now - f.t0) / f.ms, 0, 1);
        lv[key] = f.from + (f.to - f.from) * ease.inOut(t);
        if (t >= 1) fades.current.delete(key);
      });
      lv.kick *= Math.exp(-dt * 3.2);
      lv.mix += ((p?.projecting ? 1 : 0) - lv.mix) * Math.min(1, dt * 3);
      if (!p?.enabled || W === 0) {
        g.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }
      if (now - flickerAt > 42) {
        flickerAt = now;
        flicker = p.reduced ? 1 : 0.93 + Math.random() * 0.07;
      }
      paintFx(
        g,
        dpr,
        {
          W,
          H,
          now,
          dt,
          beam: lv.beam,
          spot: lv.spot,
          kick: lv.kick,
          flicker,
          projectMix: lv.mix,
          beamCone: p.beamCone,
          spotCone: p.spotCone,
          offset: offsetRef.current,
          accent: p.accent,
          ambient: p.ambient,
          reduced: p.reduced,
        },
        motes,
      );
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
    };
  }, [canvasRef, paramsRef, offsetRef]);

  return useMemo<BeamFx>(
    () => ({
      fade: (level, to, ms, delay = 0) => {
        const reduced = paramsRef.current?.reduced ?? false;
        fades.current.set(level, { to, from: 0, t0: performance.now() + (reduced ? 0 : delay), ms: reduced ? 0 : ms, started: false });
      },
      kick: (amount) => {
        levels.current.kick = amount;
      },
    }),
    [paramsRef],
  );
}
