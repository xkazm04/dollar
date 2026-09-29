// Art direction per app: which cut-paper motif it gets, its colour grade and any real imagery.
//
// Adding an app: add it to `@/data/projects` (it appears on the reel automatically with the
// fallback disc and a grade derived from its accent colour), then give it an entry here.
// Adding an illustration: see ../illustrations/registry.ts.

import type { MotifId } from "../illustrations/registry";
import { INK as K, PAPER as W } from "../lib/color";
import type { Tone } from "../types";

export interface StillImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Left caption, e.g. "Production still". */
  label: string;
  /** Right caption. Must say whether the image is real. */
  credit: string;
}

export interface AppArt {
  motif: MotifId;
  /** Hand-tuned grade. Omit to derive one from the project's accent colour. */
  grade?: Tone;
  /** Round logo badge beside the title. */
  logo?: { src: string; width: number; height: number };
  /** A real product image, shown taped over the motif. */
  still?: StillImage;
}

/** Grade of the title card: mustard field, vermilion disc. */
export const TITLE_TONE: Tone = { field: "#f2b632", ink: K, deep: "#d2451f", hi: W };

/** Intro frame: black stock, cream type, the same vermilion disc. */
export const INTRO_TONE: Tone = { field: "#0b0907", ink: W, deep: "#d2451f", hi: W };

export const SCENE_ART: Record<string, AppArt> = {
  vibeman: {
    motif: "robot",
    grade: { field: "#5b2fd6", ink: W, deep: "#34168f", hi: "#c3b0ff" },
  },
  fa: {
    motif: "paperPlaneInvoice",
    grade: { field: "#10b981", ink: K, deep: "#07704f", hi: "#c9f5e2" },
  },
  hyper: {
    motif: "storyTree",
    grade: { field: "#f97316", ink: K, deep: "#b3440a", hi: "#ffd9b0" },
    logo: { src: "/logos/hyper.svg", width: 605, height: 634 },
    still: {
      src: "/grimoire.png",
      width: 668,
      height: 399,
      alt: "Real screenshot of Hyper: the Grimoire story-book interface",
      label: "Production still",
      credit: "Real screenshot · Hyper",
    },
  },
  nexus: {
    motif: "pulseDial",
    grade: { field: "#06b6d4", ink: K, deep: "#06728a", hi: "#cff5fb" },
  },
  sentinel: {
    motif: "record",
    grade: { field: "#ee4b2b", ink: K, deep: "#9e2414", hi: "#ffcdbf" },
  },
  "simple-crm": {
    motif: "stopwatchHandshake",
    grade: { field: "#3d3fc4", ink: W, deep: "#23247f", hi: "#b4b6ff" },
  },
  "pdf-toolkit": {
    motif: "scissorsPages",
    grade: { field: "#a6abb5", ink: K, deep: "#5d6471", hi: "#e6e8ec" },
  },
  newsletter: {
    motif: "envelope",
    grade: { field: "#0ea5e9", ink: K, deep: "#08679a", hi: "#d2effd" },
  },
  "social-scheduler": {
    motif: "houseOfCards",
    grade: { field: "#f2457a", ink: K, deep: "#9d1543", hi: "#ffd3e0" },
  },
  appointments: {
    motif: "calendarCheck",
    grade: { field: "#07694a", ink: W, deep: "#033f2c", hi: "#a3ebc9" },
  },
};

export const DEFAULT_ART: AppArt = { motif: "fallbackDisc" };
