"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import type { Scene, TrailerEdit } from "../../lib/edit";
import { emphasisOf, type FocusState, type ItemEmphasis } from "../../lib/focus";
import { hoverProps, type HoverHandlers } from "../../lib/hover";
import { subscribeFontLoads } from "../../lib/fontLoads";
import { pad } from "../../lib/timecode";
import s from "./CutList.module.css";

interface CutListProps {
  edit: TrailerEdit;
  focus: FocusState;
  hover: HoverHandlers;
  onHold: (index: number) => void;
}

/** The edit decision list: always visible, and the only list on phones. */
export function CutList({ edit, focus, hover, onHold }: CutListProps) {
  return (
    <section
      id="cutlist"
      className={`${s.cutlist} ${focus.dim ? s.hasDim : ""}`}
      aria-label="Cut list"
      data-part="cutlist"
    >
      <h2 className={s.head}>
        <span>CUT LIST</span>
        <small>EDL · {edit.fps} fps</small>
      </h2>
      <ol className={s.cuts} style={{ "--n": edit.count } as CSSProperties}>
        {edit.scenes.map((sc) => (
          <li key={sc.id}>
            <CutRow sc={sc} emphasis={emphasisOf(sc.index, focus, edit.linked)} hover={hover} onHold={onHold} />
          </li>
        ))}
      </ol>
    </section>
  );
}

function CutRow({ sc, emphasis: e, hover, onHold }: { sc: Scene; emphasis: ItemEmphasis; hover: HoverHandlers; onHold: (i: number) => void }) {
  const nameRef = useFittedFontSize();
  const cls = [s.cut, e.cur && s.isCur, e.held && s.isHeld, e.hover && s.isHover, e.link && s.isLink].filter(Boolean).join(" ");
  return (
    <button
      type="button"
      className={cls}
      style={{ "--c": sc.ui, "--k": sc.index, "--p": sc.progress } as CSSProperties}
      data-part="cut"
      aria-label={`Scene ${sc.index + 1}: ${sc.project.name}, ${sc.category.label}, ${sc.live ? "live" : `${sc.progress} percent rendered`}`}
      {...hoverProps(hover, sc.index)}
      onClick={() => onHold(sc.index)}
    >
      <span className={s.cn}>{pad(sc.index + 1)}</span>
      <span className={`${s.cst} ${sc.live ? s.lv : ""}`}>{sc.live ? "LIVE" : `${sc.progress}%`}</span>
      <span ref={nameRef} className={s.cname}>
        {sc.project.name}
      </span>
      <span className={s.ccat}>{sc.category.label}</span>
      <span className={s.cbar}>
        <i />
      </span>
    </button>
  );
}

/** Shrinks a single-line label's font (down to 11px) until the full name fits its cell. */
function useFittedFontSize() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      el.style.fontSize = "";
      if (el.scrollWidth > el.clientWidth + 1) {
        const fs = (parseFloat(getComputedStyle(el).fontSize) * el.clientWidth) / el.scrollWidth;
        el.style.fontSize = `${Math.max(11, Math.floor(fs * 10) / 10 - 0.2)}px`;
      }
    };
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    const unsubscribe = subscribeFontLoads(fit);
    return () => {
      unsubscribe();
      ro.disconnect();
    };
  }, []);
  return ref;
}
