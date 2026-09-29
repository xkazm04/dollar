import type { CSSProperties } from "react";
import styles from "./Intro.module.css";

const CORNERS: CSSProperties[] = [
  { left: "14%", top: "16%" },
  { right: "14%", top: "16%" },
  { left: "14%", bottom: "16%" },
  { right: "14%", bottom: "16%" },
];

/** The picture leader: a 3-2-1 countdown with a sweeping hand, projected onto the closed curtains. */
export function Leader({ count }: { count: number }) {
  return (
    <div className={styles.leader} aria-hidden="true">
      <div className={styles.cross} />
      <div className={styles.disc}>
        <svg viewBox="0 0 400 400" fill="none" stroke="rgba(255,206,130,.85)">
          <circle cx="200" cy="200" r="190" strokeWidth="3" />
          <circle cx="200" cy="200" r="160" strokeWidth="1.2" stroke="rgba(255,206,130,.5)" />
          <path d="M200 8v46M200 346v46M8 200h46M346 200h46" strokeWidth="1.4" stroke="rgba(255,206,130,.6)" />
        </svg>
        {count > 0 && (
          <>
            <div className={styles.sweep} key={`sweep-${count}`} />
            <div className={styles.num}>{count}</div>
          </>
        )}
      </div>
      {CORNERS.map((pos, i) => (
        <div key={i} className={styles.corner} style={pos} />
      ))}
      <div className={styles.txt} style={{ left: "14%", top: "calc(16% - 26px)" }}>
        Dollar Store · Reel 01
      </div>
      <div className={styles.txt} style={{ right: "14%", top: "calc(16% - 26px)" }}>
        Leader · 24 fps
      </div>
      <div className={`${styles.cue} ${count === 2 ? styles.cueOn : ""}`} />
    </div>
  );
}

/** The lamp warming up: the dark house flickers into view. */
export function LampWarmup() {
  return <div className={styles.lamp} aria-hidden="true" />;
}

/** White flash as the leader runs out; remount (new key) to fire again. */
export function Flash() {
  return <div className={styles.flash} aria-hidden="true" />;
}

export function SkipIntro({ gone, onSkip }: { gone: boolean; onSkip: () => void }) {
  return (
    <button
      type="button"
      className={`${styles.skip} ${gone ? styles.gone : ""}`}
      onClick={(e) => {
        e.stopPropagation();
        onSkip();
      }}
      tabIndex={gone ? -1 : 0}
      aria-hidden={gone || undefined}
    >
      Skip intro <kbd>Enter</kbd>
    </button>
  );
}
