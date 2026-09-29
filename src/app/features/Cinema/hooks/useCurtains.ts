import { useCallback, useEffect, useRef, type RefObject } from "react";
import { paintCurtains } from "../lib/curtainsPainter";
import { clamp, ease } from "../lib/math";

interface CurtainOptions {
  open: boolean;
  /** gather over 1.35 s; false snaps them open (skip, return visit, reduced motion) */
  animate: boolean;
  w: number;
  h: number;
  /** width of each gathered curtain at the sides */
  gathered: number;
}

const OPEN_MS = 1350;

/** Paints the velvet curtains and gathers them when the intro opens the house. */
export function useCurtains(canvasRef: RefObject<HTMLCanvasElement | null>, { open, animate, w, h, gathered }: CurtainOptions) {
  const openness = useRef(open && !animate ? 1 : 0);
  const dims = useRef({ w, h, gathered, dpr: 1 });

  const paint = useCallback(() => {
    const g = canvasRef.current?.getContext("2d");
    const d = dims.current;
    if (g && d.w > 0) paintCurtains(g, d.dpr, d.w, d.h, openness.current, d.gathered);
  }, [canvasRef]);

  // size the backing store to the viewport and repaint
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || w <= 0) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    dims.current = { w, h, gathered, dpr };
    paint();
  }, [canvasRef, paint, w, h, gathered]);

  // gather the curtains
  useEffect(() => {
    if (!open || openness.current >= 1) return;
    if (!animate) {
      openness.current = 1;
      paint();
      return;
    }
    const from = openness.current;
    const t0 = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const p = clamp((now - t0) / OPEN_MS, 0, 1);
      openness.current = from + (1 - from) * ease.inOut(p);
      paint();
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [open, animate, paint]);
}
