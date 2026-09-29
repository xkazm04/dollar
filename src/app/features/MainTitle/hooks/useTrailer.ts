"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { initialTrailerState, trailerReducer, type TrailerAction, type TrailerState } from "./trailerReducer";

export interface CutOptions {
  /** Keep reel time where it is (the trailer clock crossed into this scene). */
  keepTime?: boolean;
  /** Re-run the cut even if the scene is already on stage. */
  force?: boolean;
  /** Swap instantly, without a wipe. */
  hard?: boolean;
}

export interface TrailerApi {
  state: TrailerState;
  /** Reel time in seconds. Mutable and read per frame (playhead, timecode); never triggers renders. */
  timeRef: RefObject<number>;
  cutTo: (index: number, options?: CutOptions) => void;
  next: () => void;
  prev: () => void;
  setPlaying: (playing: boolean) => void;
  togglePlay: () => void;
  /** "Roll the trailer": play from the first app when on the title card. */
  roll: () => void;
  /** Stop and cut back to the main title. */
  home: () => void;
  beginScrub: () => void;
  scrubTo: (time: number) => void;
  endScrub: () => void;
  wipeCovered: () => void;
  wipeRevealed: () => void;
}

interface UseTrailerOptions {
  sceneCount: number;
  sceneDuration: number;
  /** Reduced motion: every cut is a hard cut. */
  reduced: boolean;
}

/**
 * Playback of the reel: discrete state through `trailerReducer`, continuous time in a ref, and a
 * rAF clock that advances time while playing and cuts when it crosses a scene boundary.
 */
export function useTrailer({ sceneCount, sceneDuration, reduced }: UseTrailerOptions): TrailerApi {
  const [state, setState] = useState<TrailerState>(initialTrailerState);
  // Synchronous mirror so handlers fired in the same frame (clock, keys, pointer) see the latest state.
  const stateRef = useRef<TrailerState>(initialTrailerState);
  const timeRef = useRef(0);
  const draggingRef = useRef(false);
  const reducedRef = useRef(reduced);
  const total = sceneCount * sceneDuration;

  useEffect(() => {
    reducedRef.current = reduced;
  }, [reduced]);

  const apply = useCallback((action: TrailerAction) => {
    const next = trailerReducer(stateRef.current, action);
    if (next !== stateRef.current) {
      stateRef.current = next;
      setState(next);
    }
  }, []);

  const cutTo = useCallback(
    (index: number, o: CutOptions = {}) => {
      if (Number.isNaN(index)) return;
      const i = Math.max(0, Math.min(sceneCount - 1, Math.trunc(index)));
      const s = stateRef.current;
      if (i === s.cur && i === s.shown && !o.force) return;
      if (!o.keepTime) timeRef.current = i * sceneDuration;
      apply({ type: "cut", index: i, hard: reducedRef.current || !!o.hard });
    },
    [apply, sceneCount, sceneDuration],
  );

  const setPlaying = useCallback(
    (playing: boolean) => {
      if (playing && timeRef.current >= total - 0.05) timeRef.current = 0;
      apply({ type: "setPlaying", playing });
    },
    [apply, total],
  );

  // The clock runs only while playing.
  useEffect(() => {
    if (!state.playing) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      if (!draggingRef.current) {
        const t = timeRef.current + Math.min(0.1, (now - last) / 1000);
        if (t >= total) {
          timeRef.current = 0;
          apply({ type: "setPlaying", playing: false });
          cutTo(0, { force: true });
          return;
        }
        timeRef.current = t;
        const idx = Math.floor(t / sceneDuration);
        if (idx !== stateRef.current.cur) cutTo(idx, { keepTime: true });
      }
      last = now;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [state.playing, apply, cutTo, total, sceneDuration]);

  return useMemo<TrailerApi>(
    () => ({
      state,
      timeRef,
      cutTo,
      next: () => cutTo(stateRef.current.cur + 1),
      prev: () => cutTo(stateRef.current.cur - 1),
      setPlaying,
      togglePlay: () => setPlaying(!stateRef.current.playing),
      roll: () => {
        const atTitle = stateRef.current.cur === 0;
        setPlaying(true);
        // Park just before the first cut so the trailer opens on scene 1 straight away.
        if (atTitle) timeRef.current = sceneDuration - 0.01;
      },
      home: () => {
        setPlaying(false);
        cutTo(0);
      },
      beginScrub: () => {
        draggingRef.current = true;
      },
      scrubTo: (time: number) => {
        timeRef.current = time;
        apply({ type: "scrub", index: Math.min(sceneCount - 1, Math.floor(time / sceneDuration)) });
      },
      endScrub: () => {
        draggingRef.current = false;
      },
      wipeCovered: () => apply({ type: "wipeCovered" }),
      wipeRevealed: () => apply({ type: "wipeRevealed" }),
    }),
    [state, cutTo, setPlaying, apply, sceneCount, sceneDuration],
  );
}
