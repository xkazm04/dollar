"use client";

import { useRef } from "react";
import type { TrailerEdit } from "../../lib/edit";
import { shownTime } from "../../playback/reducer";
import type { PlaybackStore } from "../../playback/store";
import { usePlaybackFrame } from "../../playback/usePlayback";
import s from "./Timeline.module.css";

/** The playhead, moved on the compositor every frame straight from the playback store. */
export function Playhead({ store, edit, width }: { store: PlaybackStore; edit: TrailerEdit; width: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const last = useRef(-1);
  usePlaybackFrame(store, (st) => {
    const x = (shownTime(edit, st) / edit.totalSeconds) * width;
    if (ref.current && Math.abs(x - last.current) > 0.05) {
      last.current = x;
      ref.current.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
    }
  });
  return (
    <div ref={ref} className={s.playhead} aria-hidden="true" data-part="playhead">
      <i />
    </div>
  );
}
