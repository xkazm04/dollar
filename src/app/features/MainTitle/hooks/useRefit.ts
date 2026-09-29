"use client";

import { useEffect, useLayoutEffect, useRef } from "react";

/**
 * Run a measure-and-fit routine before paint, again on (debounced) resize, and whenever web fonts
 * finish loading (fitting against fallback metrics would leave titles the wrong size).
 */
export function useRefit(fit: () => void): void {
  const fitRef = useRef(fit);
  useEffect(() => {
    fitRef.current = fit;
  });

  useLayoutEffect(() => {
    let alive = true;
    let timer: number | undefined;
    const run = () => {
      if (alive) fitRef.current();
    };
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(run, 80);
    };

    run();
    window.addEventListener("resize", onResize);
    const fonts = typeof document !== "undefined" ? document.fonts : undefined;
    fonts?.ready.then(run).catch(() => undefined);
    fonts?.addEventListener("loadingdone", run);
    return () => {
      alive = false;
      window.clearTimeout(timer);
      window.removeEventListener("resize", onResize);
      fonts?.removeEventListener("loadingdone", run);
    };
  }, []);
}
