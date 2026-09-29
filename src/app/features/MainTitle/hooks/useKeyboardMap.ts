"use client";

import { useEffect, useRef } from "react";

export interface KeyboardMapHandlers {
  /** While true, any key (except Tab) only ends the intro. */
  introPlaying: boolean;
  finishIntro: () => void;
  next: () => void;
  prev: () => void;
  togglePlay: () => void;
  home: () => void;
  end: () => void;
  jump: (index: number) => void;
}

/**
 * The editing keyboard map, on window for as long as the view is mounted:
 *   ← / →  cut        Space  play / pause     Esc / Home  title
 *   End    last scene 0-9    jump to scene
 * Keys handled by a focused control (the view tabs stop their own arrows) never reach here.
 */
export function useKeyboardMap(handlers: KeyboardMapHandlers): void {
  const ref = useRef(handlers);
  useEffect(() => {
    ref.current = handlers;
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const h = ref.current;
      if (h.introPlaying) {
        h.finishIntro();
        if (e.key !== "Tab") e.preventDefault();
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName ?? "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target?.isContentEditable) return;

      const k = e.key;
      if (k === "ArrowRight") {
        h.next();
        e.preventDefault();
      } else if (k === "ArrowLeft") {
        h.prev();
        e.preventDefault();
      } else if (k === " " || k === "Spacebar") {
        // Let a focused button or link activate natively.
        if (tag === "BUTTON" || tag === "A") return;
        h.togglePlay();
        e.preventDefault();
      } else if (k === "Home" || k === "Escape") {
        h.home();
        e.preventDefault();
      } else if (k === "End") {
        h.end();
        e.preventDefault();
      } else if (/^[0-9]$/.test(k)) {
        h.jump(Number(k));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
}
