import type { CSSProperties } from "react";

/** Staggered develop-in order of a screen section. */
export const reveal = (order: number) => ({ "--d": order }) as CSSProperties;
