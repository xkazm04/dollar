import { ChevronLeft, ChevronRight } from "lucide-react";
import { FEATURED, REELS, REEL_COUNT, reelNo, type ReelMode } from "../data/programme";
import styles from "./Controls.module.css";

interface ControlsProps {
  intro: boolean;
  /** neighbours of the projected reel, or null in the lobby */
  nav: { prev: number; next: number } | null;
  mode: ReelMode;
  onMode: (m: ReelMode) => void;
  onGo: (k: number) => void;
}

export function Controls({ intro, nav, mode, onMode, onGo }: ControlsProps) {
  return (
    <footer className={`${styles.bot} ${intro ? styles.intro : ""} ${nav ? styles.hideCompact : ""}`}>
      <div className={`${styles.hint} ${nav ? styles.hintHidden : ""}`} aria-hidden={!!nav}>
        <kbd>←</kbd>
        <kbd>→</kbd> browse &nbsp;·&nbsp; <kbd>Enter</kbd> project &nbsp;·&nbsp; <kbd>Esc</kbd> return
      </div>
      {nav && (
        <nav className={styles.reelnav} aria-label="Neighbouring reels">
          <button type="button" onClick={() => onGo(nav.prev)}>
            <ChevronLeft strokeWidth={1.8} aria-hidden="true" />
            <span>
              {reelNo(nav.prev)} {REELS[nav.prev].name}
            </span>
          </button>
          <button type="button" onClick={() => onGo(nav.next)}>
            <span>
              {reelNo(nav.next)} {REELS[nav.next].name}
            </span>
            <ChevronRight strokeWidth={1.8} aria-hidden="true" />
          </button>
        </nav>
      )}
      <div className={styles.seg} role="group" aria-label="Which reels to show">
        <button type="button" aria-pressed={mode === "all"} onClick={() => onMode("all")}>
          All · {REEL_COUNT}
        </button>
        <button type="button" aria-pressed={mode === "feat"} onClick={() => onMode("feat")}>
          Featured · {FEATURED.size}
        </button>
      </div>
    </footer>
  );
}
