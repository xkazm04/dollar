"use client";

import { BRAND } from "../../lib/brand";
import type { TrailerEdit } from "../../lib/edit";
import { pad, timecode } from "../../lib/timecode";
import { stateLabel } from "../../playback/labels";
import type { PlaybackAction } from "../../playback/reducer";
import type { PlaybackStore, PlaybackView } from "../../playback/store";
import shared from "../../shared.module.css";
import { Timecode } from "../Timecode";
import s from "./Transport.module.css";

interface TransportProps {
  edit: TrailerEdit;
  store: PlaybackStore;
  view: PlaybackView;
  dispatch: (a: PlaybackAction) => void;
}

const ICONS = {
  prev: "M3 3v10M13 3L6 8l7 5z",
  back: "M8 3L1.5 8 8 13zM14.5 3L8 8l6.5 5z",
  play: "M4 2.5l10 5.5-10 5.5z",
  pause: "M4 2.5h3v11H4zM9 2.5h3v11H9z",
  fwd: "M8 3l6.5 5L8 13zM1.5 3L8 8l-6.5 5z",
  next: "M13 3v10M3 3l7 5-7 5z",
} as const;

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d={d} />
  </svg>
);

/** Transport bar: prev / shuttle / play / shuttle / next, timecode, state chip, where we are, resume. */
export function Transport({ edit, store, view, dispatch }: TransportProps) {
  const playing = view.mode === "play";
  const i = view.sceneIdx;
  const sc = i >= 0 && i < edit.count ? edit.scenes[i] : null;
  return (
    <section className={s.transport} aria-label="Transport" data-part="transport">
      <div className={s.btns} role="group" aria-label="Transport controls">
        <button type="button" className={s.ib} title="Previous clip (Left)" aria-label="Previous clip" onClick={() => dispatch({ type: "stepClip", dir: -1 })}>
          <Icon d={ICONS.prev} />
        </button>
        <button type="button" className={s.ib} title="Shuttle back (J)" aria-label="Shuttle back" onClick={() => dispatch({ type: "shuttle", dir: -1 })}>
          <Icon d={ICONS.back} />
        </button>
        <button
          type="button"
          className={`${s.ib} ${s.play}`}
          title="Play / pause (Space)"
          aria-label={playing ? "Pause" : "Play trailer"}
          data-transport="play"
          onClick={() => dispatch({ type: "togglePlay" })}
        >
          <Icon d={playing ? ICONS.pause : ICONS.play} />
        </button>
        <button type="button" className={s.ib} title="Shuttle forward (L)" aria-label="Shuttle forward" onClick={() => dispatch({ type: "shuttle", dir: 1 })}>
          <Icon d={ICONS.fwd} />
        </button>
        <button type="button" className={s.ib} title="Next clip (Right)" aria-label="Next clip" onClick={() => dispatch({ type: "stepClip", dir: 1 })}>
          <Icon d={ICONS.next} />
        </button>
      </div>
      <div className={s.tc}>
        <b>
          <Timecode store={store} edit={edit} />
        </b>
        <span className={s.tot}>/ {timecode(edit.totalSeconds, edit.fps)}</span>
      </div>
      <div className={s.state}>
        <i className={`${shared.dot} ${s.stateDot}`} />
        <span>{stateLabel(view)}</span>
      </div>
      <div className={s.where}>
        {sc ? (
          <>
            Scene <b>{pad(i + 1)}</b> of {pad(edit.count)} <span className={s.whereCat}>· {sc.category.label}</span> ·{" "}
            <b>{sc.project.name}</b>
          </>
        ) : (
          <>
            <b>{i < 0 ? "Main title" : "End card"}</b> · {BRAND.name}
          </>
        )}
      </div>
      <div className={s.right}>
        <button type="button" className={`${shared.btn} ${shared.primary} ${s.resume}`} onClick={() => dispatch({ type: "play" })}>
          {view.mode !== "hold" && view.atEnd ? "Replay trailer" : "Play trailer"}
        </button>
      </div>
    </section>
  );
}
