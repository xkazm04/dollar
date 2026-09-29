import { G } from "../../lib/geometry";
import { cut, STAMP } from "../shape";
import type { MotifBuilder } from "../types";

/** The red disc behind DOLLAR STORE on the title card. */
export const titleDisc: MotifBuilder = () => [cut(G.circ(250, 250, 236), "D", STAMP)];

/** Placeholder for an app that has no motif yet: a stamped target. */
export const fallbackDisc: MotifBuilder = () => [cut(G.circ(250, 250, 180), "D", STAMP), cut(G.circ(250, 250, 90), "W", STAMP)];
