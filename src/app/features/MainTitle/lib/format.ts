import type { Project } from "@/data/projects";
import { STAGE_COPY } from "../data/copy";
import type { ProductionStage } from "../types";

export function pad2(n: number): string {
  return (n < 10 ? "0" : "") + n;
}

/** SMPTE-style timecode at 24 fps: HH:MM:SS:FF. */
export function timecode(t: number): string {
  const f = Math.floor((t % 1) * 24);
  const s = Math.floor(t) % 60;
  const m = Math.floor(t / 60) % 60;
  const h = Math.floor(t / 3600);
  return `${pad2(h)}:${pad2(m)}:${pad2(s)}:${pad2(f)}`;
}

/** Progress mapped onto film production stages. */
export function productionStage(p: Project): ProductionStage {
  if (p.status === "live") return { ...STAGE_COPY.live, pct: 100 };
  const v = Math.max(0, Math.min(100, Number(p.progress) || 0));
  if (v < 35) return { ...STAGE_COPY.pre, pct: v };
  if (v < 60) return { ...STAGE_COPY.shooting, pct: v };
  return { ...STAGE_COPY.post, pct: v };
}

/** Break a long multi-word title into two balanced lines; short names stay on one. */
export function splitTitleLines(name: string): string[] {
  const w = name.split(" ");
  if (name.length > 11 && w.length >= 3) {
    let best = 1;
    let bestDiff = Infinity;
    for (let k = 1; k < w.length; k++) {
      const a = w.slice(0, k).join(" ").length;
      const b = w.slice(k).join(" ").length;
      const d = Math.abs(a - b);
      if (d < bestDiff) {
        bestDiff = d;
        best = k;
      }
    }
    return [w.slice(0, best).join(" "), w.slice(best).join(" ")];
  }
  return [name];
}

export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
