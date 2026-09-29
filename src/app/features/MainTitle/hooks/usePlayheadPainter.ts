"use client";

import { useLayoutEffect, type RefObject } from "react";
import { timecode } from "../lib/format";
import { timeToX, type ClipSpan } from "../lib/timelineMath";

interface PlayheadPainterOptions {
  timeRef: RefObject<number>;
  spansRef: RefObject<ClipSpan[]>;
  sceneDuration: number;
  playheadRef: RefObject<HTMLElement | null>;
  grabRef: RefObject<HTMLElement | null>;
  timecodeRef: RefObject<HTMLElement | null>;
}

/**
 * Paints the playhead and timecode straight to the DOM once per frame, and only when reel time
 * or clip geometry changed, so 60 fps playback never re-renders React.
 */
export function usePlayheadPainter({ timeRef, spansRef, sceneDuration, playheadRef, grabRef, timecodeRef }: PlayheadPainterOptions): void {
  useLayoutEffect(() => {
    let raf = 0;
    let lastT = Number.NaN;
    let lastSpans: ClipSpan[] | null = null;
    const paint = () => {
      const t = timeRef.current;
      const spans = spansRef.current;
      if (t !== lastT || spans !== lastSpans) {
        const x = `translateX(${timeToX(t, spans, sceneDuration).toFixed(1)}px)`;
        if (playheadRef.current) playheadRef.current.style.transform = x;
        if (grabRef.current) grabRef.current.style.transform = x;
        if (timecodeRef.current) timecodeRef.current.textContent = timecode(t);
        lastT = t;
        lastSpans = spans;
      }
      raf = requestAnimationFrame(paint);
    };
    paint();
    return () => cancelAnimationFrame(raf);
  }, [timeRef, spansRef, sceneDuration, playheadRef, grabRef, timecodeRef]);
}
