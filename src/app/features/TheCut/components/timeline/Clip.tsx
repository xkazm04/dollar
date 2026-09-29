"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { TRANSITIONS, type Scene, type TrailerEdit } from "../../lib/edit";
import type { ItemEmphasis } from "../../lib/focus";
import { hoverProps, type HoverHandlers } from "../../lib/hover";
import { subscribeFontLoads } from "../../lib/fontLoads";
import { pad } from "../../lib/timecode";
import s from "./Timeline.module.css";

interface ClipProps {
  edit: TrailerEdit;
  scene: Scene;
  emphasis: ItemEmphasis;
  /** Chapter keyframes lit on this clip (0..3). */
  litChapters: number;
  hover: HoverHandlers;
  /** Keyboard activation (pointer taps are resolved by the timeline's scrub gesture). */
  onActivate: (index: number) => void;
}

/** Shows `name`, falling back to `shortName` only when the clip is too narrow for it. */
function useFittedLabel(name: string, shortName: string) {
  const ref = useRef<HTMLSpanElement>(null);
  const [short, setShort] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !shortName || shortName === name) return;
    const ctx = document.createElement("canvas").getContext("2d");
    if (!ctx) return;
    const check = () => {
      const cs = getComputedStyle(el);
      ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const text = name.toUpperCase();
      const ls = parseFloat(cs.letterSpacing) || 0;
      const full = ctx.measureText(text).width + ls * (text.length - 1);
      const avail = el.clientWidth - (parseFloat(cs.paddingRight) || 0);
      setShort(full > avail + 1);
    };
    const ro = new ResizeObserver(check);
    ro.observe(el);
    const unsubscribe = subscribeFontLoads(check);
    return () => {
      unsubscribe();
      ro.disconnect();
    };
  }, [name, shortName]);
  return { ref, label: short ? shortName : name, title: short ? name : undefined };
}

export function Clip({ edit, scene: sc, emphasis: e, litChapters, hover, onActivate }: ClipProps) {
  const p = sc.project;
  const { ref: labelRef, label, title } = useFittedLabel(p.name, p.shortName);
  const feats = p.features.map((f) => f.label);
  const secs = sc.dur / edit.fps;
  const cls = [s.clip, sc.direction.palette === "paper" && s.paper, e.cur && s.isCur, e.held && s.isHeld, e.hover && s.isHover, e.link && s.isLink]
    .filter(Boolean)
    .join(" ");
  const style = {
    "--s": (sc.start / edit.totalFrames).toFixed(5),
    "--w": (sc.dur / edit.totalFrames).toFixed(5),
    "--c": sc.ui,
    "--k": sc.index,
    "--p": sc.progress,
  } as CSSProperties;
  return (
    <button
      type="button"
      className={cls}
      style={style}
      data-part="clip"
      data-clip={sc.index}
      aria-label={`${pad(sc.index + 1)} ${p.name}, ${sc.category.label} track, ${sc.live ? "live" : `in production ${sc.progress} percent`}. Chapters: ${feats.join(", ")}. Hold this scene.`}
      {...hoverProps(hover, sc.index)}
      onClick={(ev) => {
        if (ev.detail === 0) onActivate(sc.index);
      }}
    >
      <span className={s.tm} title={TRANSITIONS[sc.transition].label} />
      <span className={s.clNum}>{pad(sc.index + 1)}</span>
      {sc.live && <span className={s.liveTag}>LIVE</span>}
      <span ref={labelRef} className={s.clTitle} title={title}>
        {label}
      </span>
      {edit.chapterTimes.map((at, j) =>
        feats[j] ? (
          <i key={j} className={`${s.cm} ${j < litChapters ? s.on : ""}`} style={{ left: `${((at / secs) * 100).toFixed(1)}%` }} />
        ) : null,
      )}
      <span className={s.rb}>
        <i />
      </span>
    </button>
  );
}
