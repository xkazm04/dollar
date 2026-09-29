import type { ScrubHandlers } from "../../hooks/useScrub";
import { pad2 } from "../../lib/format";
import type { ClipSpan } from "../../lib/timelineMath";
import styles from "./Timeline.module.css";

interface RulerProps {
  sceneCount: number;
  sceneDuration: number;
  /** Measured clip spans; labels sit at each clip's start. Falls back to even spacing before measuring. */
  spans: ClipSpan[];
  scrub: ScrubHandlers;
}

/** TC lane: tick marks and scene start times. Drag it to scrub. */
export function Ruler({ sceneCount, sceneDuration, spans, scrub }: RulerProps) {
  return (
    <div className={styles.ruler} aria-hidden="true" {...scrub}>
      {Array.from({ length: sceneCount }, (_, k) => {
        const t = k * sceneDuration;
        const left = spans[k] ? `${spans[k][0]}px` : `${(k * 100) / sceneCount}%`;
        return (
          <span key={k} style={{ left }}>
            {pad2(Math.floor(t / 60))}:{pad2(t % 60)}
          </span>
        );
      })}
    </div>
  );
}
