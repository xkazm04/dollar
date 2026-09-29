"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { TRANSITIONS, type TrailerEdit } from "../../lib/edit";
import { pad } from "../../lib/timecode";
import s from "./HoverCard.module.css";

export interface HoverTarget {
  index: number;
  anchor: HTMLElement;
}

const WIDTH = 250;

/** Hover card for a clip or cut-list cell: track, status, transition in, chapters, how to hold it. */
export function HoverCard({ edit, target }: { edit: TrailerEdit; target: HoverTarget | null }) {
  const ref = useRef<HTMLDivElement>(null);
  // Keep the last card's content while it fades out.
  const [shown, setShown] = useState(target);
  if (target && target !== shown) setShown(target);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !target) return;
    const r = target.anchor.getBoundingClientRect();
    const th = el.offsetHeight || 130;
    const x = Math.min(Math.max(r.left + r.width / 2 - WIDTH / 2, 8), window.innerWidth - WIDTH - 8);
    let y = r.top - th - 10;
    if (y < 8) y = r.bottom + 10;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
  }, [target]);

  const sc = shown ? edit.scenes[shown.index] : null;
  return (
    <div
      ref={ref}
      className={`${s.tip} ${target ? s.on : ""}`}
      role="presentation"
      style={sc ? ({ "--c": sc.ui } as CSSProperties) : undefined}
    >
      {sc && (
        <>
          <div className={s.t1}>
            {pad(sc.index + 1)} · {sc.project.name}
          </div>
          <div className={s.t2}>
            {edit.tracks[sc.track].vLabel} {sc.category.label} · {sc.live ? "LIVE" : `In production ${sc.progress}%`} ·{" "}
            {TRANSITIONS[sc.transition].label} in
          </div>
          <ul>
            {sc.project.features.map((f) => (
              <li key={f.label}>{f.label}</li>
            ))}
          </ul>
          <div className={s.t3}>Click or press {(sc.index + 1) % 10} to hold this scene</div>
        </>
      )}
    </div>
  );
}
