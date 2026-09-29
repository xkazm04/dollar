"use client";

import { useEffect, useRef } from "react";
import { TRANSITIONS, type TrailerEdit, type TransitionType } from "../../lib/edit";
import { stateLabel } from "../../playback/labels";
import type { PlaybackStore, PlaybackView } from "../../playback/store";
import shared from "../../shared.module.css";
import { Timecode } from "../Timecode";
import s from "./Viewer.module.css";

interface HudProps {
  edit: TrailerEdit;
  store: PlaybackStore;
  view: PlaybackView;
}

/** Monitor overlay: play state, what the art is (stylised vs real), timecode, and a flash naming each cut. */
export function Hud({ edit, store, view }: HudProps) {
  const i = view.sceneIdx;
  const scene = i >= 0 && i < edit.count ? edit.scenes[i] : null;
  const art = scene
    ? scene.direction.screenshot
      ? "Key art · inset is a real screenshot"
      : "Key art · stylised, screenshots pending"
    : "Title card";
  return (
    <>
      <div className={`${s.hud} ${s.hudTl}`}>
        <div className={s.hudState}>
          <i className={shared.dot} />
          <span>{stateLabel(view)}</span>
        </div>
        <div className={s.hudArt}>{art}</div>
      </div>
      <div className={`${s.hud} ${s.hudTr}`}>
        <Timecode store={store} edit={edit} />
      </div>
      <CutNote transition={view.transition} sceneIdx={i} />
    </>
  );
}

/** "◆ CUT: WHIP PAN" flashes for a moment whenever the trailer cuts with a transition. */
function CutNote({ transition, sceneIdx }: { transition: TransitionType | null; sceneIdx: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  useEffect(() => {
    const el = ref.current;
    if (!transition || !el) return;
    el.textContent = `◆ CUT: ${TRANSITIONS[transition].label.toUpperCase()}`;
    el.classList.add(s.on);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => el.classList.remove(s.on), 900);
  }, [transition, sceneIdx]);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return <div ref={ref} className={`${s.hud} ${s.hudNote}`} aria-hidden="true" />;
}
