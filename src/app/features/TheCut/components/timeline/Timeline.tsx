"use client";

import { useRef, type CSSProperties } from "react";
import { liftTo } from "../../lib/color";
import type { TrailerEdit } from "../../lib/edit";
import { emphasisOf, type FocusState } from "../../lib/focus";
import type { HoverHandlers } from "../../lib/hover";
import { useScrub } from "../../hooks/useScrub";
import { useTimelineMetrics } from "../../hooks/useTimelineMetrics";
import type { PlaybackStore } from "../../playback/store";
import { Clip } from "./Clip";
import { LinkArcs } from "./LinkArcs";
import { Playhead } from "./Playhead";
import { Ruler } from "./Ruler";
import s from "./Timeline.module.css";

interface TimelineProps {
  edit: TrailerEdit;
  store: PlaybackStore;
  focus: FocusState;
  /** Scene under the playhead and how many of its chapter keyframes are lit. */
  sceneIdx: number;
  litChapters: number;
  hover: HoverHandlers;
  onHold: (index: number) => void;
  onScrubStart: () => void;
}

/** The NLE timeline: one track per category (V4..V1), clips per app, link arcs, ruler and playhead. */
export function Timeline({ edit, store, focus, sceneIdx, litChapters, hover, onHold, onScrubStart }: TimelineProps) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const metrics = useTimelineMetrics(bodyRef);
  const scrub = useScrub({
    bodyRef,
    store,
    totalSeconds: edit.totalSeconds,
    onClipTap: onHold,
    onScrubStart,
    draggingClass: s.dragging,
  });

  return (
    <section
      className={`${s.tl} ${focus.dim ? s.hasDim : ""}`}
      aria-label={`Timeline: ${edit.count} clips on ${edit.tracks.length} tracks`}
    >
      <div className={s.heads} data-part="heads">
        <div className={`${s.hd} ${s.hdRuler}`}>TC · {edit.fps} fps</div>
        <div className={`${s.hd} ${s.hdArcs}`}>Linked</div>
        {edit.tracks.map((t) => (
          <div key={t.key} className={`${s.hd} ${s.hdLane}`} title={`${t.label} track`}>
            <i className={s.sw} style={{ background: liftTo(t.color, 0.18) }} />
            <em>{t.vLabel}</em>
            {t.label}
          </div>
        ))}
      </div>
      <div ref={bodyRef} className={s.body} style={{ "--sec": `${100 / edit.totalSeconds}%` } as CSSProperties} {...scrub}>
        <Ruler edit={edit} />
        <LinkArcs edit={edit} metrics={metrics} focus={focus.focus} />
        <div className={s.lanes}>
          {edit.tracks.map((t) => (
            <div key={t.key} className={s.lane} data-part="lane">
              {edit.scenes
                .filter((sc) => sc.track === t.index)
                .map((sc) => (
                  <Clip
                    key={sc.id}
                    edit={edit}
                    scene={sc}
                    emphasis={emphasisOf(sc.index, focus, edit.linked)}
                    litChapters={sc.index === sceneIdx ? litChapters : 0}
                    hover={hover}
                    onActivate={onHold}
                  />
                ))}
            </div>
          ))}
        </div>
        <Playhead store={store} edit={edit} width={metrics.width} />
      </div>
    </section>
  );
}
