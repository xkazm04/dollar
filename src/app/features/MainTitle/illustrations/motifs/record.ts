import { G } from "../../lib/geometry";
import { cut, ring, STAMP } from "../shape";
import type { CutShape, MotifBuilder } from "../types";

const EQ_HEIGHTS = [40, 74, 52, 96, 62, 118, 84, 58, 104, 70, 46, 88, 60, 36, 52];

/** Aidio Gen: a vinyl record with tone arm over a rising equaliser. */
export const record: MotifBuilder = () => {
  const s: CutShape[] = [
    cut(G.circ(226, 222, 204), "K", STAMP),
    cut(ring(226, 222, 178, 173), "D"),
    cut(ring(226, 222, 150, 145), "D"),
    cut(ring(226, 222, 122, 117), "D"),
    cut(G.circ(226, 222, 72), "W", STAMP),
    cut(G.arc(226, 222, 72, 200, 340), "D"),
    cut(G.circ(226, 222, 9), "K", STAMP),
    cut(G.circ(452, 56, 28), "W", STAMP),
    cut(G.bar(452, 56, 336, 236, 15), "W"),
    cut(G.rect(314, 226, 44, 30, 32), "W"),
  ];
  EQ_HEIGHTS.forEach((h, i) => s.push(cut(G.rect(40 + i * 29, 492 - h, 19, h), i % 3 === 1 ? "K" : "W", { from: [0, 120, 0] })));
  return s;
};
