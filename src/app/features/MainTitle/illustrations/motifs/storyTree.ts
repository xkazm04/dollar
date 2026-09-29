import { G } from "../../lib/geometry";
import { cut, STAMP } from "../shape";
import type { MotifBuilder } from "../types";

/** Hyper: a story tree growing out of an open book, under a paper moon. */
export const storyTree: MotifBuilder = () => [
  cut(G.circ(410, 92, 52), "W", STAMP),
  cut(G.circ(106, 170, 50), "D"),
  cut(G.circ(172, 108, 60), "D"),
  cut(G.circ(262, 124, 54), "D"),
  cut(G.circ(304, 198, 42), "D"),
  cut(G.circ(80, 238, 38), "D"),
  cut(G.circ(226, 64, 34), "D"),
  cut(G.poly([[158, 430], [166, 336], [158, 286], [170, 240], [192, 240], [198, 288], [190, 336], [204, 430]]), "K"),
  cut(G.thick([[174, 262], [138, 220], [102, 178], [76, 150]], 15), "K"),
  cut(G.thick([[184, 248], [200, 196], [184, 140], [176, 92]], 13), "K"),
  cut(G.thick([[190, 270], [236, 226], [268, 170], [302, 130]], 12), "K"),
  cut(G.thick([[196, 302], [250, 282], [302, 214]], 9), "K"),
  cut(G.thick([[164, 304], [118, 288], [76, 246]], 8), "K"),
  cut(G.bar(138, 220, 114, 240, 6), "K"),
  cut(G.bar(236, 226, 268, 240, 6), "K"),
  cut(G.bar(198, 196, 230, 176, 6), "K"),
  cut(G.bar(184, 140, 212, 118, 5), "K"),
  cut(G.circ(92, 138, 12), "K", STAMP),
  cut(G.circ(308, 122, 11), "K", STAMP),
  cut(G.circ(174, 82, 12), "K", STAMP),
  cut(G.circ(66, 248, 10), "K", STAMP),
  cut(G.poly([[0, 424], [180, 472], [360, 424], [360, 456], [180, 500], [0, 456]]), "K"),
  cut(G.poly([[14, 418], [176, 454], [176, 376], [26, 344]]), "W"),
  cut(G.poly([[346, 418], [184, 454], [184, 376], [334, 344]]), "W"),
  cut(G.bar(44, 376, 150, 400, 5), "D"),
  cut(G.bar(42, 396, 150, 420, 5), "D"),
  cut(G.bar(40, 416, 120, 432, 5), "D"),
  cut(G.bar(208, 400, 314, 376, 5), "D"),
  cut(G.bar(210, 420, 316, 396, 5), "D"),
  cut(G.bar(170, 420, 128, 446, 7), "K"),
  cut(G.bar(192, 420, 238, 444, 7), "K"),
];
