"use client";

import Image from "next/image";
import { Fragment, useRef } from "react";
import { CREDITS_COPY } from "../../data/copy";
import { useRefit } from "../../hooks/useRefit";
import { fitCredits, fitTitle } from "../../lib/fit";
import { cx, splitTitleLines } from "../../lib/format";
import type { AppSceneModel, CSSVars, GoOptions } from "../../types";
import { ArrowUpRightIcon } from "../shared/icons";
import { Letters } from "../shared/Letters";
import shared from "../shared/shared.module.css";
import { FilmStrip } from "./FilmStrip";
import { SeeAlso } from "./SeeAlso";
import styles from "./Credits.module.css";

interface CreditsProps {
  scene: AppSceneModel;
  onGo: (index: number, options?: GoOptions) => void;
}

const rise = (d: string) => ({ "--d": d }) as CSSVars;

/** An app's details set as film credits: genre, title, logline, featuring, built with, status, see also. */
export function Credits({ scene, onGo }: CreditsProps) {
  const { project, stage, art } = scene;
  const live = project.status === "live";
  const creditsRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const badgeRef = useRef<HTMLSpanElement>(null);

  useRefit(() => {
    const credits = creditsRef.current;
    const title = titleRef.current;
    if (!credits || !title) return;
    fitCredits(credits, () => fitTitle(title, { kind: "app", box: credits, aside: badgeRef.current }));
  });

  const lines = splitTitleLines(project.name.toUpperCase());
  const lineStarts = lines.map((_, n) => lines.slice(0, n).reduce((sum, l) => sum + l.length, 0));

  return (
    <section className={styles.credits} ref={creditsRef} aria-label={`${project.name} details`}>
      <p className={cx(styles.genre, shared.rise)} style={rise(".12s")}>
        <span>
          A <b>{scene.categoryLabel}</b> {CREDITS_COPY.picture}
        </span>
        {live && <span className={cx(styles.flag, styles.flagLive)}>{`● ${CREDITS_COPY.nowShowing}`}</span>}
        {scene.featured && <span className={styles.flag}>{`★ ${CREDITS_COPY.featured}`}</span>}
      </p>

      <div>
        <div className={styles.titleRow}>
          <h1 className={styles.title} ref={titleRef} aria-label={project.name} data-scene-heading="" tabIndex={-1}>
            {lines.map((line, n) => (
              <span key={n} className={styles.line} data-fit-line="line">
                <Letters text={line} base={lineStarts[n]} />
              </span>
            ))}
          </h1>
          {art.logo && (
            <span className={styles.badge} ref={badgeRef}>
              <Image src={art.logo.src} width={art.logo.width} height={art.logo.height} alt={`${project.name} logo`} unoptimized />
            </span>
          )}
        </div>
        <span className={styles.slash} aria-hidden="true" />
      </div>

      <p className={cx(styles.logline, shared.rise)} style={rise(".34s")}>
        {project.description}
      </p>

      <div className={shared.rise} style={rise(".44s")}>
        <p className={shared.lbl}>{CREDITS_COPY.featuring}</p>
        <dl className={styles.feats}>
          {project.features.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.description}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={cx(styles.row2, shared.rise)} style={rise(".54s")}>
        <div>
          <p className={shared.lbl}>{CREDITS_COPY.builtWith}</p>
          <p className={styles.tech}>
            {scene.techLabels.map((label, n) => (
              <Fragment key={label}>
                <span>
                  {label}
                  {n < scene.techLabels.length - 1 && <i>&middot;</i>}
                </span>{" "}
              </Fragment>
            ))}
          </p>
        </div>
        <div>
          <p className={shared.lbl}>{CREDITS_COPY.status}</p>
          <p className={styles.stageName}>{stage.name}</p>
          <p className={styles.stageSub}>{live ? CREDITS_COPY.released : CREDITS_COPY.inTheCan(stage.pct)}</p>
          <FilmStrip pct={stage.pct} label={CREDITS_COPY.filmLabel(live, stage.pct)} />
        </div>
      </div>

      <div className={cx(styles.seeRow, shared.rise)} style={rise(".64s")}>
        {scene.related.length > 0 && <SeeAlso related={scene.related} onGo={onGo} />}
        {project.url && (
          <a className={styles.launch} href={project.url} target="_blank" rel="noopener noreferrer">
            {CREDITS_COPY.launch(project.name)} <ArrowUpRightIcon />
          </a>
        )}
      </div>
    </section>
  );
}
