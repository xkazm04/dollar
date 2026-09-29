import { memo, useMemo } from "react";
import { roughPath } from "../lib/geometry";
import { INK, PAPER } from "../lib/color";
import { rng } from "../lib/random";
import { cx } from "../lib/format";
import type { CSSVars, Tone } from "../types";
import type { CutShape, PaperStock } from "./types";
import styles from "./CutPaper.module.css";

/** Edges re-cut three times per cycle: shapes "boil" on twos like hand-animated paper. */
const BOIL_DURATION = 0.375;

interface CutPaperProps {
  shapes: CutShape[];
  tone: Pick<Tone, "deep" | "hi">;
  /** Seed for edge jitter and entrance trajectories; same seed, same collage. */
  seed: number;
  /** Seconds before the first piece lands. */
  delay: number;
  /** Animate the re-cutting edges (off for reduced motion). */
  boil: boolean;
  className?: string;
}

interface PieceModel {
  d: string;
  boilValues: string;
  boilBegin: string;
  fill: string;
  evenOdd: boolean;
  style: CSSVars;
}

function buildPieces(shapes: CutShape[], tone: Pick<Tone, "deep" | "hi">, seedBase: number, delay0: number): PieceModel[] {
  const palette: Record<PaperStock, string> = { K: INK, W: PAPER, D: tone.deep, H: tone.hi };
  const R = rng(seedBase * 7 + 3);
  return shapes.map((sh, i) => {
    const seed = seedBase + i * 131;
    const first = sh.subs[0];
    let size = 0;
    for (const p of first) size = Math.max(size, Math.abs(p[0] - first[0][0]), Math.abs(p[1] - first[0][1]));
    const rough = size < 40 ? 1 : size < 120 ? 1.8 : 2.6;
    const d0 = roughPath(sh.subs, rough, seed);

    let cx = 0;
    let cy = 0;
    for (const p of first) {
      cx += p[0];
      cy += p[1];
    }
    cx /= first.length;
    cy /= first.length;

    // Entrance: explicit offset, a stamp, or a fly-in from beyond the frame edge nearest the piece.
    let dx: number;
    let dy: number;
    let r: number;
    let s0 = 1;
    if (sh.options.from) {
      [dx, dy, r] = sh.options.from;
    } else if (sh.options.stamp) {
      dx = (R() - 0.5) * 30;
      dy = (R() - 0.5) * 30;
      r = (R() - 0.5) * 50;
      s0 = 1.9;
    } else {
      const ang = Math.atan2(cy - 250, cx - 250) + (R() - 0.5) * 1.2;
      const dist = 320 + R() * 160;
      dx = Math.cos(ang) * dist;
      dy = Math.sin(ang) * dist;
      r = (R() < 0.5 ? -1 : 1) * (18 + R() * 30);
    }

    const style: CSSVars = {
      "--dx": `${dx.toFixed(0)}px`,
      "--dy": `${dy.toFixed(0)}px`,
      "--r": `${r.toFixed(0)}deg`,
      "--s0": s0,
      "--d": `${(delay0 + Math.min(i * 0.03, 0.62)).toFixed(2)}s`,
    };
    if (sh.options.duration) style["--du"] = sh.options.duration;

    const d1 = roughPath(sh.subs, rough, seed + 17);
    const d2 = roughPath(sh.subs, rough, seed + 43);
    return {
      d: d0,
      boilValues: `${d0};${d1};${d2}`,
      boilBegin: `${(-(i % 3) * 0.125).toFixed(3)}s`,
      fill: palette[sh.stock],
      evenOdd: sh.subs.length > 1,
      style,
    };
  });
}

/** Renders a motif as torn/cut paper pieces that fly or stamp in, then keep boiling. */
function CutPaperImpl({ shapes, tone, seed, delay, boil, className }: CutPaperProps) {
  const pieces = useMemo(() => buildPieces(shapes, tone, seed, delay), [shapes, tone, seed, delay]);
  return (
    <svg className={cx(styles.motif, className)} viewBox="0 0 500 500" aria-hidden="true" focusable="false">
      {pieces.map((p, i) => (
        <path key={i} className={styles.cut} fill={p.fill} fillRule={p.evenOdd ? "evenodd" : undefined} style={p.style} d={p.d}>
          {boil && (
            <animate attributeName="d" values={p.boilValues} dur={`${BOIL_DURATION}s`} begin={p.boilBegin} calcMode="discrete" repeatCount="indefinite" />
          )}
        </path>
      ))}
    </svg>
  );
}

export const CutPaper = memo(CutPaperImpl);
