import { G } from "../../lib/geometry";
import { cut, ring, STAMP } from "../shape";
import type { CutShape, MotifBuilder } from "../types";

/** Aj Kju: a stopwatch over two figures shaking hands on a deal. */
export const stopwatchHandshake: MotifBuilder = () => {
  const s: CutShape[] = [
    cut(G.circ(352, 146, 100), "W", STAMP),
    cut(G.arc(352, 146, 84, -90, 40), "H"),
    cut(ring(352, 146, 100, 86), "K"),
    cut(G.rect(338, 26, 28, 22), "K"),
    cut(G.rect(324, 16, 56, 14), "K"),
    cut(G.bar(432, 62, 452, 44, 12), "K"),
  ];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    s.push(cut(G.bar(352 + Math.cos(a) * 66, 146 + Math.sin(a) * 66, 352 + Math.cos(a) * 78, 146 + Math.sin(a) * 78, 7), "K", STAMP));
  }
  s.push(cut(G.bar(352, 146, 398, 84, 9), "K"));
  s.push(cut(G.circ(352, 146, 10), "K", STAMP));
  s.push(cut(G.circ(122, 262, 46), "W", STAMP));
  s.push(cut(G.poly([[30, 500], [44, 362], [88, 326], [156, 326], [198, 362], [212, 500]]), "W"));
  s.push(cut(G.rect(106, 326, 32, 40), "D"));
  s.push(cut(G.circ(336, 306, 46), "K", STAMP));
  s.push(cut(G.poly([[250, 500], [264, 404], [304, 370], [368, 370], [410, 404], [426, 500]]), "K"));
  s.push(cut(G.rect(320, 370, 32, 38), "D"));
  s.push(cut(G.bar(176, 402, 252, 440, 26), "W"));
  s.push(cut(G.bar(296, 420, 240, 446, 26), "K"));
  s.push(cut(G.rect(226, 424, 38, 30, -12), "H", STAMP));
  return s;
};
