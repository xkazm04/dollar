"use client";

import { useCallback, useEffect, useRef } from "react";
import type { LandingViewProps } from "@/components/landing/views";
import { Header } from "./components/header/Header";
import shared from "./components/shared/shared.module.css";
import { Stage } from "./components/stage/Stage";
import { Timeline } from "./components/timeline/Timeline";
import { Intro } from "./components/transitions/Intro";
import { Wipe } from "./components/transitions/Wipe";
import { REEL, SCENE_COUNT, SCENE_DURATION } from "./data/reel";
import { fontVariables } from "./fonts";
import { useIntro } from "./hooks/useIntro";
import { useKeyboardMap } from "./hooks/useKeyboardMap";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion";
import { readSceneHash, useSceneUrl } from "./hooks/useSceneUrl";
import { useCueSound, useSound } from "./hooks/useSound";
import { useTrailer } from "./hooks/useTrailer";
import { cx, pad2 } from "./lib/format";
import type { GoOptions } from "./types";
import styles from "./MainTitle.module.css";

/** How long after the intro ends a deep-linked scene (#hyper) is cut to. */
const DEEP_LINK_DELAY = { natural: 700, skipped: 60 } as const;

/**
 * "Main Title": the portfolio as a mid-century cut-paper title sequence. One full-screen scene per
 * app, details set as film credits, and an editing timeline that puts every app one click away.
 */
export default function MainTitle({ tabs }: LandingViewProps) {
  const reduced = usePrefersReducedMotion();
  const intro = useIntro(reduced);
  const trailer = useTrailer({ sceneCount: SCENE_COUNT, sceneDuration: SCENE_DURATION, reduced });
  const sound = useSound();
  const { state, cutTo } = trailer;
  const introPlaying = intro.phase === "playing";
  const stageRef = useRef<HTMLDivElement>(null);
  const focusTarget = useRef<number | null>(null);
  // undefined: hash not read yet; null: nothing (left) to honour.
  const deepLink = useRef<{ id: string | null | undefined; timer?: number }>({ id: undefined });

  useCueSound(state.cue, sound.play);

  // Read a shared deep link before the scene sync below rewrites the hash.
  useEffect(() => {
    const link = deepLink.current;
    if (link.id === undefined) link.id = readSceneHash();
    return () => window.clearTimeout(link.timer);
  }, []);

  useEffect(() => {
    const link = deepLink.current;
    if (introPlaying || !link.id) return;
    const id = link.id;
    link.id = null;
    const index = REEL.findIndex((s) => s.kind === "app" && s.project.id === id);
    if (index < 1) return;
    const delay = !intro.playedOnMount ? 0 : intro.skipped ? DEEP_LINK_DELAY.skipped : DEEP_LINK_DELAY.natural;
    link.timer = window.setTimeout(() => cutTo(index), delay);
  }, [introPlaying, intro.playedOnMount, intro.skipped, cutTo]);

  useSceneUrl(REEL[state.cur], !introPlaying);

  const go = useCallback(
    (index: number, options?: GoOptions) => {
      focusTarget.current = options?.focusHeading ? index : null;
      cutTo(index);
    },
    [cutTo],
  );

  // In-scene links move focus to the new scene's heading once it is on stage.
  useEffect(() => {
    if (focusTarget.current !== state.shown) return;
    focusTarget.current = null;
    stageRef.current?.querySelector<HTMLElement>("[data-scene-heading]")?.focus({ preventScroll: true });
  }, [state.shown]);

  useKeyboardMap({
    introPlaying,
    finishIntro: () => intro.finish(true),
    next: trailer.next,
    prev: trailer.prev,
    togglePlay: trailer.togglePlay,
    home: trailer.home,
    end: () => cutTo(SCENE_COUNT - 1),
    jump: (i) => cutTo(i),
  });

  const current = REEL[state.cur];

  return (
    <div
      className={cx(fontVariables, styles.root)}
      data-motion={reduced ? "reduced" : "full"}
      onPointerDownCapture={introPlaying ? () => intro.finish(true) : undefined}
    >
      <Stage
        scene={REEL[state.shown]}
        settled={intro.playedOnMount && state.cue.id === 0}
        boil={!reduced}
        onGo={go}
        onRoll={trailer.roll}
        stageRef={stageRef}
      />
      <Wipe wipe={state.wipe} tone={REEL[state.wipe.target].tone} onCovered={trailer.wipeCovered} onRevealed={trailer.wipeRevealed} />
      <Header
        scenes={REEL}
        cur={state.cur}
        visible={!introPlaying}
        tabs={tabs}
        soundOn={sound.on}
        onToggleSound={sound.toggle}
        onPrev={trailer.prev}
        onNext={trailer.next}
      />
      <Timeline
        scenes={REEL}
        cur={state.cur}
        playing={state.playing}
        visible={!introPlaying}
        reduced={reduced}
        timeRef={trailer.timeRef}
        sceneDuration={SCENE_DURATION}
        onGo={go}
        onPrev={trailer.prev}
        onNext={trailer.next}
        onTogglePlay={trailer.togglePlay}
        onScrubStart={trailer.beginScrub}
        onScrub={trailer.scrubTo}
        onScrubEnd={trailer.endScrub}
      />
      <Intro phase={intro.phase} exit={intro.exit} reduced={reduced} onSkip={() => intro.finish(true)} onDone={intro.done} />
      <p className={shared.sr} aria-live="polite">
        {`Scene ${pad2(current.index)} of ${pad2(SCENE_COUNT - 1)}: ${current.name}`}
      </p>
    </div>
  );
}
