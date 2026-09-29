"use client";

import { useEffect, useRef } from "react";
import { CHROME_COPY } from "../../data/copy";
import { INTRO_TONE } from "../../data/sceneArt";
import type { IntroExit, IntroPhase } from "../../hooks/useIntro";
import { toneVars } from "../../lib/color";
import type { CSSVars } from "../../types";
import { TitleScene } from "../scenes/TitleScene";
import sceneStyles from "../scenes/scene.module.css";
import styles from "./Intro.module.css";

const STRIPS = 5;
const SLICE_MS = 520;
const SLICE_STAGGER_MS = 55;
const FADE_MS = 220;
const FADE_REDUCED_MS = 700;

interface IntroBar {
  delay: string;
  origin: string;
  style: CSSVars;
}

/** The four bars that slice into the black frame before the title assembles. */
const BARS: IntroBar[] = [
  {
    delay: ".08s",
    origin: "100%",
    style: { right: 0, top: "17%", width: "58%", height: "2.4vh", background: "#f6eedb", clipPath: "polygon(0 30%,4% 0,100% 0,100% 100%,2% 100%,5% 60%)" },
  },
  {
    delay: ".22s",
    origin: "0%",
    style: { left: 0, top: "75%", width: "74%", height: "7vh", background: "#f6eedb", clipPath: "polygon(0 0,97% 6%,100% 40%,96% 58%,99% 100%,0 100%)" },
  },
  {
    delay: ".34s",
    origin: "100%",
    style: { right: 0, top: "88%", width: "88%", height: "1.3vh", background: "#d2451f", clipPath: "polygon(0 0,100% 0,100% 100%,3% 100%)" },
  },
  {
    delay: ".48s",
    origin: "100%",
    style: { right: "6%", top: "30%", width: "26%", height: "14vh", background: "#f2b632", clipPath: "polygon(3% 0,100% 8%,97% 100%,0 90%)" },
  },
];

interface IntroProps {
  phase: IntroPhase;
  exit: IntroExit;
  reduced: boolean;
  onSkip: () => void;
  onDone: () => void;
}

const noop = () => undefined;

/**
 * Black frame, white bars slice in, the red disc stamps down and DOLLAR / STORE drops in letter by
 * letter; then the frame is cut into five ribbons that fly off to reveal the title card beneath.
 * Each ribbon holds a full-frame copy of the card, offset so the copies line up seamlessly.
 */
export function Intro({ phase, exit, reduced, onSkip, onDone }: IntroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stripRefs = useRef<(HTMLDivElement | null)[]>([]);
  const onDoneRef = useRef(onDone);
  useEffect(() => {
    onDoneRef.current = onDone;
  });

  useEffect(() => {
    if (phase !== "leaving") return;
    let anims: Animation[] = [];
    let ms: number;
    if (exit === "fade") {
      ms = reduced ? FADE_REDUCED_MS : FADE_MS;
      const a = rootRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms, fill: "forwards" });
      if (a) anims = [a];
      ms += 20;
    } else {
      anims = stripRefs.current.flatMap((s, k) =>
        s
          ? [
              s.animate([{ transform: "translateX(0)" }, { transform: `translateX(${k % 2 ? 112 : -112}%)` }], {
                duration: SLICE_MS,
                delay: k * SLICE_STAGGER_MS,
                easing: "cubic-bezier(.65,0,.25,1)",
                fill: "forwards",
              }),
            ]
          : [],
      );
      ms = SLICE_MS + STRIPS * SLICE_STAGGER_MS + 60;
    }
    const timer = window.setTimeout(() => onDoneRef.current(), ms);
    return () => {
      window.clearTimeout(timer);
      anims.forEach((a) => a.cancel());
    };
  }, [phase, exit, reduced]);

  if (phase === "done") return null;

  return (
    <>
      <div className={styles.intro} ref={rootRef} aria-hidden="true">
        {Array.from({ length: STRIPS }, (_, k) => (
          <div
            key={k}
            className={styles.strip}
            ref={(el) => {
              stripRefs.current[k] = el;
            }}
            style={{ top: `${(k * 100) / STRIPS}%`, height: `calc(${100 / STRIPS}% + 1px)` }}
          >
            <div className={styles.stripIn} style={{ ...toneVars(INTRO_TONE), "--k": k, "--n": STRIPS } as CSSVars}>
              {BARS.map((bar, b) => (
                <div key={b} className={styles.ibar} style={{ ...bar.style, "--d": bar.delay, "--o": bar.origin } as CSSVars} />
              ))}
              <div className={sceneStyles.sceneBox}>
                <TitleScene variant="intro" tone={INTRO_TONE} boil={!reduced} onGo={noop} onRoll={noop} />
              </div>
            </div>
          </div>
        ))}
      </div>
      {phase === "playing" && (
        <button
          type="button"
          className={styles.skip}
          onClick={(e) => {
            e.stopPropagation();
            onSkip();
          }}
        >
          {CHROME_COPY.skipIntro} &rsaquo;
        </button>
      )}
    </>
  );
}
