"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createSoundEngine, type SoundEngine } from "../lib/soundEngine";
import type { CueKind } from "./trailerReducer";

export interface SoundApi {
  on: boolean;
  toggle: () => void;
  play: (cue: CueKind) => void;
}

/** Owns the (lazily created) sound engine and closes its AudioContext on unmount. */
export function useSound(): SoundApi {
  const [on, setOn] = useState(false);
  const engineRef = useRef<SoundEngine | null>(null);

  const toggle = useCallback(() => {
    if (!engineRef.current) engineRef.current = createSoundEngine();
    const engine = engineRef.current;
    if (engine) setOn(engine.toggle());
  }, []);

  const play = useCallback((cue: CueKind) => {
    const engine = engineRef.current;
    if (!engine) return;
    if (cue === "snip") engine.snip();
    else engine.cut();
  }, []);

  useEffect(
    () => () => {
      engineRef.current?.dispose();
      engineRef.current = null;
    },
    [],
  );

  return useMemo(() => ({ on, toggle, play }), [on, toggle, play]);
}

/** Plays the sound for each new edit event (cuts and scrub snips). */
export function useCueSound(cue: { id: number; kind: CueKind }, play: SoundApi["play"]): void {
  useEffect(() => {
    if (cue.id > 0) play(cue.kind);
  }, [cue, play]);
}
