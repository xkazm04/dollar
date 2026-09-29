import { G } from "../../lib/geometry";
import { cut, STAMP } from "../shape";
import type { CutShape, MotifBuilder } from "../types";

/** Mouse of Cards: a three-storey house of playing cards with a mouse at its foot. */
export const houseOfCards: MotifBuilder = () => {
  const s: CutShape[] = [];
  const aFrame = (cx: number, base: number, h: number) => {
    const w = 58;
    const mid = base - h / 2;
    s.push(cut(G.rect(cx - w - 4, base - h, w, h, 16), "W"));
    s.push(cut(G.rect(cx + 4, base - h, w, h, -16), "W"));
    s.push(cut(G.poly([[cx - 40, mid - 10], [cx - 32, mid], [cx - 40, mid + 10], [cx - 48, mid]]), "D", STAMP));
    s.push(cut(G.poly([[cx + 36, mid - 10], [cx + 44, mid], [cx + 36, mid + 10], [cx + 28, mid]]), "K", STAMP));
  };
  s.push(cut(G.rect(20, 482, 460, 14), "K"));
  aFrame(96, 482, 96);
  aFrame(222, 482, 96);
  aFrame(348, 482, 96);
  s.push(cut(G.rect(50, 372, 176, 13, -1), "W"));
  s.push(cut(G.rect(240, 370, 176, 13, 1), "W"));
  aFrame(160, 372, 96);
  aFrame(290, 372, 96);
  s.push(cut(G.rect(116, 262, 214, 13, -1.5), "W"));
  aFrame(224, 262, 96);
  s.push(cut(G.ell(432, 452, 44, 28), "K"));
  s.push(cut(G.circ(398, 432, 22), "K", STAMP));
  s.push(cut(G.circ(408, 408, 14), "K", STAMP));
  s.push(cut(G.circ(408, 408, 7), "H", STAMP));
  s.push(cut(G.circ(388, 428, 3.5), "W", STAMP));
  s.push(cut(G.thick([[474, 462], [492, 440], [488, 408], [470, 392]], 6), "K"));
  return s;
};
