import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { REELS, isLive, isVisible, progressOf, visibleReels, type ReelMode } from "../data/programme";
import type { BeamFx } from "./useBeamFx";
import type { ProjectorSound } from "./useProjectorSound";
import { useTimers } from "./useTimers";

/** What the last change was, so the reels can pick their transition (timing, easing, stagger). */
export type ReelMotion =
  | { kind: "select"; k: number }
  | { kind: "deselect" }
  | { kind: "mode"; projecting: boolean };

interface DirectorDeps {
  ready: boolean;
  compact: boolean;
  reduced: boolean;
  fx: BeamFx;
  sound: ProjectorSound;
  focusReel: (k: number) => void;
  viaKeyboard: RefObject<boolean>;
}

/**
 * The projectionist: owns which reel is projected, hovered and shown on the screen, and plays the
 * choreography between them (reel to the lens, lamp strike, screen develop, reel change).
 */
export function useCinemaDirector(deps: DirectorDeps) {
  const later = useTimers(deps.reduced);
  const [mode, setModeState] = useState<ReelMode>("all");
  const [sel, setSel] = useState(-1);
  const [hov, setHov] = useState(-1);
  /** reel whose content is on the screen (lags `sel` during a reel change) */
  const [shown, setShown] = useState(-1);
  const [screenOn, setScreenOn] = useState(false);
  const [swap, setSwap] = useState(false);
  const [lampOn, setLampOn] = useState(false);
  const [linksReady, setLinksReady] = useState(false);
  const [motion, setMotion] = useState<ReelMotion | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const depsRef = useRef(deps);
  useEffect(() => {
    depsRef.current = deps;
  });
  const selRef = useRef(-1);
  const modeRef = useRef<ReelMode>("all");
  /** the screen is on or on its way */
  const screenRef = useRef(false);
  /** bumps on every return to the lobby, invalidating pending opening beats */
  const openGen = useRef(0);

  const select = useCallback(
    (k: number) => {
      const d = depsRef.current;
      if (!d.ready || k === selRef.current || !isVisible(k, modeRef.current)) return;
      const p = REELS[k];
      selRef.current = k;
      setSel(k);
      setHov(-1);
      setLinksReady(false);
      setMotion({ kind: "select", k });
      setAnnouncement(`Now projecting ${p.name}. ${isLive(p) ? "Live." : `${progressOf(p)} percent complete.`}`);
      d.sound.thunk();

      if (d.compact) {
        screenRef.current = true;
        setShown(k);
        setScreenOn(true);
        return;
      }
      d.fx.fade("spot", 0, 700);
      const gen = openGen.current;
      if (!screenRef.current) {
        // first pick: the reel flies to the lens, the lamp strikes, the screen develops
        screenRef.current = true;
        later(560, () => {
          if (openGen.current !== gen) return;
          const dd = depsRef.current;
          setLampOn(true);
          dd.fx.kick(1);
          dd.fx.fade("beam", 1, 700);
          dd.sound.projector(true);
        });
        later(760, () => {
          if (openGen.current !== gen) return;
          setShown(selRef.current);
          setScreenOn(true);
        });
      } else {
        // reel change: the lamp surges, the frame blanks and the new picture develops
        d.fx.kick(0.8);
        setSwap(true);
        later(190, () => {
          if (selRef.current !== k) return;
          setShown(k);
          setSwap(false);
        });
      }
      later(1150, () => {
        if (selRef.current === k) setLinksReady(true);
      });
    },
    [later],
  );

  const deselect = useCallback(() => {
    if (selRef.current < 0) return;
    const was = selRef.current;
    const d = depsRef.current;
    selRef.current = -1;
    screenRef.current = false;
    openGen.current++;
    setSel(-1);
    setHov(-1);
    setScreenOn(false);
    setSwap(false);
    setLampOn(false);
    setLinksReady(false);
    setMotion({ kind: "deselect" });
    setAnnouncement("Back in the lobby.");
    d.fx.fade("beam", 0, 420);
    d.fx.fade("spot", 0.55, 900, 300);
    d.sound.projector(false);
    later(1300, () => {
      if (selRef.current < 0) setShown(-1);
    });
    if (d.viaKeyboard.current) {
      later(700, () => {
        if (selRef.current < 0) depsRef.current.focusReel(was);
      });
    }
  }, [later]);

  const setMode = useCallback(
    (m: ReelMode) => {
      if (modeRef.current === m) return;
      modeRef.current = m;
      setModeState(m);
      const s = selRef.current;
      if (s >= 0 && !isVisible(s, m)) deselect();
      else if (s >= 0) {
        setLinksReady(false);
        setMotion({ kind: "mode", projecting: true });
        later(1000, () => {
          if (selRef.current >= 0) setLinksReady(true);
        });
      } else setMotion({ kind: "mode", projecting: false });
      depsRef.current.sound.tick();
    },
    [deselect, later],
  );

  const step = useCallback(
    (dir: 1 | -1) => {
      const vis = visibleReels(modeRef.current);
      const pos = vis.indexOf(selRef.current);
      if (pos >= 0) select(vis[(pos + dir + vis.length) % vis.length]);
    },
    [select],
  );

  const hover = useCallback((k: number, viaFocus: boolean) => {
    const d = depsRef.current;
    if (!d.ready) return;
    setHov(k);
    if (selRef.current < 0 && !viaFocus) d.sound.tick();
  }, []);

  const unhover = useCallback((k: number) => setHov((h) => (h === k ? -1 : h)), []);

  return {
    mode,
    sel,
    hov,
    shown,
    screenOn,
    swap,
    lampOn,
    linksReady,
    motion,
    announcement,
    select,
    deselect,
    setMode,
    step,
    hover,
    unhover,
  };
}
