import { G } from "../../lib/geometry";
import { cut, STAMP } from "../shape";
import type { MotifBuilder } from "../types";

/** Vibeman: a boxy robot foreman with antenna and grille, in front of a big disc. */
export const robot: MotifBuilder = () => [
  cut(G.circ(250, 245, 205), "D", STAMP),
  cut(G.poly([[92, 160], [18, 250], [92, 340], [122, 316], [66, 250], [122, 184]]), "K"),
  cut(G.poly([[408, 160], [482, 250], [408, 340], [378, 316], [434, 250], [378, 184]]), "K"),
  cut(G.bar(250, 128, 250, 62, 12), "K"),
  cut(G.circ(250, 56, 20), "H", STAMP),
  cut(G.rect(126, 186, 30, 78), "K"),
  cut(G.rect(344, 186, 30, 78), "K"),
  cut(G.rect(150, 126, 200, 196, -3), "W"),
  cut(G.rect(174, 158, 152, 78, -3), "K"),
  cut(G.circ(214, 197, 22), "H", STAMP),
  cut(G.circ(288, 193, 22), "H", STAMP),
  cut(G.circ(218, 199, 8), "K", STAMP),
  cut(G.circ(292, 195, 8), "K", STAMP),
  cut(G.rect(190, 256, 122, 36, -3), "K"),
  cut(G.rect(204, 262, 14, 24, -3), "W"),
  cut(G.rect(228, 261, 14, 24, -3), "W"),
  cut(G.rect(252, 260, 14, 24, -3), "W"),
  cut(G.rect(276, 259, 14, 24, -3), "W"),
  cut(G.rect(216, 320, 70, 26), "K"),
  cut(G.poly([[108, 500], [142, 352], [358, 352], [392, 500]]), "K"),
  cut(G.circ(226, 410, 13), "H", STAMP),
  cut(G.circ(268, 410, 13), "W", STAMP),
  cut(G.rect(212, 440, 78, 10), "D"),
];
