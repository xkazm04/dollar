import { useCallback, useEffect, useReducer, useRef } from "react";

/** Where the opening sequence is: leader countdown -> flash -> curtains gather -> marquee -> reels. */
export interface IntroState {
  /** leader number on screen (3, 2, 1) or 0 */
  count: number;
  leaderOn: boolean;
  /** increments to re-fire the white flash */
  flash: number;
  curtainsOpen: boolean;
  /** marquee bulbs and sign are on */
  lit: boolean;
  /** reels have left the centre for their places on the circle */
  dropped: boolean;
  /** control handed to the viewer */
  ready: boolean;
  /** true when the viewer skipped: everything snaps into place */
  skipped: boolean;
}

export interface IntroCues {
  tick: (big?: boolean) => void;
  thunk: () => void;
  whoosh: () => void;
}

const START: IntroState = { count: 3, leaderOn: true, flash: 0, curtainsOpen: false, lit: false, dropped: false, ready: false, skipped: false };
const DONE: IntroState = { count: 0, leaderOn: false, flash: 0, curtainsOpen: true, lit: true, dropped: true, ready: true, skipped: false };

type Action =
  | { type: "count"; n: number }
  | { type: "flash" }
  | { type: "open" }
  | { type: "lit" }
  | { type: "drop" }
  | { type: "ready" }
  | { type: "skip" };

function reducer(s: IntroState, a: Action): IntroState {
  if (s.ready) return s;
  switch (a.type) {
    case "count":
      return { ...s, count: a.n };
    case "flash":
      return { ...s, flash: s.flash + 1, leaderOn: false, count: 0 };
    case "open":
      return { ...s, curtainsOpen: true };
    case "lit":
      return { ...s, lit: true };
    case "drop":
      return { ...s, dropped: true };
    case "ready":
      return { ...s, ready: true, leaderOn: false };
    case "skip":
      return { ...DONE, flash: s.flash, skipped: true };
  }
}

// Beats of the opening, in ms from mount (control arrives at about 3.3 s).
const T0 = 260;
const BEATS: [number, Action | "cue-flash" | "cue-open"][] = [
  [T0, { type: "count", n: 3 }],
  [T0 + 520, { type: "count", n: 2 }],
  [T0 + 1040, { type: "count", n: 1 }],
  [T0 + 1560, "cue-flash"],
  [T0 + 1620, "cue-open"],
  [T0 + 1950, { type: "lit" }],
  [T0 + 2150, { type: "drop" }],
  [T0 + 3050, { type: "ready" }],
];

/**
 * Runs the opening once. When `play` is false (returning to the view) or motion is reduced,
 * the lobby is shown straight away.
 */
export function useIntroTimeline(play: boolean, reduced: boolean, cues: IntroCues) {
  const [state, dispatch] = useReducer(reducer, play ? START : DONE);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const cuesRef = useRef(cues);

  useEffect(() => {
    cuesRef.current = cues;
  }, [cues]);

  useEffect(() => {
    if (!play || reduced) return;
    const ids = BEATS.map(([at, beat]) =>
      setTimeout(() => {
        if (beat === "cue-flash") {
          dispatch({ type: "flash" });
          cuesRef.current.thunk();
        } else if (beat === "cue-open") {
          dispatch({ type: "open" });
          cuesRef.current.whoosh();
        } else {
          dispatch(beat);
          if (beat.type === "count") cuesRef.current.tick(true);
        }
      }, at),
    );
    timers.current = ids;
    return () => ids.forEach(clearTimeout);
  }, [play, reduced]);

  const skip = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    dispatch({ type: "skip" });
    cuesRef.current.whoosh();
  }, []);

  // Reduced motion: no countdown, no curtain move, the calm lobby at once.
  const intro = reduced && !state.ready ? { ...DONE, skipped: true } : state;
  return { intro, skip, played: play && !reduced };
}
