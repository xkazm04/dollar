// The motif library. To add an illustration: write a MotifBuilder in ./motifs, register it here,
// then point an app at it in data/sceneArt.ts.

import { calendarCheck } from "./motifs/calendarCheck";
import { fallbackDisc, titleDisc } from "./motifs/discs";
import { envelope } from "./motifs/envelope";
import { houseOfCards } from "./motifs/houseOfCards";
import { paperPlaneInvoice } from "./motifs/paperPlaneInvoice";
import { pulseDial } from "./motifs/pulseDial";
import { record } from "./motifs/record";
import { robot } from "./motifs/robot";
import { scissorsPages } from "./motifs/scissorsPages";
import { stopwatchHandshake } from "./motifs/stopwatchHandshake";
import { storyTree } from "./motifs/storyTree";
import type { CutShape, MotifBuilder } from "./types";

export const MOTIFS = {
  robot,
  paperPlaneInvoice,
  storyTree,
  pulseDial,
  record,
  stopwatchHandshake,
  scissorsPages,
  envelope,
  houseOfCards,
  calendarCheck,
  titleDisc,
  fallbackDisc,
} satisfies Record<string, MotifBuilder>;

export type MotifId = keyof typeof MOTIFS;

const cache = new Map<MotifId, CutShape[]>();

/** Builders are pure, so each motif is built once and shared by every render. */
export function getMotif(id: MotifId | undefined): CutShape[] {
  const key: MotifId = id && id in MOTIFS ? id : "fallbackDisc";
  let shapes = cache.get(key);
  if (!shapes) {
    shapes = MOTIFS[key]();
    cache.set(key, shapes);
  }
  return shapes;
}
