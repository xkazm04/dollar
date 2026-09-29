import type { CSSProperties } from "react";
import type { Pt } from "../lib/geometry";
import styles from "./Orbit.module.css";

interface SpliceLinksProps {
  from: Pt | null;
  to: readonly Pt[];
  /** curves bow towards this point (the orbit centre) */
  centre: Pt;
  color: string;
}

/** Spliced film lines from a reel to its related reels, with a light pulse running along them. */
export function SpliceLinks({ from, to, centre, color }: SpliceLinksProps) {
  return (
    <svg className={styles.links} style={{ "--lc": color } as CSSProperties} aria-hidden="true">
      {from &&
        to.map((b) => {
          const mx = (from.x + b.x) / 2;
          const my = (from.y + b.y) / 2;
          const qx = mx + (centre.x - mx) * 0.3 - (b.y - from.y) * 0.14;
          const qy = my + (centre.y - my) * 0.3 + (b.x - from.x) * 0.14;
          const d = `M${from.x.toFixed(1)} ${from.y.toFixed(1)}Q${qx.toFixed(1)} ${qy.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
          return (
            <g key={`${b.x.toFixed(0)}-${b.y.toFixed(0)}`}>
              <path className={styles.lkGlow} d={d} />
              <path className={styles.lkBase} d={d} />
              <path className={styles.lkRun} d={d} pathLength={1} />
              <circle className={styles.lkDot} cx={b.x.toFixed(1)} cy={b.y.toFixed(1)} r="3.6" />
            </g>
          );
        })}
    </svg>
  );
}
