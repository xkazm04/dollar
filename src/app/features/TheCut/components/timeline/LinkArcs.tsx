import type { TrailerEdit } from "../../lib/edit";
import type { TimelineMetrics } from "../../hooks/useTimelineMetrics";
import s from "./Timeline.module.css";

interface LinkArcsProps {
  edit: TrailerEdit;
  metrics: TimelineMetrics;
  /** Scene whose links are lit, -1 for none. */
  focus: number;
}

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

/** Curves between related apps above the lanes, with a node and a dotted stem down to each clip. */
export function LinkArcs({ edit, metrics, focus }: LinkArcsProps) {
  const { width: W, ah: AH, lh: LH } = metrics;
  const BY = AH - 5;
  const cx = edit.scenes.map((sc) => ((sc.start + sc.dur / 2) / edit.totalFrames) * W);
  const laneTop = (k: number) => AH + edit.scenes[k].track * (LH + 2) + 1;
  const any = focus >= 0;

  return (
    <svg
      className={`${s.arcs} ${any ? s.hasOn : ""}`}
      viewBox={`0 0 ${W} ${AH}`}
      width={W}
      height={AH}
      aria-hidden="true"
      data-part="arcs"
    >
      {edit.scenes.map((sc, k) => (
        <line key={`s${sc.id}`} className={s.stem} x1={cx[k]} x2={cx[k]} y1={BY} y2={laneTop(k)} />
      ))}
      {edit.edges.map((e) => {
        const xa = cx[e.a];
        const xb = cx[e.b];
        const h = clamp(6 + Math.abs(xb - xa) * 0.05, 9, BY + 1);
        const on = any && (e.a === focus || e.b === focus);
        return (
          <path
            key={`a${e.a}-${e.b}`}
            className={`${s.arc} ${on ? s.on : ""}`}
            d={`M${xa} ${BY}C${xa} ${BY - h} ${xb} ${BY - h} ${xb} ${BY}`}
          />
        );
      })}
      {edit.scenes.map((sc, k) => (
        <circle
          key={`n${sc.id}`}
          className={`${s.nd} ${any && (k === focus || edit.linked[focus][k]) ? s.on : ""}`}
          cx={cx[k]}
          cy={BY}
          r={3.2}
        />
      ))}
    </svg>
  );
}
