"use client";

import { useRef } from "react";
import { BRAND, TITLE_COPY } from "../../data/copy";
import { APP_SCENES } from "../../data/reel";
import { useRefit } from "../../hooks/useRefit";
import { CutPaper } from "../../illustrations/CutPaper";
import { getMotif } from "../../illustrations/registry";
import { fitTitle } from "../../lib/fit";
import { cx } from "../../lib/format";
import type { CSSVars, Tone } from "../../types";
import { Letters } from "../shared/Letters";
import shared from "../shared/shared.module.css";
import styles from "./TitleCard.module.css";

export type TitleCardVariant = "stage" | "intro";

/** Entrance timing: on stage it assembles quickly; in the intro it waits for the bars to slice in. */
const TIMING = {
  stage: { pre: ".2s", slab: ".35s", tag: ".45s", disc: 0.12 },
  intro: { pre: "1.45s", slab: "1.0s", tag: "1.65s", disc: 0.42 },
} as const;

interface TitleCardProps {
  variant: TitleCardVariant;
  tone: Tone;
  boil: boolean;
}

/** DOLLAR / STORE on a slab, with the stamped disc, pre-title and tagline. */
export function TitleCard({ variant, tone, boil }: TitleCardProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const t = TIMING[variant];
  const [w1 = "DOLLAR", ...rest] = BRAND.name.toUpperCase().split(" ");
  const w2 = rest.join(" ") || "STORE";

  useRefit(() => {
    if (titleRef.current && boxRef.current) fitTitle(titleRef.current, { kind: "brand", box: boxRef.current });
  });

  return (
    <div className={styles.tc} ref={boxRef}>
      <div className={styles.disc}>
        <CutPaper shapes={getMotif("titleDisc")} tone={tone} seed={77} delay={t.disc} boil={boil} />
      </div>
      <p className={cx(shared.rise, styles.pre)} style={{ "--d": t.pre } as CSSVars}>
        {TITLE_COPY.preTitle(APP_SCENES.length)}
      </p>
      <h1 className={styles.title} ref={titleRef} aria-label={BRAND.name} data-scene-heading="" tabIndex={-1}>
        <span className={styles.word} data-fit-line="word">
          <Letters text={w1} />
        </span>
        <span className={cx(styles.word, styles.word2)} data-fit-line="slab" style={{ "--sd": t.slab } as CSSVars}>
          <span className={styles.slab} />
          <span className={styles.slabText}>
            <Letters text={w2} base={w1.length + 3} />
          </span>
        </span>
      </h1>
      <p className={cx(shared.rise, styles.tag)} style={{ "--d": t.tag } as CSSVars}>
        {BRAND.tagline}
      </p>
    </div>
  );
}
