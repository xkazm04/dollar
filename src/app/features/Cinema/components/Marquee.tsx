import { useRef, type CSSProperties } from "react";
import type { Project } from "@/data/projects";
import { IN_PRODUCTION, LIVE_INDEX, REELS, REEL_COUNT, categoryOf, isLive, progressOf, reelNo } from "../data/programme";
import { TAGLINE, stageOf } from "../data/stages";
import { useFitText } from "../hooks/useFitText";
import styles from "./Marquee.module.css";

// 16 bulbs along the top and bottom, 5 down each side, chasing clockwise.
const BULBS = (() => {
  const nx = 16;
  const ny = 5;
  const pts: [number, number][] = [];
  for (let n = 0; n < nx; n++) pts.push([((n + 0.5) / nx) * 100, 0]);
  for (let n = 1; n <= ny; n++) pts.push([100, (n / (ny + 1)) * 100]);
  for (let n = nx - 1; n >= 0; n--) pts.push([((n + 0.5) / nx) * 100, 100]);
  for (let n = ny; n >= 1; n--) pts.push([0, (n / (ny + 1)) * 100]);
  return pts;
})();

interface MarqueeProps {
  cx: number;
  cy: number;
  width: number;
  cta: boolean;
  /** bulbs on (after the intro ignites the sign) */
  lit: boolean;
  /** no ignition flicker (skip, return visit, reduced motion) */
  calm: boolean;
  /** hidden while a reel is projecting */
  off: boolean;
  /** hovered or focused reel, which takes over the sign */
  featuring: number;
}

function Letters({ text, className }: { text: string; className: string }) {
  return (
    <>
      {Array.from(text).map((ch, i) => (
        <span key={i} className={className} style={{ "--i": i } as CSSProperties}>
          {ch === " " ? " " : ch}
        </span>
      ))}
    </>
  );
}

function Ticker({ project, index }: { project: Project | null; index: number }) {
  if (project) {
    return (
      <div className={`${styles.ticker} ${styles.hint}`} style={{ "--acc": project.accentColor } as CSSProperties}>
        <span className={styles.dot} />
        <b>
          Reel {reelNo(index)} / {REEL_COUNT}
        </b>
        <span>· {isLive(project) ? "live now" : `${progressOf(project)}% shot`}</span>
      </div>
    );
  }
  const live = LIVE_INDEX >= 0 ? REELS[LIVE_INDEX] : null;
  return (
    <div className={styles.ticker}>
      {live ? (
        <>
          <span className={styles.dot} />
          <b>Now showing</b>
          <a href={live.url} target="_blank" rel="noopener noreferrer">
            {live.name} ↗
          </a>
          <span>· {IN_PRODUCTION} in production</span>
        </>
      ) : (
        <>
          <b>{REEL_COUNT} reels</b> <span>· hover one to preview</span>
        </>
      )}
    </div>
  );
}

export function Marquee({ cx, cy, width, cta, lit, calm, off, featuring }: MarqueeProps) {
  const project = featuring >= 0 ? REELS[featuring] : null;
  const line1 = project ? project.name : "Dollar";
  const line2 = project ? `Reel ${reelNo(featuring)}` : "Store";
  const tagline = project ? `${stageOf(project).label} · ${categoryOf(project).label}` : TAGLINE;
  const l1Ref = useRef<HTMLSpanElement>(null);
  useFitText(l1Ref, line1, width * 0.25, width * 0.84);

  const cls = [styles.marquee, off && styles.off, lit && styles.lit, calm && styles.calm].filter(Boolean).join(" ");
  return (
    <div className={cls} style={{ "--mq-x": `${cx.toFixed(1)}px`, "--mq-y": `${cy.toFixed(1)}px`, "--mq-w": `${width.toFixed(0)}px` } as CSSProperties}>
      <div className={styles.frame} aria-hidden="true">
        {BULBS.map(([x, y], k) => (
          <i key={k} className={styles.bulb} style={{ left: `${x.toFixed(2)}%`, top: `${y}%`, "--k": k } as CSSProperties} />
        ))}
      </div>
      <div className={styles.inner}>
        <h1 className={styles.title} aria-live="polite">
          <span className={styles.sr}>{`${line1} ${line2}`}</span>
          <span ref={l1Ref} className={styles.l1} key={line1} aria-hidden="true">
            <Letters text={line1} className={`${styles.letter} ${styles.flip}`} />
          </span>
          <span className={styles.l2} aria-hidden="true">
            {line2}
          </span>
        </h1>
        <div className={styles.rule} aria-hidden="true">
          <i />
        </div>
        <p className={styles.tag}>{tagline}</p>
      </div>
      <Ticker project={project} index={featuring} />
      {cta && (
        <div className={styles.cta} aria-hidden="true">
          Select a reel to project it
        </div>
      )}
    </div>
  );
}
