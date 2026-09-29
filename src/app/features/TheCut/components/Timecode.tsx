"use client";

import { useRef } from "react";
import type { TrailerEdit } from "../lib/edit";
import { timecode } from "../lib/timecode";
import { shownTime } from "../playback/reducer";
import type { PlaybackStore } from "../playback/store";
import { usePlaybackFrame } from "../playback/usePlayback";

/** Live timecode; written straight to the DOM each frame (no React render per frame). */
export function Timecode({ store, edit }: { store: PlaybackStore; edit: TrailerEdit }) {
  const ref = useRef<HTMLSpanElement>(null);
  const last = useRef("");
  usePlaybackFrame(store, (s) => {
    const txt = timecode(shownTime(edit, s), edit.fps);
    if (txt !== last.current && ref.current) {
      last.current = txt;
      ref.current.textContent = txt;
    }
  });
  return <span ref={ref}>{timecode(0, edit.fps)}</span>;
}
