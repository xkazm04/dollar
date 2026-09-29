import Image from "next/image";
import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";
import { ReelMark } from "../data/icons";
import { isLive, logoFor, progressOf, reelNo, statusText } from "../data/programme";
import type { ReelTarget } from "../lib/geometry";
import styles from "./Reel.module.css";
import { ReelDisc } from "./ReelDisc";

export interface ReelLook {
  on: boolean;
  rel: boolean;
  dim: boolean;
  hot: boolean;
  hidden: boolean;
}

export interface ReelTransition {
  ms: number;
  easing: string;
  delay: number;
}

interface ReelProps {
  project: Project;
  index: number;
  featured: boolean;
  target: ReelTarget;
  transition: ReelTransition;
  look: ReelLook;
  onSelect: (k: number) => void;
  onHover: (k: number, viaFocus: boolean) => void;
  onUnhover: (k: number) => void;
  buttonRef: (el: HTMLButtonElement | null) => void;
  bodyRef: (el: HTMLSpanElement | null) => void;
}

const cx = (...names: (string | false)[]) => names.filter(Boolean).join(" ");

export function Reel({ project: p, index: k, featured, target, transition, look, onSelect, onHover, onUnhover, buttonRef, bodyRef }: ReelProps) {
  const { ms, easing, delay } = transition;
  const move = `${ms}ms ${easing} ${delay}ms`;
  const live = isLive(p);
  const logo = live ? logoFor(p) : null;
  const label = `${p.name}, ${live ? "live now" : `${progressOf(p)} percent complete, in production`}${featured ? ", featured" : ""}. Project it.`;
  return (
    <button
      ref={buttonRef}
      type="button"
      className={cx(styles.reel, look.on && styles.on, look.rel && styles.rel, look.dim && styles.dim, look.hot && styles.hot, look.hidden && styles.hidden)}
      style={
        {
          "--acc": p.accentColor,
          transform: `translate3d(${target.x.toFixed(1)}px,${target.y.toFixed(1)}px,0)`,
          opacity: target.opacity,
          zIndex: target.z,
          visibility: look.hidden ? "hidden" : "visible",
          transition: `transform ${move}, opacity ${move}, visibility 0s linear ${look.hidden ? ms + delay : 0}ms`,
        } as CSSProperties
      }
      aria-label={label}
      aria-pressed={look.on}
      aria-hidden={look.hidden || undefined}
      tabIndex={look.hidden ? -1 : 0}
      data-reel={k}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(k);
      }}
      onPointerEnter={() => onHover(k, false)}
      onPointerLeave={() => onUnhover(k)}
      onFocus={() => onHover(k, true)}
      onBlur={() => onUnhover(k)}
    >
      <span className={styles.disc} style={{ transform: `scale(${target.scale.toFixed(3)})`, transition: `transform ${move}` }}>
        <span className={styles.glow} />
        <span className={styles.inner}>
          <span className={styles.body} ref={bodyRef}>
            <ReelDisc project={p} index={k} />
          </span>
          <span className={styles.sheen} />
          <span className={cx(styles.hub, !!logo && styles.hubLogo)}>
            {logo ? <Image src={logo} alt="" width={40} height={42} unoptimized /> : <ReelMark project={p} />}
          </span>
          {live && <span className={styles.live} title="Live" />}
          {featured && (
            <span className={styles.star} title="Featured">
              ★
            </span>
          )}
        </span>
      </span>
      <span className={styles.tag} style={{ transform: `translate(-50%,${target.tagY.toFixed(1)}px)`, transition: `transform ${move}, opacity .4s, color .3s` }}>
        <span className={styles.tagName}>{p.name}</span>
        <span className={styles.tagMeta}>
          <b>{reelNo(k)}</b> · {statusText(p)}
        </span>
      </span>
    </button>
  );
}
