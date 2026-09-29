/**
 * Playback state machine for the trailer: a pure reducer over one state object. The only clock is the
 * `tick` action, dispatched once per animation frame by `usePlayback`.
 *
 *   play   the trailer runs (rate 1, or shuttle at +-2x/4x)
 *   pause  the playhead is parked (also while scrubbing)
 *   hold   one scene is held; the viewer becomes the reader for that app
 */
import { locate, TRANSITIONS, type Location, type TrailerEdit, type TransitionType } from "../lib/edit";

export type Mode = "play" | "pause" | "hold";

/** A cut performed by the user (hold / jump): composited from the frozen `from` frame to the new scene. */
export interface Jump {
  from: { i: number; t: number };
  type: TransitionType;
  p: number;
  dur: number;
}

export interface PlaybackState {
  mode: Mode;
  /** Trailer time in seconds. */
  tm: number;
  rate: number;
  heldIdx: number;
  /** Seconds the held scene has been playing (it eases to its settled frame and then drifts slowly). */
  heldT: number;
  /** 0..1 eased amount of "held" layout (key art slides left, reader fades in). */
  holdAmt: number;
  jump: Jump | null;
  intro: boolean;
  reduce: boolean;
  /** Scene index at the last tick (to cue a click on scene boundaries). */
  sceneIdx: number;
  /** Bumped on every user action; the renderer redraws on change even when nothing animates. */
  rev: number;
  /** Sound cue emitted by the last transition (frequency of a UI click), with a sequence number. */
  cue: { seq: number; freq: number };
}

export type PlaybackAction =
  | { type: "tick"; dt: number }
  | { type: "setReducedMotion"; reduce: boolean }
  | { type: "play" }
  | { type: "pause" }
  | { type: "togglePlay" }
  | { type: "exitHold"; to?: "play" | "pause" }
  | { type: "hold"; index: number; transition?: TransitionType }
  | { type: "seek"; t: number }
  | { type: "cutToScene"; index: number; settled: boolean }
  | { type: "stepClip"; dir: 1 | -1 }
  | { type: "stepFrame"; dir: 1 | -1 }
  | { type: "shuttle"; dir: 1 | -1 }
  | { type: "skipIntro" }
  | { type: "restart" }
  | { type: "playFromCard" }
  | { type: "goHome" }
  | { type: "goEnd" }
  | { type: "scrubBegin"; t: number }
  | { type: "scrubMove"; t: number }
  | { type: "scrubEnd"; resume: boolean };

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

export function initialPlaybackState(reduce = false, edit?: TrailerEdit): PlaybackState {
  return {
    mode: reduce ? "pause" : "play",
    tm: reduce ? Math.min(2.7, edit ? edit.titleSeconds - 0.8 : 2.7) : 0,
    rate: 1,
    heldIdx: -1,
    heldT: 0,
    holdAmt: 0,
    jump: null,
    intro: !reduce,
    reduce,
    sceneIdx: -2,
    rev: 0,
    cue: { seq: 0, freq: 0 },
  };
}

export function createPlaybackReducer(edit: TrailerEdit) {
  const { scenes, count: N, fps: FPS, titleSeconds: TITLE_S, totalSeconds: TOTAL_S } = edit;
  const endStartS = edit.endStart / FPS;

  const heldTime = (s: PlaybackState) => scenes[s.heldIdx].start / FPS + Math.min(s.heldT, scenes[s.heldIdx].settle);
  const cue = (s: PlaybackState, freq: number): PlaybackState => ({ ...s, cue: { seq: s.cue.seq + 1, freq } });
  const snapshot = (s: PlaybackState) => {
    if (s.mode === "hold") return { i: s.heldIdx, t: Math.min(s.heldT, scenes[s.heldIdx].settle) };
    const l = locate(edit, s.tm);
    return { i: l.i, t: l.t };
  };

  function skipIntro(s: PlaybackState): PlaybackState {
    if (!s.intro) return s;
    return { ...s, intro: false, tm: s.tm < TITLE_S + 0.25 ? TITLE_S + 0.25 : s.tm };
  }

  function exitHold(s: PlaybackState, to: "play" | "pause" = "play"): PlaybackState {
    if (s.mode !== "hold") return s;
    const next: PlaybackState = { ...s, tm: heldTime(s), heldIdx: -1, rate: 1, mode: to };
    return to !== "pause" ? cue(next, 900) : next;
  }

  function play(s: PlaybackState): PlaybackState {
    s = skipIntro(s);
    if (s.mode === "hold") s = { ...s, tm: heldTime(s), heldIdx: -1 };
    else if (s.tm >= TOTAL_S - 0.06) s = { ...s, tm: TITLE_S + 0.2 };
    return cue({ ...s, rate: 1, mode: "play" }, 900);
  }

  function pause(s: PlaybackState): PlaybackState {
    s = skipIntro(s);
    if (s.mode === "hold") return exitHold(s, "pause");
    return { ...s, rate: 1, mode: "pause" };
  }

  function hold(s: PlaybackState, k: number, type?: TransitionType): PlaybackState {
    if (k < 0 || k >= N) return s;
    s = skipIntro(s);
    if (s.mode === "hold" && s.heldIdx === k) return s;
    const from = snapshot(s);
    const wasHold = s.mode === "hold";
    const here = locate(edit, s.tm);
    const sameScene = !wasHold && here.i === k;
    const heldT = sameScene ? here.t : Math.min(scenes[k].settle * 0.55, 1.1);
    const jump: Jump | null =
      !sameScene && !s.reduce ? { from, type: type ?? (wasHold ? "match" : "iris"), p: 0, dur: 0.5 } : null;
    return cue({ ...s, heldIdx: k, heldT, jump, rate: 1, mode: "hold" }, 520 + k * 40);
  }

  function seek(s: PlaybackState, t: number, keepMode: "play" | "pause" = "pause"): PlaybackState {
    s = skipIntro(s);
    const tm = clamp(Math.round(t * FPS) / FPS, 0, TOTAL_S - 1 / FPS);
    if (s.mode === "hold") s = { ...s, heldIdx: -1, mode: keepMode };
    return { ...s, tm, jump: null };
  }

  function cutToScene(s: PlaybackState, k: number, settled: boolean): PlaybackState {
    const d = TRANSITIONS[scenes[k].transition].duration;
    const from = snapshot(s);
    if (s.mode === "hold") s = { ...s, heldIdx: -1, mode: "pause" };
    const tm = scenes[k].start / FPS + (settled ? scenes[k].settle : d + 0.001);
    const jump: Jump | null = s.reduce ? null : { from, type: "match", p: 0, dur: 0.4 };
    return cue({ ...s, tm, jump }, 700);
  }

  function stepClip(s: PlaybackState, dir: 1 | -1): PlaybackState {
    const cur = s.mode === "hold" ? s.heldIdx : locate(edit, s.tm).i;
    const next = cur < 0 ? (dir > 0 ? 0 : -1) : cur >= N ? (dir > 0 ? N : N - 1) : clamp(cur + dir, 0, N - 1);
    if (dir < 0 && cur === 0 && s.mode !== "hold") return seek(s, 0);
    if (next < 0) return seek(s, 0);
    if (next >= N) return seek(s, endStartS);
    if (s.mode === "hold") return hold(s, next, dir > 0 ? "whip" : "match");
    return cutToScene(s, next, s.mode !== "play");
  }

  function stepFrame(s: PlaybackState, d: 1 | -1): PlaybackState {
    if (s.mode === "hold") s = exitHold(s, "pause");
    else if (s.mode === "play") s = { ...s, mode: "pause" };
    return { ...s, tm: clamp(s.tm + d / FPS, 0, TOTAL_S - 1 / FPS) };
  }

  function shuttle(s: PlaybackState, dir: 1 | -1): PlaybackState {
    s = skipIntro(s);
    if (s.mode === "hold") s = exitHold(s, "play");
    if (s.mode !== "play") return { ...s, rate: dir, mode: "play" };
    const rate = Math.sign(s.rate) !== dir ? dir : Math.min(4, Math.abs(s.rate) * 2) * dir;
    return { ...s, rate };
  }

  function tick(s: PlaybackState, dt: number): PlaybackState {
    let { tm, rate, mode, intro, heldT, holdAmt, jump } = s;
    if (mode === "play") {
      tm += dt * rate;
      if (tm <= 0) {
        tm = 0;
        if (rate < 0) {
          rate = 1;
          mode = "pause";
        }
      }
      if (tm >= TOTAL_S - 1 / FPS) {
        tm = TOTAL_S - 1 / FPS;
        rate = 1;
        mode = "pause";
      }
      if (intro && tm >= TITLE_S + 0.05) intro = false;
    } else if (mode === "hold") {
      const sc = scenes[s.heldIdx];
      const sp = heldT < sc.settle - 0.5 ? 1.6 : heldT < sc.settle ? 1 : 0.16;
      heldT = s.reduce ? sc.settle : heldT + dt * sp;
    }
    const target = mode === "hold" ? 1 : 0;
    holdAmt = s.reduce ? target : holdAmt + (target - holdAmt) * (1 - Math.exp(-dt * 6.5));
    if (Math.abs(target - holdAmt) < 0.002) holdAmt = target;
    if (jump) {
      const p = jump.p + dt / jump.dur;
      jump = p >= 1 ? null : { ...jump, p, from: { ...jump.from, t: jump.from.t + dt } };
    }
    const sceneIdx = mode === "hold" ? s.heldIdx : locate(edit, tm).i;
    let next: PlaybackState = { ...s, tm, rate, mode, intro, heldT, holdAmt, jump, sceneIdx };
    if (mode !== s.mode) next = { ...next, rev: s.rev + 1 };
    if (sceneIdx !== s.sceneIdx && mode === "play" && !s.reduce && sceneIdx >= 0 && sceneIdx < N) {
      next = cue(next, 600 + sceneIdx * 55);
    }
    return next;
  }

  function reduceAction(s: PlaybackState, a: PlaybackAction): PlaybackState {
    switch (a.type) {
      case "tick":
        return tick(s, a.dt);
      case "setReducedMotion":
        if (a.reduce === s.reduce) return s;
        // Entering reduced motion before the trailer got anywhere: park on the settled title card instead.
        if (a.reduce && s.intro) return { ...initialPlaybackState(true, edit), cue: s.cue, rev: s.rev };
        return { ...s, reduce: a.reduce };
      case "play":
        return play(s);
      case "pause":
        return pause(s);
      case "togglePlay":
        return s.mode === "play" ? pause(s) : play(s);
      case "exitHold":
        return exitHold(s, a.to);
      case "hold":
        return hold(s, a.index, a.transition);
      case "seek":
        return seek(s, a.t);
      case "cutToScene":
        return cutToScene(s, a.index, a.settled);
      case "stepClip":
        return stepClip(s, a.dir);
      case "stepFrame":
        return stepFrame(s, a.dir);
      case "shuttle":
        return shuttle(s, a.dir);
      case "skipIntro":
        return skipIntro(s);
      case "restart": {
        const r = seek(skipIntro(s), 0);
        return { ...r, mode: "play", rate: 1 };
      }
      case "playFromCard": {
        const atEnd = s.tm >= TOTAL_S - 0.1 || locate(edit, s.tm).i >= N;
        return play(atEnd ? { ...s, tm: TITLE_S + 0.2 } : s);
      }
      case "goHome":
        return seek(exitHold(s, "pause"), 0);
      case "goEnd":
        return cutToScene(exitHold(s, "pause"), N - 1, true);
      case "scrubBegin": {
        let r = s;
        if (r.mode === "hold") r = exitHold(r, "pause");
        else if (r.mode === "play") r = { ...r, mode: "pause" };
        return seek(r, a.t);
      }
      case "scrubMove":
        return seek(s, a.t);
      case "scrubEnd":
        return a.resume && s.mode === "pause" && s.tm < TOTAL_S - 0.1 ? { ...s, mode: "play" } : s;
    }
  }

  return function playbackReducer(s: PlaybackState, a: PlaybackAction): PlaybackState {
    const next = reduceAction(s, a);
    return a.type === "tick" || next === s ? next : { ...next, rev: s.rev + 1 };
  };
}

/** Location the viewer should show for a state (a held scene overrides the trailer time). */
export function viewLocation(edit: TrailerEdit, s: PlaybackState): Location {
  return s.mode === "hold" ? { i: s.heldIdx, t: s.heldT, tr: null } : locate(edit, s.tm);
}

/** Time the playhead and timecode display: a held scene parks the playhead on its settled frame. */
export function shownTime(edit: TrailerEdit, s: PlaybackState): number {
  if (s.mode === "hold" && s.heldIdx >= 0) {
    const sc = edit.scenes[s.heldIdx];
    return sc.start / edit.fps + Math.min(s.heldT, sc.settle);
  }
  return s.tm;
}
