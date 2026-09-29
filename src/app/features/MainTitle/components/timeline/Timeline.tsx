"use client";

import { useEffect, useRef, type RefObject } from "react";
import { TIMELINE_COPY } from "../../data/copy";
import { useClipGeometry } from "../../hooks/useClipGeometry";
import { usePlayheadPainter } from "../../hooks/usePlayheadPainter";
import { useScrub } from "../../hooks/useScrub";
import { pad2 } from "../../lib/format";
import type { CSSVars, SceneModel } from "../../types";
import { ClipTrack } from "./ClipTrack";
import { KeyHints } from "./KeyHints";
import { Ruler } from "./Ruler";
import { Transport } from "./Transport";
import { Waveform } from "./Waveform";
import styles from "./Timeline.module.css";

interface TimelineProps {
  scenes: readonly SceneModel[];
  cur: number;
  playing: boolean;
  /** Slid down out of frame while the intro plays. */
  visible: boolean;
  reduced: boolean;
  timeRef: RefObject<number>;
  sceneDuration: number;
  onGo: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onTogglePlay: () => void;
  onScrubStart: () => void;
  onScrub: (time: number) => void;
  onScrubEnd: () => void;
}

function nowLine(scenes: readonly SceneModel[], i: number): string {
  const here = i === 0 ? scenes[0].name : `Scene ${pad2(i)} · ${scenes[i].name}`;
  return i < scenes.length - 1 ? `${here}  → next: ${scenes[i + 1].name}` : here;
}

/** The editing timeline: transport, timecode ruler, V1 clip track, A1 waveform and playhead. */
export function Timeline(props: TimelineProps) {
  const { scenes, cur, playing, visible, reduced, timeRef, sceneDuration } = props;
  const lanesRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const playheadRef = useRef<HTMLDivElement>(null);
  const grabRef = useRef<HTMLDivElement>(null);
  const timecodeRef = useRef<HTMLOutputElement>(null);

  const { spans, spansRef } = useClipGeometry(lanesRef, trackRef);
  usePlayheadPainter({ timeRef, spansRef, sceneDuration, playheadRef, grabRef, timecodeRef });
  const scrub = useScrub({
    lanesRef,
    spansRef,
    sceneDuration,
    onStart: props.onScrubStart,
    onScrub: props.onScrub,
    onEnd: props.onScrubEnd,
  });

  // On phones the strip scrolls: keep the current clip centred.
  useEffect(() => {
    const sc = scrollRef.current;
    const clip = trackRef.current?.children[cur] as HTMLElement | undefined;
    if (!sc || !clip || sc.scrollWidth <= sc.clientWidth) return;
    sc.scrollTo({ left: Math.max(0, clip.offsetLeft - sc.clientWidth / 2 + clip.offsetWidth / 2), behavior: reduced ? "auto" : "smooth" });
  }, [cur, reduced]);

  return (
    <footer
      className={styles.tl}
      data-hidden={visible ? undefined : ""}
      aria-label={TIMELINE_COPY.label}
      style={{ "--scenes": scenes.length } as CSSVars}
    >
      <div className={styles.top}>
        <Transport
          playing={playing}
          nowText={nowLine(scenes, cur)}
          timecodeRef={timecodeRef}
          onPrev={props.onPrev}
          onTogglePlay={props.onTogglePlay}
          onNext={props.onNext}
        />
        <KeyHints />
      </div>
      <div className={styles.body}>
        <div className={styles.lbl} aria-hidden="true">
          <span>TC</span>
          <span>V1</span>
          <span>A1</span>
        </div>
        <div className={styles.scroll} ref={scrollRef}>
          <div className={styles.lanes} ref={lanesRef}>
            <Ruler sceneCount={scenes.length} sceneDuration={sceneDuration} spans={spans} scrub={scrub} />
            <ClipTrack scenes={scenes} cur={cur} onGo={props.onGo} trackRef={trackRef} />
            <div className={styles.a1} aria-hidden="true" {...scrub}>
              <Waveform sceneCount={scenes.length} />
            </div>
            <div className={styles.ph} ref={playheadRef} aria-hidden="true" />
            <div className={styles.phGrab} ref={grabRef} aria-hidden="true" {...scrub} />
          </div>
        </div>
      </div>
    </footer>
  );
}
