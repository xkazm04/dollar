import { useEffect, type RefObject } from "react";

/**
 * Film artefacts: a generated grain tile (set as `--grain` on the stage) and occasional vertical
 * scratches. Random by nature, so both are produced on the client after mount.
 */
export function useFilmArtefacts(
  stageRef: RefObject<HTMLElement | null>,
  scratchRef: RefObject<HTMLElement | null>,
  reduced: boolean,
) {
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    try {
      const c = document.createElement("canvas");
      c.width = c.height = 200;
      const g = c.getContext("2d");
      if (!g) return;
      const im = g.createImageData(200, 200);
      const d = im.data;
      for (let n = 0; n < d.length; n += 4) {
        const v = Math.random() < 0.5 ? 255 : 0;
        d[n] = d[n + 1] = d[n + 2] = v;
        d[n + 3] = Math.random() * 64;
      }
      g.putImageData(im, 0, 0);
      stage.style.setProperty("--grain", `url(${c.toDataURL("image/png")})`);
    } catch {
      // grain is decoration only
    }
  }, [stageRef]);

  useEffect(() => {
    const box = scratchRef.current;
    if (!box || reduced) return;
    const lines = Array.from(box.children) as HTMLElement[];
    const id = setInterval(() => {
      for (const line of lines) {
        const on = Math.random() < 0.16;
        line.style.opacity = on ? (0.35 + Math.random() * 0.6).toFixed(2) : "0";
        if (on) {
          line.style.left = `${(Math.random() * 100).toFixed(1)}%`;
          line.style.top = `${(Math.random() * 40).toFixed(0)}%`;
          line.style.bottom = `${(Math.random() * 40).toFixed(0)}%`;
        }
      }
    }, 140);
    return () => clearInterval(id);
  }, [scratchRef, reduced]);
}
