import { X } from "lucide-react";
import { useEffect, useState, type CSSProperties, type RefObject } from "react";
import { FEATURED, REELS, reelNo } from "../../data/programme";
import { lift, rgba } from "../../lib/color";
import type { ScreenGeom } from "../../lib/geometry";
import { Credits } from "./Credits";
import { KeyArtFigure } from "./KeyArtFigure";
import { ProductionReport } from "./ProductionReport";
import { Scenes } from "./Scenes";
import { ScreenHeading } from "./ScreenHeading";
import styles from "./Screen.module.css";

interface ProjectionScreenProps {
  /** reel whose picture is on the screen, or -1 */
  shown: number;
  on: boolean;
  /** reel change in progress: the frame blanks white-hot */
  swap: boolean;
  geom: ScreenGeom;
  k: number;
  reduced: boolean;
  onClose: () => void;
  onGo: (k: number) => void;
  scrollRef: RefObject<HTMLDivElement | null>;
}

/** Shows the bottom fade only while there is more to scroll to. */
function useMoreBelow(scrollRef: RefObject<HTMLDivElement | null>, key: number) {
  const [more, setMore] = useState(false);
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const update = () => setMore(el.scrollHeight - el.clientHeight - el.scrollTop > 8);
    const ro = new ResizeObserver(update);
    ro.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, [scrollRef, key]);
  return more;
}

export function ProjectionScreen({ shown, on, swap, geom, k, reduced, onClose, onGo, scrollRef }: ProjectionScreenProps) {
  const p = shown >= 0 ? REELS[shown] : null;
  const more = useMoreBelow(scrollRef, shown);
  const edge = p ? `DOLLAR STORE · 500T · REEL ${reelNo(shown)} · ${p.name.toUpperCase()} ▸ ${reelNo(shown)}A ▸ 5219` : "";
  const style = {
    "--sx": `${geom.x.toFixed(0)}px`,
    "--sy": `${geom.y.toFixed(0)}px`,
    "--sw": `${geom.w.toFixed(0)}px`,
    "--sh": `${geom.h.toFixed(0)}px`,
    "--strip": `${geom.strip}px`,
    "--u": k,
    ...(p ? { "--acc": lift(p.accentColor), "--glow": rgba(p.accentColor, 0.32) } : null),
  } as CSSProperties;

  return (
    <section
      className={[styles.screen, on && styles.on, swap && styles.swap].filter(Boolean).join(" ")}
      style={style}
      aria-label={p ? `Now projecting: ${p.name}` : "Projection screen"}
      aria-hidden={!on}
    >
      <div className={`${styles.strip} ${styles.stripL}`} data-edge={edge} aria-hidden="true" />
      <div className={styles.frame}>
        {/* keyed by reel: a reel change remounts the content, so it scrolls to the top and develops in again */}
        <div className={styles.scroll} ref={scrollRef} key={shown} tabIndex={on ? 0 : -1}>
          {p && (
            <>
              <ScreenHeading project={p} index={shown} featured={FEATURED.has(shown)} />
              <Credits project={p} />
              <KeyArtFigure project={p} index={shown} reduced={reduced} />
              <Scenes project={p} />
              <ProductionReport project={p} index={shown} onGo={onGo} />
            </>
          )}
        </div>
        <div className={`${styles.fadeb} ${more ? "" : styles.fadeGone}`} />
        {/* the white-hot exposure: flares during a reel change, then the new picture develops out of it */}
        <div className={`${styles.expo} ${p && !swap ? styles.develop : ""}`} key={`expo-${shown}`} />
        <button type="button" className={styles.close} onClick={onClose} aria-label="Return the reel to the orbit (Esc)" tabIndex={on ? 0 : -1}>
          <X strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>
      <div className={`${styles.strip} ${styles.stripR}`} data-edge={edge} aria-hidden="true" />
    </section>
  );
}
