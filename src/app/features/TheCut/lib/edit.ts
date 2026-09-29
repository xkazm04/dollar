/**
 * The trailer edit: which app plays when, for how long, on which track, cut in with which transition,
 * drawn with which key-art motif. Everything the components and the renderer need is derived here from
 * `@/data/projects`, so the edit can be re-cut without touching a component.
 *
 * To re-cut: change EDIT_TIMING, the `DIRECTION` table, or `orderScenes`.
 * To add a new key-art scene type: add a motif under `render/motifs/`, register it in `render/motifs/index.ts`
 * and reference its id from `DIRECTION`.
 */
import {
  categoryInfo,
  featuredProjects,
  projects as allProjects,
  type Project,
  type ProjectCategory,
} from "@/data/projects";
import { hexToRgb, liftTo, type RGB } from "./color";

export const FPS = 24;

/** Frame counts for the fixed parts of the edit. */
export const EDIT_TIMING = {
  titleFrames: 84,
  endFrames: 48,
  liveFrames: 96,
  devFrames: 72,
  /** Seconds into a scene at which each chapter lower third (one per feature) lands. */
  chapterTimes: [1.3, 1.75, 2.2] as const,
  /** Fraction of a scene after which its key art is considered "settled" (used when holding). */
  settleFraction: 0.72,
} as const;

export type TransitionType = "leak" | "whip" | "iris" | "glitch" | "dissolve" | "match";

export const TRANSITIONS: Record<TransitionType, { label: string; duration: number }> = {
  leak: { label: "Light leak", duration: 0.7 },
  whip: { label: "Whip pan", duration: 0.42 },
  iris: { label: "Iris", duration: 0.6 },
  glitch: { label: "Glitch cut", duration: 0.36 },
  dissolve: { label: "Dissolve", duration: 0.55 },
  match: { label: "Match cut", duration: 0.55 },
};

const TRANSITION_CYCLE: TransitionType[] = ["whip", "iris", "glitch", "dissolve", "leak", "match"];

/** Key-art motifs available to the renderer (see render/motifs). */
export type MotifId =
  | "branching"
  | "orbit"
  | "receipt"
  | "dial"
  | "waveform"
  | "network"
  | "paper"
  | "airmail"
  | "cards"
  | "calendar"
  | "generic";

/** How a scene's title types itself on. */
export type TitleStyle =
  | "rise"
  | "converge"
  | "scramble"
  | "tick"
  | "eq"
  | "link"
  | "slice"
  | "slide"
  | "flip"
  | "wipe";

/** A real product capture, shown inset and labelled "REAL SCREENSHOT". */
export interface Screenshot {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

/** Per-app direction: everything a director would decide about a scene. */
export interface SceneDirection {
  motif: MotifId;
  titleStyle: TitleStyle;
  transition?: TransitionType;
  /** "paper" renders a light scene (Paper Craft); "dark" is the default. */
  palette?: "dark" | "paper";
  logo?: string;
  screenshot?: Screenshot;
}

const DIRECTION: Record<string, SceneDirection> = {
  hyper: {
    motif: "branching",
    titleStyle: "rise",
    transition: "leak",
    logo: "/logos/hyper.svg",
    screenshot: { src: "/grimoire.png", width: 668, height: 399, alt: "Real screenshot of Hyper's story reader", caption: "Hyper · story reader" },
  },
  vibeman: { motif: "orbit", titleStyle: "converge", transition: "iris" },
  fa: { motif: "receipt", titleStyle: "scramble", transition: "glitch" },
  nexus: { motif: "dial", titleStyle: "tick", transition: "match" },
  sentinel: { motif: "waveform", titleStyle: "eq", transition: "whip" },
  "simple-crm": { motif: "network", titleStyle: "link", transition: "iris" },
  "pdf-toolkit": { motif: "paper", titleStyle: "slice", transition: "leak", palette: "paper" },
  newsletter: { motif: "airmail", titleStyle: "slide", transition: "whip" },
  "social-scheduler": { motif: "cards", titleStyle: "flip", transition: "whip" },
  appointments: { motif: "calendar", titleStyle: "wipe", transition: "dissolve" },
};

/** Timeline tracks are categories, in this order (V-numbers count up from the bottom). */
export const TRACK_ORDER: ProjectCategory[] = ["developer", "business", "creative", "productivity"];

/** Cold open with the live app(s), then the in-production apps build by readiness towards release. */
export function orderScenes(list: readonly Project[]): Project[] {
  const live = list.filter((p) => p.status === "live");
  const dev = list
    .map((p, ix) => ({ p, ix }))
    .filter((o) => o.p.status !== "live")
    .sort((a, b) => (a.p.progress ?? 0) - (b.p.progress ?? 0) || a.ix - b.ix)
    .map((o) => o.p);
  return [...live, ...dev];
}

export interface Track {
  index: number;
  key: ProjectCategory;
  label: string;
  /** "V4" ... "V1" */
  vLabel: string;
  color: string;
}

export interface Scene {
  index: number;
  project: Project;
  id: string;
  /** Frames */
  start: number;
  dur: number;
  end: number;
  /** Seconds after the scene start at which the art is settled. */
  settle: number;
  live: boolean;
  progress: number;
  /** Accent lifted for legibility on near-black, and its RGB. */
  ui: string;
  rgb: RGB;
  transition: TransitionType;
  category: { key: ProjectCategory; label: string; color: string };
  track: number;
  featured: boolean;
  direction: SceneDirection;
}

export interface Edge {
  a: number;
  b: number;
}

export interface TrailerEdit {
  fps: number;
  scenes: Scene[];
  count: number;
  tracks: Track[];
  edges: Edge[];
  /** related[k]: scene indices linked from scene k (its own `relatedProjects`). */
  related: number[][];
  /** Symmetric adjacency. */
  linked: boolean[][];
  titleFrames: number;
  titleSeconds: number;
  endStart: number;
  endFrames: number;
  totalFrames: number;
  totalSeconds: number;
  chapterTimes: readonly number[];
  liveCount: number;
}

export function buildEdit(list: readonly Project[] = allProjects): TrailerEdit {
  const ordered = orderScenes(list);
  const featuredIds = new Set(featuredProjects.map((p) => p.id));
  const used: ProjectCategory[] = [];
  ordered.forEach((p) => {
    if (!used.includes(p.category)) used.push(p.category);
  });
  const trackKeys = [...TRACK_ORDER.filter((c) => used.includes(c)), ...used.filter((c) => !TRACK_ORDER.includes(c))];
  const tracks: Track[] = trackKeys.map((key, index) => {
    const ci = categoryInfo[key] ?? { label: key, color: "#888888" };
    return { index, key, label: ci.label, color: ci.color, vLabel: "V" + (trackKeys.length - index) };
  });

  let f0 = EDIT_TIMING.titleFrames;
  const scenes: Scene[] = ordered.map((p, k) => {
    const live = p.status === "live";
    const dur = live ? EDIT_TIMING.liveFrames : EDIT_TIMING.devFrames;
    const ui = liftTo(p.accentColor || "#888888", 0.2);
    const ci = categoryInfo[p.category] ?? { label: p.category || "Other", color: "#888888" };
    const direction = DIRECTION[p.id] ?? { motif: "generic", titleStyle: "rise" };
    const scene: Scene = {
      index: k,
      project: p,
      id: p.id,
      start: f0,
      dur,
      end: f0 + dur,
      settle: (dur / FPS) * EDIT_TIMING.settleFraction,
      live,
      progress: live ? 100 : (p.progress ?? 0),
      ui,
      rgb: hexToRgb(ui),
      transition: direction.transition ?? TRANSITION_CYCLE[k % TRANSITION_CYCLE.length],
      category: { key: p.category, label: ci.label, color: ci.color },
      track: trackKeys.indexOf(p.category),
      featured: featuredIds.has(p.id),
      direction,
    };
    f0 += dur;
    return scene;
  });

  const idxOf = new Map(ordered.map((p, k) => [p.id, k]));
  const related = ordered.map((p) =>
    (p.relatedProjects ?? []).filter((id) => idxOf.has(id)).map((id) => idxOf.get(id) as number),
  );
  const linked = ordered.map(() => ordered.map(() => false));
  const edges: Edge[] = [];
  const seen = new Set<string>();
  related.forEach((arr, a) =>
    arr.forEach((b) => {
      linked[a][b] = true;
      linked[b][a] = true;
      const key = a < b ? `${a}-${b}` : `${b}-${a}`;
      if (!seen.has(key)) {
        seen.add(key);
        edges.push({ a, b });
      }
    }),
  );

  const endStart = f0;
  const totalFrames = f0 + EDIT_TIMING.endFrames;
  return {
    fps: FPS,
    scenes,
    count: scenes.length,
    tracks,
    edges,
    related,
    linked,
    titleFrames: EDIT_TIMING.titleFrames,
    titleSeconds: EDIT_TIMING.titleFrames / FPS,
    endStart,
    endFrames: EDIT_TIMING.endFrames,
    totalFrames,
    totalSeconds: totalFrames / FPS,
    chapterTimes: EDIT_TIMING.chapterTimes,
    liveCount: scenes.filter((s) => s.live).length,
  };
}

/** The edit the page plays. */
export const EDIT: TrailerEdit = buildEdit();

export interface Location {
  /** -1 main title, 0..count-1 a scene, count the end card. */
  i: number;
  /** Seconds into that segment. */
  t: number;
  /** Transition in progress into segment `i`, if any. */
  tr: { type: TransitionType; p: number; from: { i: number; t: number } } | null;
}

/** Where a trailer time falls in the edit. */
export function locate(edit: TrailerEdit, t: number): Location {
  const { scenes, count, fps } = edit;
  const fr = t * fps;
  let i: number;
  let lt: number;
  if (fr < edit.titleFrames) {
    i = -1;
    lt = t;
  } else if (fr >= edit.endStart) {
    i = count;
    lt = (fr - edit.endStart) / fps;
  } else {
    i = 0;
    for (let k = 0; k < count; k++) if (fr >= scenes[k].start) i = k;
    lt = (fr - scenes[i].start) / fps;
  }
  let tr: Location["tr"] = null;
  if (i >= 0) {
    const type: TransitionType = i === count ? "leak" : scenes[i].transition;
    const d = TRANSITIONS[type].duration;
    if (lt < d) {
      const pi = i - 1;
      tr = { type, p: lt / d, from: { i: pi, t: pi < 0 ? edit.titleSeconds + lt : scenes[pi].dur / fps + lt } };
    }
  }
  return { i, t: lt, tr };
}

export const sceneStartSeconds = (edit: TrailerEdit, k: number) => edit.scenes[k].start / edit.fps;
