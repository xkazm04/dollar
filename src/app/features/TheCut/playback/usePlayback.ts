"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { TrailerEdit } from "../lib/edit";
import type { PlaybackAction, PlaybackState } from "./reducer";
import { createPlaybackStore, type PlaybackListener, type PlaybackStore, type PlaybackView } from "./store";

export interface Playback {
  store: PlaybackStore;
  view: PlaybackView;
  dispatch: (action: PlaybackAction) => void;
}

/**
 * Owns the playback store and its single clock: one requestAnimationFrame loop dispatching `tick`.
 * Everything else (canvas, playhead, timecode, sound cues) subscribes to the store.
 */
export function usePlayback(edit: TrailerEdit, reduce: boolean): Playback {
  const [store] = useState(() => createPlaybackStore(edit));

  useEffect(() => {
    store.dispatch({ type: "setReducedMotion", reduce });
  }, [store, reduce]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.08, (now - last) / 1000);
      last = now;
      if (document.hidden) return;
      store.dispatch({ type: "tick", dt });
    };
    const onVisibility = () => {
      last = performance.now();
    };
    raf = requestAnimationFrame((t) => {
      last = t;
      frame(t);
    });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [store]);

  const view = useSyncExternalStore(store.subscribeView, store.getView, store.getView);
  return { store, view, dispatch: store.dispatch };
}

/** Subscribes a per-frame callback to the store (the callback is kept fresh through a ref). */
export function usePlaybackFrame(store: PlaybackStore, callback: PlaybackListener): void {
  const cb = useRef(callback);
  useEffect(() => {
    cb.current = callback;
  });
  useEffect(() => {
    const run = (s: PlaybackState, a: PlaybackAction) => cb.current(s, a);
    run(store.getState(), { type: "tick", dt: 0 });
    return store.subscribe(run);
  }, [store]);
}
