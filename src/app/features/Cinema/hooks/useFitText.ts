import { useLayoutEffect, type RefObject } from "react";

/**
 * Sets an element's font size to `base`, shrinking it until the line fits `maxWidth`
 * (long app names on the marquee). Re-fits once web fonts have loaded.
 */
export function useFitText(ref: RefObject<HTMLElement | null>, text: string, base: number, maxWidth: number) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancelled = false;
    const fit = () => {
      if (cancelled) return;
      el.style.fontSize = `${base}px`;
      const w = el.scrollWidth;
      if (w > maxWidth) el.style.fontSize = `${Math.floor((base * maxWidth) / w)}px`;
    };
    fit();
    document.fonts?.ready.then(fit).catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [ref, text, base, maxWidth]);
}
