/**
 * Key-art motif registry. A scene's `direction.motif` (lib/edit.ts) picks its renderer here.
 * To add a scene type: write a `Motif` in this folder, add its id to `MotifId` and register it below.
 */
import type { MotifId } from "../../lib/edit";
import { RG } from "../primitives";
import type { Motif } from "../types";
import { airmail } from "./airmail";
import { branching } from "./branching";
import { calendar } from "./calendar";
import { cards } from "./cards";
import { dial } from "./dial";
import { network } from "./network";
import { orbit } from "./orbit";
import { paper } from "./paper";
import { receipt } from "./receipt";
import { waveform } from "./waveform";

/** Fallback for apps without their own direction: concentric arcs in the accent. */
const generic: Motif = (x, t, L, sc) => {
  const c = sc.rgb;
  x.save();
  x.globalCompositeOperation = "lighter";
  x.lineWidth = 1.4;
  for (let k = 1; k < 6; k++) {
    x.strokeStyle = RG(c, 0.5 / k);
    x.beginPath();
    x.arc(L.cx, L.cy, L.u * k * 0.3, t * k * 0.2, t * k * 0.2 + Math.PI * 1.4);
    x.stroke();
  }
  x.restore();
};

export const MOTIFS: Record<MotifId, Motif> = {
  branching,
  orbit,
  receipt,
  dial,
  waveform,
  network,
  paper,
  airmail,
  cards,
  calendar,
  generic,
};
