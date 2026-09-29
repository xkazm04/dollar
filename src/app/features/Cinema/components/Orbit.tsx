import type { CSSProperties, ReactNode, RefObject } from "react";
import { FEATURED, REELS, REEL_COUNT, RELATED, isVisible, type ReelMode } from "../data/programme";
import type { ReelMotion } from "../hooks/useCinemaDirector";
import { lift } from "../lib/color";
import type { StageLayout } from "../lib/geometry";
import { CSS_EASE } from "../lib/math";
import { FilmRing } from "./FilmRing";
import styles from "./Orbit.module.css";
import { ProjectorHead } from "./ProjectorHead";
import { Reel, type ReelLook, type ReelTransition } from "./Reel";
import { SpliceLinks } from "./SpliceLinks";

/** How the reels last moved: the intro's drop, a skip, or a viewer action. */
export type StageMotion = ReelMotion | { kind: "none" } | { kind: "drop" } | { kind: "skip" };

const INSTANT: ReelTransition = { ms: 0, easing: "linear", delay: 0 };

function reelTransition(motion: StageMotion, m: number, reduced: boolean): ReelTransition {
  if (reduced) return INSTANT;
  switch (motion.kind) {
    case "drop":
      return { ms: 1000, easing: CSS_EASE.out, delay: 40 + m * 55 };
    case "skip":
      return { ms: 420, easing: CSS_EASE.out, delay: m * 20 };
    case "select":
      return { ms: 1000, easing: CSS_EASE.inOut, delay: m === motion.k ? 60 : 30 + ((m - motion.k + REEL_COUNT) % REEL_COUNT) * 22 };
    case "deselect":
      return { ms: 950, easing: CSS_EASE.inOut, delay: m * 22 };
    case "mode":
      return motion.projecting ? { ms: 900, easing: CSS_EASE.inOut, delay: 0 } : { ms: 950, easing: CSS_EASE.inOut, delay: m * 24 };
    default:
      return INSTANT;
  }
}

interface OrbitProps {
  layout: StageLayout;
  mode: ReelMode;
  sel: number;
  hov: number;
  motion: StageMotion;
  reduced: boolean;
  lampOn: boolean;
  /** reel whose splice lines are drawn, or -1 */
  linksFrom: number;
  filmVisible: boolean;
  onSelect: (k: number) => void;
  onHover: (k: number, viaFocus: boolean) => void;
  onUnhover: (k: number) => void;
  /** click on empty stage (returns a projected reel) */
  onBackground: () => void;
  ringRef: RefObject<HTMLDivElement | null>;
  filmRef: RefObject<SVGSVGElement | null>;
  reelButtons: RefObject<(HTMLButtonElement | null)[]>;
  reelBodies: RefObject<(HTMLSpanElement | null)[]>;
  /** the marquee, drawn over the ring */
  children: ReactNode;
}

export function Orbit({
  layout,
  mode,
  sel,
  hov,
  motion,
  reduced,
  lampOn,
  linksFrom,
  filmVisible,
  onSelect,
  onHover,
  onUnhover,
  onBackground,
  ringRef,
  filmRef,
  reelButtons,
  reelBodies,
  children,
}: OrbitProps) {
  const focus = sel >= 0 ? sel : hov;
  const related = focus >= 0 ? RELATED[focus] : [];
  const linkTargets =
    linksFrom >= 0 ? RELATED[linksFrom].filter((m) => isVisible(m, mode) && layout.reels[m].opacity > 0).map((m) => layout.reels[m]) : [];

  return (
    <div
      className={styles.lobby}
      onClick={(e) => {
        if (e.target === e.currentTarget || e.target === ringRef.current) onBackground();
      }}
    >
      <div
        className={styles.ring}
        ref={ringRef}
        role="group"
        aria-label={`${REEL_COUNT} apps, shown as film reels`}
        style={{ "--rs": `${layout.rsBase.toFixed(1)}px`, "--u": layout.k } as CSSProperties}
      >
        <FilmRing orbit={layout.orbit} visible={filmVisible} svgRef={filmRef} />
        <ProjectorHead geom={layout.projector} on={lampOn && sel >= 0} />
        <SpliceLinks
          from={linksFrom >= 0 ? layout.reels[linksFrom] : null}
          to={linkTargets}
          centre={{ x: layout.orbit.cx, y: layout.orbit.cy }}
          color={linksFrom >= 0 ? lift(REELS[linksFrom].accentColor) : "transparent"}
        />
        {layout.ghost && (
          <div
            className={`${styles.ghost} ${sel >= 0 ? styles.ghostOn : ""}`}
            style={{
              width: layout.ghost.size,
              height: layout.ghost.size,
              transform: `translate(${(layout.ghost.x - layout.ghost.size / 2).toFixed(1)}px,${(layout.ghost.y - layout.ghost.size / 2).toFixed(1)}px)`,
            }}
            aria-hidden="true"
          />
        )}
        {REELS.map((p, k) => {
          const target = layout.reels[k];
          const on = k === sel;
          const rel = focus >= 0 && k !== focus && related.includes(k);
          const look: ReelLook = {
            on,
            rel,
            dim: focus >= 0 && k !== focus && !rel,
            hot: k === hov,
            hidden: target.opacity === 0,
          };
          return (
            <Reel
              key={p.id}
              project={p}
              index={k}
              featured={FEATURED.has(k)}
              target={target}
              transition={reelTransition(motion, k, reduced)}
              look={look}
              onSelect={onSelect}
              onHover={onHover}
              onUnhover={onUnhover}
              buttonRef={(el) => {
                reelButtons.current[k] = el;
              }}
              bodyRef={(el) => {
                reelBodies.current[k] = el;
              }}
            />
          );
        })}
      </div>
      {children}
    </div>
  );
}
