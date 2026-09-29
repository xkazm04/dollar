"use client";

import { useEffect, useState, type RefObject } from "react";

export interface TimelineMetrics {
  /** Timeline body width in px. */
  width: number;
  /** Arc row height (--ah) and lane height (--lh), which grow on large screens. */
  ah: number;
  lh: number;
}

const FALLBACK: TimelineMetrics = { width: 1000, ah: 32, lh: 22 };

/** Timeline geometry tracked with a ResizeObserver (a fixed fallback until mounted keeps SSR stable). */
export function useTimelineMetrics(ref: RefObject<HTMLElement | null>): TimelineMetrics {
  const [m, setM] = useState(FALLBACK);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const cs = getComputedStyle(el);
      const next = {
        width: el.clientWidth || FALLBACK.width,
        ah: parseFloat(cs.getPropertyValue("--ah")) || FALLBACK.ah,
        lh: parseFloat(cs.getPropertyValue("--lh")) || FALLBACK.lh,
      };
      setM((prev) => (prev.width === next.width && prev.ah === next.ah && prev.lh === next.lh ? prev : next));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return m;
}
