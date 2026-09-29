"use client";

import { useEffect, useRef } from "react";
import type { WipeState } from "../../hooks/trailerReducer";
import { INK, PAPER } from "../../lib/color";
import { rng } from "../../lib/random";
import type { Tone } from "../../types";
import styles from "./Wipe.module.css";

const BARS = 5;
const COVER_MS = 230;
const REVEAL_MS = 260;
const STAGGER_MS = 34;
const REVEAL_DELAY_MS = 30;

/** Each bar gets ragged (seeded) left and right edges, like strips torn from a sheet. */
const BAR_CLIPS = Array.from({ length: BARS }, (_, k) => {
  const R = rng(900 + k);
  const left = [`0% ${R() * 6}%`];
  for (let s = 1; s < 6; s++) left.push(`${(R() * 2.2).toFixed(1)}% ${s * 20}%`);
  left.push("0% 100%");
  const right: string[] = [];
  for (let s = 5; s >= 0; s--) right.push(`${(100 - R() * 2.2).toFixed(1)}% ${s * 20}%`);
  return `polygon(${[...left, "100% 100%", ...right].join(",")})`;
});

interface WipeProps {
  wipe: WipeState;
  /** Grade of the incoming scene; its colours ride on the bars. */
  tone: Tone;
  onCovered: () => void;
  onRevealed: () => void;
}

/**
 * Diagonal bar wipe between scenes: five coloured strips slide across to cover the frame, the
 * stage swaps underneath, then they slide on out the far side. Driven by the reducer's wipe
 * phase; the bars are animated with WAAPI and cancelled on unmount.
 */
export function Wipe({ wipe, tone, onCovered, onRevealed }: WipeProps) {
  const barRefs = useRef<(HTMLDivElement | null)[]>([]);
  const animsRef = useRef<Animation[]>([]);
  const callbacks = useRef({ onCovered, onRevealed });
  useEffect(() => {
    callbacks.current = { onCovered, onRevealed };
  });

  const colors = [INK, tone.field, PAPER, tone.deep, INK];
  const { phase, dir, serial } = wipe;

  useEffect(() => {
    if (phase === "idle") return;
    const bars = barRefs.current.filter((b): b is HTMLDivElement => b !== null);
    const from = dir > 0 ? 118 : -118;
    const previous = animsRef.current;
    let timer: number;

    if (phase === "cover") {
      animsRef.current = bars.map((b, k) =>
        b.animate([{ transform: `translateX(${from}%)` }, { transform: "translateX(0%)" }], {
          duration: COVER_MS,
          delay: k * STAGGER_MS,
          easing: "cubic-bezier(.75,0,.3,1)",
          fill: "forwards",
        }),
      );
      timer = window.setTimeout(() => callbacks.current.onCovered(), COVER_MS + (BARS - 1) * STAGGER_MS + 20);
    } else {
      // fill "both" holds each bar in place through its delay, so the cover animation can go.
      animsRef.current = bars.map((b, k) =>
        b.animate([{ transform: "translateX(0%)" }, { transform: `translateX(${-from}%)` }], {
          duration: REVEAL_MS,
          delay: REVEAL_DELAY_MS + k * STAGGER_MS,
          easing: "cubic-bezier(.6,0,.25,1)",
          fill: "both",
        }),
      );
      timer = window.setTimeout(() => callbacks.current.onRevealed(), REVEAL_MS + REVEAL_DELAY_MS + BARS * STAGGER_MS);
    }
    previous.forEach((a) => a.cancel());
    return () => window.clearTimeout(timer);
  }, [phase, dir, serial]);

  useEffect(
    () => () => {
      animsRef.current.forEach((a) => a.cancel());
      animsRef.current = [];
    },
    [],
  );

  return (
    <div className={styles.wipe} aria-hidden="true">
      <div className={styles.bars}>
        {BAR_CLIPS.map((clip, k) => (
          <div
            key={k}
            ref={(el) => {
              barRefs.current[k] = el;
            }}
            className={styles.bar}
            style={{ top: `${k * 20 - 1}%`, clipPath: clip, background: colors[k] }}
          />
        ))}
      </div>
    </div>
  );
}
