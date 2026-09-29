import type { TrailerEdit } from "../../lib/edit";
import { pad } from "../../lib/timecode";
import s from "./Timeline.module.css";

/** Seconds ruler with 5 s labels and bars over the main-title and end-card regions. */
export function Ruler({ edit }: { edit: TrailerEdit }) {
  const T = edit.totalSeconds;
  const secs = Math.floor(T);
  const ticks = Array.from({ length: secs + 1 }, (_, sec) => sec);
  const pct = (v: number) => `${((v / T) * 100).toFixed(3)}%`;
  return (
    <div className={s.ruler} data-part="ruler" aria-hidden="true">
      {ticks.map((sec) => (
        <i key={`t${sec}`} className={`${s.tk} ${sec % 5 === 0 ? s.major : ""}`} style={{ left: pct(sec) }} />
      ))}
      {ticks
        .filter((sec) => sec % 5 === 0)
        .map((sec) => (
          <span key={`l${sec}`} className={s.tlLabel} style={{ left: pct(sec) }}>
            {pad(Math.floor(sec / 60))}:{pad(sec % 60)}
          </span>
        ))}
      <i className={s.reg} title="Main title" style={{ left: 0, width: `${(edit.titleFrames / edit.totalFrames) * 100}%` }} />
      <i
        className={s.reg}
        title="End card"
        style={{ left: `${(edit.endStart / edit.totalFrames) * 100}%`, width: `${(edit.endFrames / edit.totalFrames) * 100}%` }}
      />
    </div>
  );
}
