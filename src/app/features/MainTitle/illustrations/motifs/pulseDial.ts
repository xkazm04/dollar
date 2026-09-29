import { G } from "../../lib/geometry";
import { cut, ring, STAMP } from "../shape";
import type { CutShape, MotifBuilder } from "../types";

/** Time Pulse: a wall clock with a heartbeat line running through it. */
export const pulseDial: MotifBuilder = () => {
  const s: CutShape[] = [
    cut(G.circ(266, 264, 198), "D", STAMP),
    cut(G.circ(250, 250, 194), "W", STAMP),
    cut(G.arc(250, 250, 176, 0, 180), "H"),
    cut(ring(250, 250, 194, 176), "K"),
  ];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const r1 = 150;
    const r2 = i % 3 ? 164 : 170;
    s.push(
      cut(
        G.bar(250 + Math.cos(a) * r1, 250 + Math.sin(a) * r1, 250 + Math.cos(a) * r2, 250 + Math.sin(a) * r2, i % 3 ? 7 : 12),
        "K",
        STAMP,
      ),
    );
  }
  s.push(cut(G.bar(250, 250, 250, 112, 14), "K"));
  s.push(cut(G.bar(250, 250, 332, 198, 14), "K"));
  s.push(cut(G.circ(250, 250, 18), "K", STAMP));
  s.push(
    cut(
      G.thick(
        [[-10, 256], [132, 256], [160, 256], [184, 196], [210, 330], [238, 118], [266, 392], [290, 226], [306, 256], [510, 256]],
        15,
      ),
      "K",
      { duration: ".9s" },
    ),
  );
  s.push(cut(G.circ(238, 118, 9), "D", STAMP));
  return s;
};
