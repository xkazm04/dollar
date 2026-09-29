/**
 * A tiny external store around the playback reducer. React reads a coarse `PlaybackView` through
 * useSyncExternalStore (re-rendering only on discrete changes: mode, scene, chapter...), while per-frame
 * consumers (canvas, playhead, timecode) subscribe directly and write to the DOM through refs.
 */
import { locate, type TrailerEdit, type TransitionType } from "../lib/edit";
import {
  createPlaybackReducer,
  initialPlaybackState,
  type Mode,
  type PlaybackAction,
  type PlaybackState,
} from "./reducer";

export type PlaybackListener = (state: PlaybackState, action: PlaybackAction) => void;

/** What React components render from. Stable object identity until one of these fields changes. */
export interface PlaybackView {
  mode: Mode;
  rate: number;
  intro: boolean;
  reduce: boolean;
  heldIdx: number;
  /** -1 main title, 0..N-1 scene, N end card. */
  sceneIdx: number;
  /** Chapter markers lit on the current clip (0..3). */
  litChapters: number;
  /** Transition cutting in right now while playing (drives the HUD "CUT:" note). */
  transition: TransitionType | null;
  atEnd: boolean;
}

export interface PlaybackStore {
  getState(): PlaybackState;
  dispatch(action: PlaybackAction): void;
  subscribe(listener: PlaybackListener): () => void;
  getView(): PlaybackView;
  subscribeView(onChange: () => void): () => void;
}

export function computeView(edit: TrailerEdit, s: PlaybackState): PlaybackView {
  const loc = s.mode === "hold" ? null : locate(edit, s.tm);
  const sceneIdx = s.mode === "hold" ? s.heldIdx : (loc as NonNullable<typeof loc>).i;
  let litChapters = 0;
  if (s.mode === "hold") litChapters = edit.chapterTimes.length;
  else if (loc && loc.i >= 0 && loc.i < edit.count) litChapters = edit.chapterTimes.filter((c) => loc.t >= c).length;
  return {
    mode: s.mode,
    rate: s.rate,
    intro: s.intro,
    reduce: s.reduce,
    heldIdx: s.heldIdx,
    sceneIdx,
    litChapters,
    transition: s.mode === "play" && loc?.tr ? loc.tr.type : null,
    atEnd: s.tm >= edit.totalSeconds - 0.1,
  };
}

const viewKey = (v: PlaybackView) =>
  `${v.mode}|${v.rate}|${v.intro}|${v.reduce}|${v.heldIdx}|${v.sceneIdx}|${v.litChapters}|${v.transition}|${v.atEnd}`;

export function createPlaybackStore(edit: TrailerEdit, initial: PlaybackState = initialPlaybackState(false, edit)): PlaybackStore {
  const reducer = createPlaybackReducer(edit);
  let state = initial;
  let view = computeView(edit, state);
  let key = viewKey(view);
  const listeners = new Set<PlaybackListener>();
  const viewListeners = new Set<() => void>();

  return {
    getState: () => state,
    getView: () => view,
    dispatch(action) {
      const next = reducer(state, action);
      if (next === state) return;
      state = next;
      listeners.forEach((l) => l(state, action));
      const v = computeView(edit, state);
      const k = viewKey(v);
      if (k !== key) {
        key = k;
        view = v;
        viewListeners.forEach((l) => l());
      }
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    subscribeView(onChange) {
      viewListeners.add(onChange);
      return () => viewListeners.delete(onChange);
    },
  };
}
