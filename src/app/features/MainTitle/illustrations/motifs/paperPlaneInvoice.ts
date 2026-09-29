import { G, type Point } from "../../lib/geometry";
import { cut, STAMP } from "../shape";
import type { CutShape, MotifBuilder } from "../types";

/** Bill Pilot: an invoice with a stamp, and a paper plane taking off with a dashed trail. */
export const paperPlaneInvoice: MotifBuilder = () => {
  const s: CutShape[] = [
    cut(G.rect(92, 98, 290, 380, 7), "D"),
    cut(G.rect(98, 78, 290, 392, -4), "W"),
    cut(G.rect(128, 108, 112, 34, -4), "K"),
    cut(G.rect(300, 104, 56, 56, -4), "D", STAMP),
  ];
  for (let i = 0; i < 5; i++) s.push(cut(G.rect(130 + i * -2.6, 176 + i * 38, i % 2 ? 160 : 222, 10, -4), "K"));
  s.push(cut(G.rect(128, 372, 236, 4, -4), "K"));
  s.push(cut(G.rect(256, 386, 108, 30, -4), "K"));
  const trail: Point[] = [[40, 470], [80, 430], [112, 386], [140, 340], [176, 300], [214, 268]];
  trail.forEach(([x, y], i) => s.push(cut(G.rect(x - 9, y - 4, 18, 8, -48 + i * 4), "K", STAMP)));
  s.push(cut(G.poly([[232, 262], [486, 120], [338, 262]]), "W"));
  s.push(cut(G.poly([[338, 262], [486, 120], [352, 330]]), "H"));
  s.push(cut(G.poly([[338, 262], [486, 120], [312, 302]]), "D"));
  return s;
};
