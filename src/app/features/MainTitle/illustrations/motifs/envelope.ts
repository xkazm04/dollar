import { G } from "../../lib/geometry";
import { cut, STAMP } from "../shape";
import type { MotifBuilder } from "../types";

/** Postmaniac: an open envelope with a letter rising out and notes flying off. */
export const envelope: MotifBuilder = () => [
  cut(G.poly([[80, 262], [250, 118], [420, 262]]), "D"),
  cut(G.rect(122, 168, 256, 190, -4), "W"),
  cut(G.rect(150, 200, 150, 9, -4), "K"),
  cut(G.rect(150, 226, 190, 7, -4), "K"),
  cut(G.rect(150, 248, 170, 7, -4), "K"),
  cut(G.rect(80, 262, 340, 208), "W"),
  cut(G.thick([[80, 470], [250, 352], [420, 470]], 8), "K"),
  cut(G.thick([[80, 262], [208, 366]], 6), "K"),
  cut(G.thick([[420, 262], [292, 366]], 6), "K"),
  cut(G.rect(346, 70, 76, 50, 18), "W"),
  cut(G.rect(356, 86, 48, 6, 18), "K"),
  cut(G.rect(420, 160, 58, 40, -12), "W"),
  cut(G.rect(428, 172, 38, 5, -12), "K"),
  cut(G.rect(282, 26, 54, 36, 30), "W"),
  cut(G.rect(290, 38, 34, 5, 30), "K"),
  cut(G.bar(304, 96, 340, 86, 5), "K"),
  cut(G.bar(372, 156, 408, 164, 5), "K"),
  cut(G.bar(420, 226, 452, 214, 5), "K"),
  cut(G.circ(92, 120, 26), "K", STAMP),
  cut(G.circ(92, 120, 12), "H", STAMP),
];
