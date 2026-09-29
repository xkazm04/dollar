"use client";

import { useRef, type PointerEvent as ReactPointerEvent, type RefObject } from "react";
import type { PlaybackAction } from "../playback/reducer";
import type { PlaybackStore } from "../playback/store";

interface ScrubOptions {
  bodyRef: RefObject<HTMLElement | null>;
  store: PlaybackStore;
  totalSeconds: number;
  /** A tap (no drag) on a clip holds that scene. */
  onClipTap: (index: number) => void;
  onScrubStart: () => void;
  draggingClass: string;
}

/**
 * Timeline pointer gesture: drag anywhere to scrub (pausing the trailer, resuming on release if it was
 * playing); a tap on a clip without dragging holds it instead.
 */
export function useScrub({ bodyRef, store, totalSeconds, onClipTap, onScrubStart, draggingClass }: ScrubOptions) {
  const scrub = useRef<{ id: number; x0: number; moved: boolean; clip: number; was: boolean } | null>(null);
  const dispatch = (a: PlaybackAction) => store.dispatch(a);

  const timeFromX = (clientX: number) => {
    const el = bodyRef.current;
    if (!el) return 0;
    const r = el.getBoundingClientRect();
    const k = (clientX - r.left) / r.width;
    return (k < 0 ? 0 : k > 1 ? 1 : k) * totalSeconds;
  };
  const begin = (clientX: number) => {
    bodyRef.current?.classList.add(draggingClass);
    dispatch({ type: "scrubBegin", t: timeFromX(clientX) });
    onScrubStart();
  };
  const end = (e: ReactPointerEvent<HTMLElement>, cancel: boolean) => {
    const sc = scrub.current;
    if (!sc || e.pointerId !== sc.id) return;
    scrub.current = null;
    bodyRef.current?.classList.remove(draggingClass);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* already released */
    }
    if (cancel) return;
    if (!sc.moved && sc.clip >= 0) onClipTap(sc.clip);
    else if (sc.was) dispatch({ type: "scrubEnd", resume: true });
  };

  return {
    onPointerDown: (e: ReactPointerEvent<HTMLElement>) => {
      if (e.button !== 0) return;
      const clipEl = (e.target as Element).closest<HTMLElement>("[data-clip]");
      const clip = clipEl ? Number(clipEl.dataset.clip) : -1;
      scrub.current = { id: e.pointerId, x0: e.clientX, moved: false, clip, was: store.getState().mode === "play" };
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* capture is best-effort */
      }
      if (clip < 0) {
        scrub.current.moved = true;
        begin(e.clientX);
      }
    },
    onPointerMove: (e: ReactPointerEvent<HTMLElement>) => {
      const sc = scrub.current;
      if (!sc || e.pointerId !== sc.id) return;
      if (!sc.moved && Math.abs(e.clientX - sc.x0) > 5) {
        sc.moved = true;
        begin(e.clientX);
      } else if (sc.moved) dispatch({ type: "scrubMove", t: timeFromX(e.clientX) });
    },
    onPointerUp: (e: ReactPointerEvent<HTMLElement>) => end(e, false),
    onPointerCancel: (e: ReactPointerEvent<HTMLElement>) => end(e, true),
  };
}
