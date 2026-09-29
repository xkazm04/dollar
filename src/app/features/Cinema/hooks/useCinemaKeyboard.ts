import { useEffect, useRef, type RefObject } from "react";

export interface KeyboardHandlers {
  ready: boolean;
  hasSelection: boolean;
  skipIntro: () => void;
  deselect: () => void;
  /** step the projected reel (while projecting) */
  step: (dir: 1 | -1) => void;
  /** move focus around the orbit (in the lobby) */
  moveFocus: (dir: 1 | -1) => void;
  selectIndex: (k: number) => void;
  /** the screen's scroll area: up/down scroll it instead of stepping reels */
  scrollArea: RefObject<HTMLElement | null>;
}

/**
 * The cinema's key map. Enter/Space/Esc skip the intro; Esc returns the reel; arrows or [ ] browse;
 * 1-9 and 0 project a reel. Listeners live on window and are removed on unmount.
 * `viaKeyboard` records whether the last interaction was the keyboard (to restore focus after Esc).
 */
export function useCinemaKeyboard(handlers: KeyboardHandlers, viaKeyboard: RefObject<boolean>) {
  const ref = useRef(handlers);

  useEffect(() => {
    ref.current = handlers;
  });

  useEffect(() => {
    const onPointer = () => {
      viaKeyboard.current = false;
    };
    const onKey = (ev: KeyboardEvent) => {
      if (ev.altKey || ev.ctrlKey || ev.metaKey) return;
      const h = ref.current;
      const key = ev.key;
      viaKeyboard.current = true;
      if (!h.ready) {
        if (key === "Enter" || key === " " || key === "Escape") {
          ev.preventDefault();
          h.skipIntro();
        }
        return;
      }
      if (key === "Escape") {
        if (h.hasSelection) {
          ev.preventDefault();
          h.deselect();
        }
        return;
      }
      const inScroll = document.activeElement === h.scrollArea.current;
      const next = key === "ArrowRight" || key === "]" || (!inScroll && key === "ArrowDown");
      const prev = key === "ArrowLeft" || key === "[" || (!inScroll && key === "ArrowUp");
      if (next || prev) {
        ev.preventDefault();
        const dir = next ? 1 : -1;
        if (h.hasSelection) h.step(dir);
        else h.moveFocus(dir);
        return;
      }
      const target = ev.target as HTMLElement | null;
      if (/^[0-9]$/.test(key) && !target?.closest("a,input,textarea,select,[contenteditable]")) {
        h.selectIndex(key === "0" ? 9 : Number(key) - 1);
      }
    };
    window.addEventListener("pointerdown", onPointer, true);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onPointer, true);
      window.removeEventListener("keydown", onKey);
    };
  }, [viaKeyboard]);
}
