import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";
import { ReelMark } from "../../data/icons";
import { REEL_COUNT, categoryOf, isLive, logoFor, progressOf, reelNo } from "../../data/programme";
import { lift } from "../../lib/color";
import styles from "./Screen.module.css";
import { reveal } from "./reveal";

interface ScreenHeadingProps {
  project: Project;
  index: number;
  featured: boolean;
}

/**
 * Status line (reel number, genre, featured), then badge, title and the production stamp -
 * with the launch button under the stamp for a live app - then the logline.
 */
export function ScreenHeading({ project: p, index, featured }: ScreenHeadingProps) {
  const live = isLive(p);
  const cat = categoryOf(p);
  const logo = live ? logoFor(p) : null;
  return (
    <>
      <div className={`${styles.top} ${styles.rv}`} style={reveal(0)}>
        <span className={styles.reelno}>
          Reel {reelNo(index)} / {String(REEL_COUNT).padStart(2, "0")}
        </span>
        <span className={styles.cat} style={{ "--cc": lift(cat.color) } as CSSProperties}>
          {cat.label}
        </span>
        {featured && <span className={styles.feat}>★ Featured</span>}
      </div>
      <div className={`${styles.head} ${styles.rv}`} style={reveal(1)}>
        {logo ? (
          <span className={`${styles.badge} ${styles.badgeLogo}`}>
            <Image src={logo} alt="" width={60} height={63} unoptimized />
          </span>
        ) : (
          <span className={styles.badge}>
            <ReelMark project={p} />
          </span>
        )}
        <h2 className={styles.title}>{p.name}</h2>
        <div className={styles.aside}>
          {live ? (
            <span className={`${styles.stamp} ${styles.stampLive}`}>
              <i />
              Now showing
            </span>
          ) : (
            <span className={`${styles.stamp} ${styles.stampDev}`}>
              <i />
              In production · {progressOf(p)}%
            </span>
          )}
          {live && p.url && (
            <a className={`${styles.btn} ${styles.btnGo}`} href={p.url} target="_blank" rel="noopener noreferrer">
              Open {p.name}
              <ArrowUpRight strokeWidth={2.2} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
      <p className={`${styles.desc} ${styles.rv}`} style={reveal(2)}>
        {p.description}
      </p>
    </>
  );
}
