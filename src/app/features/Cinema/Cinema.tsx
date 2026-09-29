"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { LandingViewProps } from "@/components/landing/views";
import { Controls } from "./components/Controls";
import { FilmArtefacts } from "./components/FilmArtefacts";
import { Header } from "./components/Header";
import { Flash, LampWarmup, Leader, SkipIntro } from "./components/Intro";
import { Marquee } from "./components/Marquee";
import { Orbit, type StageMotion } from "./components/Orbit";
import { ProjectionScreen } from "./components/screen/ProjectionScreen";
import { REELS, visibleReels } from "./data/programme";
import { cinemaFontVariables } from "./fonts";
import { useBeamFx, type BeamFxParams } from "./hooks/useBeamFx";
import { useCinemaDirector } from "./hooks/useCinemaDirector";
import { useCinemaKeyboard } from "./hooks/useCinemaKeyboard";
import { useCurtains } from "./hooks/useCurtains";
import { useFilmArtefacts } from "./hooks/useFilmArtefacts";
import { useIntroTimeline } from "./hooks/useIntroTimeline";
import { useOrbitMotion, type OrbitMotionState } from "./hooks/useOrbitMotion";
import { useProjectorSound } from "./hooks/useProjectorSound";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { useViewport } from "./hooks/useViewport";
import { hexToRgb, lift } from "./lib/color";
import { computeStageLayout, isCompactViewport, type Pt } from "./lib/geometry";
import { clamp } from "./lib/math";
import styles from "./Cinema.module.css";

/** The opening plays once per page session; switching back to Cinema goes straight to the lobby. */
let introPlayedThisSession = false;

const GOLD = "#e9b95c";

/**
 * Cinema: Dollar Store's ten apps as film reels in a picture house. A leader countdown on closed
 * velvet, curtains, a bulb marquee, reels on a circle joined by a film ring; picking one mounts it
 * on the projector and throws its details onto a film-strip screen.
 */
export default function Cinema({ tabs }: LandingViewProps) {
  const viewport = useViewport();
  const reduced = useReducedMotion();
  const [playIntro] = useState(() => !introPlayedThisSession);
  useEffect(() => {
    introPlayedThisSession = true;
  }, []);

  const sound = useProjectorSound();
  const { intro, skip, played } = useIntroTimeline(playIntro, reduced, sound);
  const compact = viewport ? isCompactViewport(viewport.w, viewport.h) : false;

  const stageRef = useRef<HTMLDivElement>(null);
  const curtainsRef = useRef<HTMLCanvasElement>(null);
  const fxRef = useRef<HTMLCanvasElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const filmRef = useRef<SVGSVGElement>(null);
  const scratchRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const reelButtons = useRef<(HTMLButtonElement | null)[]>([]);
  const reelBodies = useRef<(HTMLSpanElement | null)[]>([]);
  const viaKeyboard = useRef(false);
  const fxParams = useRef<BeamFxParams | null>(null);
  const orbitOffset = useRef<Pt>({ x: 0, y: 0 });
  const orbitState = useRef<OrbitMotionState>({ sel: -1, hot: -1, hidden: [], enabled: false, reduced: false });

  const fx = useBeamFx(fxRef, fxParams, orbitOffset);
  const focusReel = useCallback((k: number) => reelButtons.current[k]?.focus({ preventScroll: true }), []);
  const director = useCinemaDirector({ ready: intro.ready, compact, reduced, fx, sound, focusReel, viaKeyboard });
  const { mode, sel, hov, select, deselect } = director;

  const layout = useMemo(
    () => (viewport ? computeStageLayout({ w: viewport.w, h: viewport.h, mode, sel, holdAtCentre: !intro.dropped }) : null),
    [viewport, mode, sel, intro.dropped],
  );

  const skipIntro = useCallback(() => {
    if (!intro.ready) skip();
  }, [intro.ready, skip]);

  const moveFocus = useCallback(
    (dir: 1 | -1) => {
      const vis = visibleReels(mode);
      const active = document.activeElement as HTMLElement | null;
      const cur = active?.dataset.reel !== undefined ? Number(active.dataset.reel) : -1;
      const pos = vis.indexOf(cur);
      const next = vis[pos < 0 ? (dir > 0 ? 0 : vis.length - 1) : (pos + dir + vis.length) % vis.length];
      focusReel(next);
    },
    [mode, focusReel],
  );

  useCinemaKeyboard(
        {
      ready: intro.ready,
      hasSelection: sel >= 0,
      skipIntro,
      deselect,
      step: director.step,
      moveFocus,
      selectIndex: select,
      scrollArea: scrollRef,
    },
    viaKeyboard,
  );

  // imperative layers: curtains, light, orbit motion, film artefacts
  useCurtains(curtainsRef, {
    open: intro.curtainsOpen,
    animate: played && !intro.skipped,
    w: viewport?.w ?? 0,
    h: viewport?.h ?? 0,
    gathered: compact ? 10 : (layout?.curtain ?? 60),
  });
  useOrbitMotion({ parallax: ringRef, film: filmRef, bodies: reelBodies, state: orbitState, offset: orbitOffset });
  useFilmArtefacts(stageRef, scratchRef, reduced);

  const accent = sel >= 0 ? REELS[sel].accentColor : hov >= 0 ? REELS[hov].accentColor : GOLD;

  useEffect(() => {
    if (!layout) return;
    fxParams.current = {
      enabled: !compact,
      reduced,
      beamCone: layout.beam,
      spotCone: layout.spot,
      accent: hexToRgb(lift(sel >= 0 ? REELS[sel].accentColor : GOLD)).join(","),
      ambient: { x: layout.orbit.cx, y: layout.orbit.cy },
      projecting: sel >= 0,
    };
    orbitState.current = {
      sel,
      hot: hov,
      hidden: layout.reels.map((r) => r.opacity === 0),
      enabled: !compact,
      reduced,
    };
  });

  // the house spotlight comes up on the marquee once the viewer has control
  useEffect(() => {
    if (intro.ready) fx.fade("spot", 0.55, 1200);
  }, [intro.ready, fx]);

  const visible = visibleReels(mode);
  const pos = visible.indexOf(sel);
  const nav = sel >= 0 && pos >= 0 ? { prev: visible[(pos - 1 + visible.length) % visible.length], next: visible[(pos + 1) % visible.length] } : null;
  const motion: StageMotion = director.motion ?? (intro.skipped ? { kind: "skip" } : played ? { kind: "drop" } : { kind: "none" });
  const linksFrom = !intro.ready ? -1 : sel >= 0 ? (director.linksReady ? sel : -1) : hov;

  return (
    <div
      ref={stageRef}
      className={`${styles.stage} ${cinemaFontVariables}`}
      style={{ "--cw": `${(layout?.curtain ?? 60).toFixed(0)}px`, "--u": layout?.k ?? 1, "--acc": accent } as CSSProperties}
      onPointerDown={intro.ready ? undefined : skipIntro}
    >
      <div className={styles.hall}>
        <div className={styles.hallBg} />
        <canvas ref={fxRef} className={styles.fx} aria-hidden="true" />
        {layout && viewport && (
          <>
            <Orbit
              layout={layout}
              mode={mode}
              sel={sel}
              hov={hov}
              motion={motion}
              reduced={reduced}
              lampOn={director.lampOn}
              linksFrom={linksFrom}
              filmVisible={intro.dropped}
              onSelect={intro.ready ? select : skipIntro}
              onHover={director.hover}
              onUnhover={director.unhover}
              onBackground={deselect}
              ringRef={ringRef}
              filmRef={filmRef}
              reelButtons={reelButtons}
              reelBodies={reelBodies}
            >
              <Marquee
                cx={layout.marquee.cx}
                cy={layout.marquee.cy}
                width={compact ? clamp(viewport.w - 52, 250, 380) : layout.marquee.w}
                cta={layout.marquee.cta}
                lit={intro.lit}
                calm={!played || intro.skipped}
                off={!intro.lit || sel >= 0}
                featuring={intro.ready && sel < 0 ? hov : -1}
              />
            </Orbit>
            <ProjectionScreen
              shown={director.shown}
              on={director.screenOn}
              swap={director.swap}
              geom={layout.screen}
              k={layout.k}
              reduced={reduced}
              onClose={deselect}
              onGo={select}
              scrollRef={scrollRef}
            />
          </>
        )}
      </div>

      <canvas ref={curtainsRef} className={styles.curtains} aria-hidden="true" />

      <Header
        project={sel >= 0 ? REELS[sel] : null}
        tabs={tabs}
        intro={!intro.ready}
        soundOn={sound.on}
        onToggleSound={sound.toggle}
        onHome={intro.ready ? deselect : skipIntro}
      />
      {layout && <Controls intro={!intro.ready} nav={nav} mode={mode} onMode={director.setMode} onGo={select} />}

      {intro.leaderOn && <Leader count={intro.count} />}
      {played && !intro.ready && <LampWarmup />}
      {intro.flash > 0 && !intro.ready && <Flash key={intro.flash} />}

      <FilmArtefacts scratchRef={scratchRef} />
      {played && <SkipIntro gone={intro.ready} onSkip={skipIntro} />}
      <div className={styles.sr} aria-live="polite">
        {director.announcement}
      </div>
    </div>
  );
}
