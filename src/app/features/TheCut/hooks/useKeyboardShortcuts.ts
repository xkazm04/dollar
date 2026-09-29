"use client";

import { useEffect, useRef, type RefObject } from "react";
import type { PlaybackStore } from "../playback/store";

interface ShortcutHandlers {
  store: PlaybackStore;
  sceneCount: number;
  keysOpen: boolean;
  setKeysOpen: (open: boolean) => void;
  keysButtonRef: RefObject<HTMLButtonElement | null>;
  toggleSound: () => void;
  openLive: () => void;
}

export interface InputModality {
  /** True while the last input came from the keyboard (hover cards then follow focus). */
  keyboard: RefObject<boolean>;
  /** True briefly after the intro was skipped by a key or tap, so that tap does not also toggle playback. */
  swallow: RefObject<boolean>;
}

const isEditable = (el: Element | null) =>
  !!el && (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || (el as HTMLElement).isContentEditable);

/**
 * The editor keyboard map (see lib/keymap.ts) plus the document-level pointer rules: any tap skips the intro,
 * a tap outside the KEYS overlay closes it. All listeners are removed on unmount. The view tabs stop their own
 * arrow keys from propagating, so arrows inside the tablist never reach this handler.
 */
export function useKeyboardShortcuts(h: ShortcutHandlers): InputModality {
  const keyboard = useRef(false);
  const swallow = useRef(false);
  const handlers = useRef(h);
  useEffect(() => {
    handlers.current = h;
  });

  useEffect(() => {
    let swallowTimer = 0;
    const swallowBriefly = () => {
      swallow.current = true;
      window.clearTimeout(swallowTimer);
      swallowTimer = window.setTimeout(() => {
        swallow.current = false;
      }, 350);
    };

    const onKeyCapture = () => {
      keyboard.current = true;
    };
    const onPointerCapture = (e: PointerEvent) => {
      keyboard.current = false;
      const { store, keysOpen, setKeysOpen } = handlers.current;
      if (store.getState().intro) {
        store.dispatch({ type: "skipIntro" });
        swallowBriefly();
      }
      const target = e.target as Element | null;
      if (keysOpen && !target?.closest("[data-keys-zone]")) setKeysOpen(false);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const { store, sceneCount, keysOpen, setKeysOpen, keysButtonRef, toggleSound, openLive } = handlers.current;
      const dispatch = store.dispatch;
      const k = e.key;
      const tgt = e.target as Element | null;
      if (isEditable(tgt)) return;
      const isDigit = /^[0-9]$/.test(k);
      if (store.getState().intro && k !== "Tab" && k !== "Shift") {
        dispatch({ type: "skipIntro" });
        swallowBriefly();
        if (!isDigit && k !== "ArrowRight" && k !== "ArrowLeft") {
          e.preventDefault();
          return;
        }
      }
      if (k === "Escape") {
        if (keysOpen) {
          setKeysOpen(false);
          keysButtonRef.current?.focus();
          return;
        }
        if (store.getState().mode === "hold") {
          e.preventDefault();
          dispatch({ type: "exitHold", to: "play" });
        }
        return;
      }
      if (isDigit) {
        const n = k === "0" ? 9 : Number(k) - 1;
        if (n < sceneCount) {
          e.preventDefault();
          dispatch({ type: "hold", index: n });
        }
        return;
      }
      switch (k) {
        case " ":
          // Buttons that own Space: the play button itself and the view tabs.
          if (tgt?.closest('[data-transport="play"],[role="tab"]')) return;
          e.preventDefault();
          dispatch({ type: "togglePlay" });
          break;
        case "k":
        case "K":
          dispatch({ type: "pause" });
          break;
        case "l":
        case "L":
          dispatch({ type: "shuttle", dir: 1 });
          break;
        case "j":
        case "J":
          dispatch({ type: "shuttle", dir: -1 });
          break;
        case "ArrowRight":
          e.preventDefault();
          dispatch({ type: "stepClip", dir: 1 });
          break;
        case "ArrowLeft":
          e.preventDefault();
          dispatch({ type: "stepClip", dir: -1 });
          break;
        case ",":
          dispatch({ type: "stepFrame", dir: -1 });
          break;
        case ".":
          dispatch({ type: "stepFrame", dir: 1 });
          break;
        case "Home":
          e.preventDefault();
          dispatch({ type: "goHome" });
          break;
        case "End":
          e.preventDefault();
          dispatch({ type: "goEnd" });
          break;
        case "Enter":
          if (tgt && /^(A|BUTTON)$/.test(tgt.tagName)) return;
          openLive();
          break;
        case "m":
        case "M":
          toggleSound();
          break;
        case "?":
          setKeysOpen(!keysOpen);
          break;
      }
    };

    document.addEventListener("keydown", onKeyCapture, true);
    document.addEventListener("pointerdown", onPointerCapture, true);
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(swallowTimer);
      document.removeEventListener("keydown", onKeyCapture, true);
      document.removeEventListener("pointerdown", onPointerCapture, true);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return { keyboard, swallow };
}
