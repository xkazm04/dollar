// Discrete playback state of the reel, as a pure reducer.
//
// `cur` is the scene the edit points at (timeline highlight, slate, URL); `shown` is the scene on
// stage. They differ while a bar wipe covers the frame: the stage swaps only once the bars have
// covered it, and if the user cut again meanwhile, the wipe runs again to catch up.
// Continuous reel time is not stored here (it changes every frame); see useTrailer.

export type WipePhase = "idle" | "cover" | "reveal";
export type CueKind = "cut" | "snip";

export interface WipeState {
  phase: WipePhase;
  /** 1 = forwards (bars travel right to left), -1 = backwards. */
  dir: 1 | -1;
  /** Scene whose colours the bars carry. */
  target: number;
  /** Increments per wipe so effects can key on it. */
  serial: number;
}

export interface TrailerState {
  cur: number;
  shown: number;
  playing: boolean;
  wipe: WipeState;
  /** Last edit event, for side effects such as sound. `id` 0 means nothing has happened yet. */
  cue: { id: number; kind: CueKind };
}

export type TrailerAction =
  | { type: "cut"; index: number; hard: boolean }
  | { type: "scrub"; index: number }
  | { type: "wipeCovered" }
  | { type: "wipeRevealed" }
  | { type: "setPlaying"; playing: boolean };

export const initialTrailerState: TrailerState = {
  cur: 0,
  shown: 0,
  playing: false,
  wipe: { phase: "idle", dir: 1, target: 0, serial: 0 },
  cue: { id: 0, kind: "cut" },
};

function startWipe(s: TrailerState, target: number, from: number): WipeState {
  return { phase: "cover", dir: target >= from ? 1 : -1, target, serial: s.wipe.serial + 1 };
}

export function trailerReducer(s: TrailerState, a: TrailerAction): TrailerState {
  switch (a.type) {
    case "cut": {
      const next: TrailerState = { ...s, cur: a.index, cue: { id: s.cue.id + 1, kind: "cut" } };
      if (a.hard) return { ...next, shown: a.index };
      // A wipe already running will pick up the new `cur` when it covers or finishes.
      if (s.wipe.phase !== "idle") return next;
      return { ...next, wipe: startWipe(s, a.index, s.cur) };
    }
    case "scrub":
      if (a.index === s.cur && a.index === s.shown) return s;
      return { ...s, cur: a.index, shown: a.index, cue: { id: s.cue.id + 1, kind: "snip" } };
    case "wipeCovered":
      return { ...s, shown: s.cur, wipe: { ...s.wipe, phase: "reveal" } };
    case "wipeRevealed":
      if (s.shown !== s.cur) {
        return { ...s, cue: { id: s.cue.id + 1, kind: "cut" }, wipe: startWipe(s, s.cur, s.shown) };
      }
      return { ...s, wipe: { ...s.wipe, phase: "idle" } };
    case "setPlaying":
      return s.playing === a.playing ? s : { ...s, playing: a.playing };
  }
}
