import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";
import { ReelMark } from "../../data/icons";
import { DIRECT, REELS, RELATED, isLive, progressOf } from "../../data/programme";
import { lift } from "../../lib/color";
import styles from "./Screen.module.css";
import { reveal } from "./reveal";

const FRAMES = 24;

interface ProductionReportProps {
  project: Project;
  index: number;
  onGo: (k: number) => void;
}

function ReelChip({ index, onGo }: { index: number; onGo: (k: number) => void }) {
  const q = REELS[index];
  return (
    <button type="button" className={styles.chip} style={{ "--cc": lift(q.accentColor) } as CSSProperties} onClick={() => onGo(index)}>
      <ReelMark project={q} />
      {q.name}
      <small>{isLive(q) ? "LIVE" : `${progressOf(q)}%`}</small>
    </button>
  );
}

/** A 24-frame production strip filled to the app's progress, beside the related reels ("Also showing"). */
export function ProductionReport({ project: p, index, onGo }: ProductionReportProps) {
  const live = isLive(p);
  const prog = progressOf(p);
  const shot = (prog / 100) * FRAMES;
  // named relations first, then apps that name this one
  const also = [...DIRECT[index], ...RELATED[index].filter((m) => !DIRECT[index].includes(m))];
  return (
    <div className={`${styles.sec} ${styles.duo} ${styles.rv}`} style={reveal(6)}>
      <section>
        <h3>Production</h3>
        <div className={styles.roll} role="img" aria-label={`${prog} percent complete`}>
          {Array.from({ length: FRAMES }, (_, f) => {
            const v = shot - f;
            if (v >= 1) return <i key={f} className={`${styles.fr} ${styles.frOn}`} />;
            if (v > 0) return <i key={f} className={`${styles.fr} ${styles.frPart}`} style={{ "--p": `${Math.round(v * 100)}%` } as CSSProperties} />;
            return <i key={f} className={styles.fr} />;
          })}
        </div>
        <p className={styles.progCap}>
          {live ? (
            <>
              <b>Released.</b> The picture is finished and playing to the public.
            </>
          ) : (
            <>
              <b>{prog}% of the picture is shot.</b> Not open to the public yet; the reel stays here until it ships.
            </>
          )}
        </p>
      </section>
      {also.length > 0 ? (
        <section>
          <h3>Also showing</h3>
          <ul className={styles.chips}>
            {also.map((m) => (
              <li key={m}>
                <ReelChip index={m} onGo={onGo} />
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <section />
      )}
    </div>
  );
}
