/** Which clips / cut-list cells are emphasised: hovered, current, held, and the apps linked to the focus. */
export interface FocusState {
  /** Hovered or keyboard-focused clip/cell, -1 if none. */
  hover: number;
  /** Held scene, -1 unless holding. */
  held: number;
  /** Scene under the playhead (when not holding), -1 otherwise. */
  current: number;
  /** The scene whose links light up: hover > held > current. */
  focus: number;
  /** Dim everything unrelated (while hovering or holding). */
  dim: boolean;
}

export function computeFocus(hover: number, held: number, sceneIdx: number, count: number): FocusState {
  const current = held < 0 && sceneIdx >= 0 && sceneIdx < count ? sceneIdx : -1;
  const focus = hover >= 0 ? hover : held >= 0 ? held : current;
  return { hover, held, current, focus, dim: hover >= 0 || held >= 0 };
}

export type ItemEmphasis = { cur: boolean; held: boolean; hover: boolean; link: boolean };

export function emphasisOf(k: number, f: FocusState, linked: boolean[][]): ItemEmphasis {
  return {
    cur: k === f.current,
    held: k === f.held,
    hover: k === f.hover,
    link: f.focus >= 0 && k !== f.focus && linked[f.focus][k] && k !== f.held,
  };
}
