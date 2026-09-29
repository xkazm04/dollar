export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const pad2 = (n: number) => String(n).padStart(2, "0");
/** Rounds to one decimal, keeping generated SVG compact and stable. */
export const r1 = (n: number) => Math.round(n * 10) / 10;

export type Ease = (t: number) => number;
export const ease = {
  inOut: ((t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)) as Ease,
  out: ((t) => 1 - Math.pow(1 - t, 3)) as Ease,
};

/** CSS equivalents of the easings above, for transitions driven by the same choreography. */
export const CSS_EASE = {
  inOut: "cubic-bezier(.65,0,.35,1)",
  out: "cubic-bezier(.33,1,.68,1)",
} as const;

/** Deterministic LCG, so generated art is identical on every render and on server and client. */
export function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
