import type { RefObject } from "react";
import { TIMELINE_COPY } from "../../data/copy";
import { NextIcon, PauseIcon, PlayIcon, PrevIcon } from "../shared/icons";
import styles from "./Transport.module.css";

interface TransportProps {
  playing: boolean;
  nowText: string;
  timecodeRef: RefObject<HTMLOutputElement | null>;
  onPrev: () => void;
  onTogglePlay: () => void;
  onNext: () => void;
}

/** Prev / play-pause / next, the running timecode and a "now / next" line. */
export function Transport({ playing, nowText, timecodeRef, onPrev, onTogglePlay, onNext }: TransportProps) {
  return (
    <div className={styles.transport}>
      <button type="button" className={styles.btn} onClick={onPrev} aria-label={TIMELINE_COPY.prev}>
        <PrevIcon />
      </button>
      <button
        type="button"
        className={`${styles.btn} ${styles.play}`}
        onClick={onTogglePlay}
        aria-label={playing ? TIMELINE_COPY.pauseAria : TIMELINE_COPY.playAria}
      >
        {playing ? <PauseIcon /> : <PlayIcon />}
        <span>{playing ? TIMELINE_COPY.pause : TIMELINE_COPY.play}</span>
      </button>
      <button type="button" className={styles.btn} onClick={onNext} aria-label={TIMELINE_COPY.next}>
        <NextIcon />
      </button>
      {/* Written per frame by the playhead painter. */}
      <output className={styles.tc} ref={timecodeRef} aria-label={TIMELINE_COPY.timecode} />
      <span className={styles.now}>{nowText}</span>
    </div>
  );
}
