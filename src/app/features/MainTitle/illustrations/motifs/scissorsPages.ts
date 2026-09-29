import { G } from "../../lib/geometry";
import { cut, ring, STAMP } from "../shape";
import type { CutShape, MotifBuilder } from "../types";

/** Paper Craft: a stack of dog-eared pages with scissors cutting along a dotted line. */
export const scissorsPages: MotifBuilder = () => {
  const s: CutShape[] = [
    cut(G.rect(84, 122, 262, 334, -13), "D"),
    cut(G.rect(104, 102, 262, 334, -5), "H"),
    cut(G.poly([[132, 74], [354, 86], [392, 124], [378, 420], [118, 406]]), "W"),
    cut(G.poly([[354, 86], [392, 124], [350, 126]]), "K", STAMP),
  ];
  for (let i = 0; i < 5; i++) s.push(cut(G.rect(156, 138 + i * 34, i === 4 ? 120 : 180, 9, 3), "K"));
  for (let j = 0; j < 9; j++) {
    const t = j / 8;
    s.push(cut(G.rect(120 + t * 300 - 9, 440 - t * 250 - 3, 18, 6, -40), "K", STAMP));
  }
  s.push(cut(G.poly([[236, 300], [478, 168], [486, 182], [256, 322]]), "K"));
  s.push(cut(G.poly([[238, 320], [470, 400], [464, 414], [244, 340]]), "K"));
  s.push(cut(ring(196, 262, 44, 24), "K"));
  s.push(cut(ring(208, 372, 44, 24), "K"));
  s.push(cut(G.bar(226, 286, 246, 306, 20), "K"));
  s.push(cut(G.bar(232, 352, 250, 334, 20), "K"));
  s.push(cut(G.circ(248, 318, 8), "W", STAMP));
  return s;
};
