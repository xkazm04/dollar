import type { PlaybackView } from "./store";
import { pad } from "../lib/timecode";

/** The state chip text shared by the HUD and the transport. */
export function stateLabel(v: Pick<PlaybackView, "mode" | "rate" | "heldIdx">): string {
  if (v.mode === "hold") return `HELD · SCENE ${pad(v.heldIdx + 1)}`;
  if (v.mode === "pause") return "PAUSED";
  if (Math.abs(v.rate) !== 1) return `${v.rate < 0 ? "◀◀ " : "▶▶ "}${Math.abs(v.rate)}× SHUTTLE`;
  return "PLAYING TRAILER";
}
