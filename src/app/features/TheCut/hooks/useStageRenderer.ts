"use client";

import { useEffect, useRef, type RefObject } from "react";
import type { TrailerEdit } from "../lib/edit";
import { subscribeFontLoads } from "../lib/fontLoads";
import { viewLocation } from "../playback/reducer";
import type { PlaybackStore } from "../playback/store";
import { drawFrame } from "../render/compositor";
import { resetTypeMetrics } from "../render/kinetic";
import type { FrameDesc, StageEnv } from "../render/types";

interface StageRendererOptions {
  store: PlaybackStore;
  edit: TrailerEdit;
  /** The program monitor's canvas. */
  canvasRef: RefObject<HTMLCanvasElement | null>;
  /** The box the monitor is fitted into (2.39:1 on desktop, 16:9 on phones). */
  wrapRef: RefObject<HTMLElement | null>;
  /** Receives the fitted size as `--mw` / `--mh` (the reader and card actions scale from it). */
  rootRef: RefObject<HTMLElement | null>;
  phone: boolean;
  reduce: boolean;
}

/**
 * Canvas renderer for the program monitor. Sizes the canvas to its wrapper, then draws on every playback
 * tick that needs it (playing, held, transitions, or after any user action). Everything is torn down on unmount.
 */
export function useStageRenderer({ store, edit, canvasRef, wrapRef, rootRef, phone, reduce }: StageRendererOptions) {
  const phoneRef = useRef(phone);
  const reduceRef = useRef(reduce);
  const resizeRef = useRef<() => void>(() => {});

  useEffect(() => {
    phoneRef.current = phone;
    reduceRef.current = reduce;
    resizeRef.current();
  }, [phone, reduce]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    const root = rootRef.current;
    if (!canvas || !wrap || !root) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    const cA = document.createElement("canvas");
    const cB = document.createElement("canvas");
    const xA = cA.getContext("2d", { alpha: false });
    const xB = cB.getContext("2d", { alpha: false });
    if (!ctx || !xA || !xB) return;

    const env: StageEnv = { ctx, xA, xB, cA, cB, W: 1200, H: 502, dpr: 1 };
    const images = new Map<string, HTMLImageElement>();
    const rc = { edit, images };
    let dirty = true;
    let lastRev = -1;
    let failures = 0;
    let alive = true;

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      let w: number;
      let h: number;
      if (phoneRef.current) {
        w = Math.floor(r.width || window.innerWidth - 24);
        h = Math.round((w * 9) / 16);
      } else {
        h = Math.max(240, Math.floor(Math.min(r.height, r.width / 2.39)));
        w = Math.floor(h * 2.39);
        if (w > r.width) {
          w = Math.floor(r.width);
          h = Math.floor(w / 2.39);
        }
      }
      env.W = w;
      env.H = h;
      root.style.setProperty("--mw", `${w}px`);
      root.style.setProperty("--mh", `${h}px`);
      env.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      for (const c of [canvas, cA, cB]) {
        c.width = Math.round(w * env.dpr);
        c.height = Math.round(h * env.dpr);
      }
      for (const x of [ctx, xA, xB]) x.setTransform(env.dpr, 0, 0, env.dpr, 0, 0);
      dirty = true;
    };
    resizeRef.current = resize;
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    window.addEventListener("resize", resize);
    resize();

    // Real screenshots used as insets in the key art.
    const loaders = edit.scenes
      .map((s) => s.direction.screenshot?.src)
      .filter((src): src is string => !!src)
      .map((src) => {
        const im = new Image();
        im.onload = () => {
          if (!alive) return;
          images.set(src, im);
          dirty = true;
        };
        im.src = src;
        return im;
      });

    // Web fonts arriving change glyph metrics: drop the cache and redraw.
    const unsubscribeFonts = subscribeFontLoads(() => {
      resetTypeMetrics();
      dirty = true;
    });

    const draw = () => {
      const s = store.getState();
      const holdTarget = s.mode === "hold" ? 1 : 0;
      const changed = dirty || s.rev !== lastRev;
      const needs = reduceRef.current
        ? changed || !!s.jump
        : changed || s.mode !== "pause" || !!s.jump || s.holdAmt !== holdTarget;
      if (!needs) return;
      dirty = false;
      lastRev = s.rev;
      const loc = viewLocation(edit, s);
      const desc: FrameDesc = {
        a: { i: loc.i, t: loc.t },
        tr: s.jump ? { type: s.jump.type, p: s.jump.p, from: s.jump.from } : loc.tr,
        hold: s.holdAmt,
        reduce: reduceRef.current,
        phone: phoneRef.current,
      };
      try {
        drawFrame(env, desc, rc);
        if (!reduceRef.current) {
          // Gate weave: tiny, compositor-only.
          const now = performance.now();
          const wx = Math.sin(now * 0.0021) * 0.5 + Math.sin(now * 0.0053) * 0.35;
          const wy = Math.sin(now * 0.0033 + 1) * 0.4;
          canvas.style.transform = `translate3d(${wx.toFixed(2)}px,${wy.toFixed(2)}px,0) scale(1.006)`;
        } else canvas.style.transform = "";
      } catch (err) {
        if (failures++ < 2) console.warn("[TheCut] render", err);
      }
    };
    const unsubscribe = store.subscribe((_s, action) => {
      if (action.type === "tick") draw();
    });

    return () => {
      alive = false;
      unsubscribe();
      ro.disconnect();
      window.removeEventListener("resize", resize);
      unsubscribeFonts();
      loaders.forEach((im) => {
        im.onload = null;
      });
      resizeRef.current = () => {};
      // Release the offscreen buffers' backing stores.
      cA.width = cA.height = cB.width = cB.height = 0;
    };
  }, [store, edit, canvasRef, wrapRef, rootRef]);
}
