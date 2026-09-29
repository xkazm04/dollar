import { G } from "../../lib/geometry";
import { cut, STAMP } from "../shape";
import type { CutShape, MotifBuilder } from "../types";

/** Meat Me: a wall calendar with one day blacked out and a big tick across it. */
export const calendarCheck: MotifBuilder = () => {
  const s: CutShape[] = [
    cut(G.rect(80, 100, 340, 366, -4), "D"),
    cut(G.rect(66, 84, 340, 366, -3), "W"),
    cut(G.rect(66, 84, 340, 66, -3), "K"),
    cut(G.rect(128, 62, 16, 46, -3), "H"),
    cut(G.rect(318, 52, 16, 46, -3), "H"),
  ];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 5; c++) {
      const booked = r === 2 && c === 3;
      s.push(cut(G.rect(92 + c * 62 + r * 3.2, 176 + r * 64 - c * 3.2, 48, 48, -3), booked ? "K" : "H", STAMP));
    }
  }
  s.push(cut(G.thick([[128, 304], [228, 398], [478, 112]], 46), "W"));
  s.push(cut(G.thick([[118, 292], [218, 386], [468, 100]], 40), "K", { duration: ".9s" }));
  return s;
};
