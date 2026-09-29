"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import type { ClipSpan } from "../lib/timelineMath";

/**
 * Measures each clip's [left, right] within the lanes (layout box, ignoring hover transforms),
 * re-measured by a ResizeObserver. `spansRef` serves per-frame readers (playhead, scrub);
 * `spans` re-renders the ruler labels when the layout changes.
 */
export function useClipGeometry(lanesRef: RefObject<HTMLElement | null>, trackRef: RefObject<HTMLElement | null>) {
  const spansRef = useRef<ClipSpan[]>([]);
  const [spans, setSpans] = useState<ClipSpan[]>([]);

  useEffect(() => {
    const lanes = lanesRef.current;
    const track = trackRef.current;
    if (!lanes || !track) return;
    const measure = () => {
      const lanesLeft = lanes.getBoundingClientRect().left;
      const next = Array.from(track.children, (el): ClipSpan => {
        const r = (el as HTMLElement).getBoundingClientRect();
        return [r.left - lanesLeft, r.right - lanesLeft];
      });
      spansRef.current = next;
      setSpans(next);
    };
    // Observing fires once straight away, which provides the first measurement.
    const ro = new ResizeObserver(measure);
    ro.observe(lanes);
    return () => ro.disconnect();
  }, [lanesRef, trackRef]);

  return { spans, spansRef };
}
