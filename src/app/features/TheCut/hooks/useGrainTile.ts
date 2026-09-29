"use client";

import { useEffect, type RefObject } from "react";

/** Paints a random film-grain tile into the element's background after mount (client-only, so no hydration drift). */
export function useGrainTile(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    try {
      const g = document.createElement("canvas");
      g.width = g.height = 200;
      const gx = g.getContext("2d");
      if (!gx) return;
      const im = gx.createImageData(200, 200);
      const d = im.data;
      for (let i = 0; i < d.length; i += 4) {
        const v = Math.random() < 0.5 ? 0 : 255;
        d[i] = d[i + 1] = d[i + 2] = v;
        d[i + 3] = Math.random() * 110;
      }
      gx.putImageData(im, 0, 0);
      el.style.backgroundImage = `url(${g.toDataURL()})`;
    } catch {
      /* grain is decorative */
    }
    return () => {
      el.style.backgroundImage = "";
    };
  }, [ref]);
}
