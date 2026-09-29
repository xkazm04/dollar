"use client";

import { useEffect, useMemo, useRef, type PointerEvent as ReactPointerEvent, type RefObject } from "react";
import { xToTime, type ClipSpan } from "../lib/timelineMath";

interface ScrubOptions {
  lanesRef: RefObject<HTMLElement | null>;
  spansRef: RefObject<ClipSpan[]>;
  sceneDuration: number;
  onStart: () => void;
  onScrub: (time: number) => void;
  onEnd: () => void;
}

export interface ScrubHandlers {
  onPointerDown: (e: ReactPointerEvent<HTMLElement>) => void;
  onPointerMove: (e: ReactPointerEvent<HTMLElement>) => void;
  onPointerUp: () => void;
  onPointerCancel: () => void;
  onLostPointerCapture: () => void;
}

/**
 * Drag-to-scrub. Spread the returned handlers on every scrub surface (ruler, audio lane,
 * playhead grip); the pointer is captured on press so the drag can leave the surface.
 */
export function useScrub({ lanesRef, spansRef, sceneDuration, onStart, onScrub, onEnd }: ScrubOptions): ScrubHandlers {
  const dragging = useRef(false);
  const callbacks = useRef({ onStart, onScrub, onEnd });
  useEffect(() => {
    callbacks.current = { onStart, onScrub, onEnd };
  });

  // End a drag interrupted by unmount so the trailer clock is not left paused.
  useEffect(
    () => () => {
      if (dragging.current) callbacks.current.onEnd();
    },
    [],
  );

  return useMemo<ScrubHandlers>(() => {
    const scrubAt = (clientX: number) => {
      const lanes = lanesRef.current;
      if (!lanes) return;
      const x = clientX - lanes.getBoundingClientRect().left;
      callbacks.current.onScrub(xToTime(x, spansRef.current, sceneDuration));
    };
    const end = () => {
      if (!dragging.current) return;
      dragging.current = false;
      callbacks.current.onEnd();
    };
    return {
      onPointerDown: (e) => {
        if (e.button > 0) return;
        dragging.current = true;
        callbacks.current.onStart();
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          /* capture is a nicety */
        }
        scrubAt(e.clientX);
        e.preventDefault();
      },
      onPointerMove: (e) => {
        if (dragging.current) scrubAt(e.clientX);
      },
      onPointerUp: end,
      onPointerCancel: end,
      onLostPointerCapture: end,
    };
  }, [lanesRef, spansRef, sceneDuration]);
}
