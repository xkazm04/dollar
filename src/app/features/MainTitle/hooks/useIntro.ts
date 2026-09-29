"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * The intro plays on the first mount in a browser session only; when the user switches back to
 * this view it is skipped. Written only from an effect, so the server (which never runs effects)
 * always renders the intro and the first client render matches it.
 */
let introPlayedThisSession = false;

/** Intro hold before the frame is sliced away (ms). */
const HOLD_MS = 2350;
const HOLD_REDUCED_MS = 250;

export type IntroPhase = "playing" | "leaving" | "done";
/** `slice`: ribbons fly off (natural end). `fade`: skipped, or reduced motion. */
export type IntroExit = "slice" | "fade";

export interface IntroApi {
  phase: IntroPhase;
  exit: IntroExit;
  /** The user cut the intro short. */
  skipped: boolean;
  /** This mount started with the intro (so the title card beneath it starts settled). */
  playedOnMount: boolean;
  /** End the intro now (no-op unless it is playing). */
  finish: (skipped: boolean) => void;
  /** The exit animation has finished; unmount the overlay. */
  done: () => void;
}

export function useIntro(reduced: boolean): IntroApi {
  const [playedOnMount] = useState(() => !introPlayedThisSession);
  const [phase, setPhase] = useState<IntroPhase>(playedOnMount ? "playing" : "done");
  const [exit, setExit] = useState<IntroExit>("slice");
  const [skipped, setSkipped] = useState(false);
  const phaseRef = useRef(phase);
  const reducedRef = useRef(reduced);

  useEffect(() => {
    reducedRef.current = reduced;
  }, [reduced]);

  useEffect(() => {
    if (playedOnMount) introPlayedThisSession = true;
  }, [playedOnMount]);

  const finish = useCallback((wasSkipped: boolean) => {
    if (phaseRef.current !== "playing") return;
    phaseRef.current = "leaving";
    setExit(wasSkipped || reducedRef.current ? "fade" : "slice");
    setSkipped(wasSkipped);
    setPhase("leaving");
  }, []);

  const done = useCallback(() => {
    phaseRef.current = "done";
    setPhase("done");
  }, []);

  useEffect(() => {
    if (phase !== "playing") return;
    const id = window.setTimeout(() => finish(false), reduced ? HOLD_REDUCED_MS : HOLD_MS);
    return () => window.clearTimeout(id);
  }, [phase, reduced, finish]);

  return { phase, exit, skipped, playedOnMount, finish, done };
}
