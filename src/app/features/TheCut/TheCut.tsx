"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { LandingViewProps } from "@/components/landing/views";
import { CutList } from "./components/cutlist/CutList";
import { Header } from "./components/header/Header";
import { HoverCard, type HoverTarget } from "./components/timeline/HoverCard";
import { Timeline } from "./components/timeline/Timeline";
import { Transport } from "./components/transport/Transport";
import { Viewer } from "./components/viewer/Viewer";
import { fontVariables } from "./fonts";
import { useKeyboardShortcuts } from "./hooks/useKeyboardShortcuts";
import { PHONE_QUERY, REDUCED_MOTION_QUERY, useMediaQuery } from "./hooks/useMediaQuery";
import { useSound } from "./hooks/useSound";
import { useStageRenderer } from "./hooks/useStageRenderer";
import { EDIT, locate } from "./lib/edit";
import { computeFocus } from "./lib/focus";
import type { HoverHandlers } from "./lib/hover";
import { usePlayback } from "./playback/usePlayback";
import styles from "./TheCut.module.css";

/**
 * B/3 "The Cut": the portfolio as a film in the cutting room. A ~36 s trailer plays itself in a program monitor
 * above a non-linear-editor timeline (category tracks, clips with chapter keyframes, link arcs, playhead) and a
 * cut list. Hover a clip for its card; click a clip or row to hold that scene and read the app.
 */
export default function TheCut({ tabs }: LandingViewProps) {
  const edit = EDIT;
  const reduce = useMediaQuery(REDUCED_MOTION_QUERY);
  const phone = useMediaQuery(PHONE_QUERY);
  const { store, view, dispatch } = usePlayback(edit, reduce);
  const sound = useSound();

  const rootRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const keysButtonRef = useRef<HTMLButtonElement>(null);
  useStageRenderer({ store, edit, canvasRef, wrapRef, rootRef, phone, reduce });

  // Sound cues emitted by playback transitions.
  const { click } = sound;
  useEffect(() => {
    let seq = store.getState().cue.seq;
    return store.subscribe((s) => {
      if (s.cue.seq === seq) return;
      seq = s.cue.seq;
      click(s.cue.freq);
    });
  }, [store, click]);

  const [keysOpen, setKeysOpen] = useState(false);
  const [hoverIdx, setHoverIdx] = useState(-1);
  const [tip, setTip] = useState<HoverTarget | null>(null);

  const openLive = useCallback(() => {
    const s = store.getState();
    const k = s.mode === "hold" ? s.heldIdx : locate(edit, s.tm).i;
    const sc = edit.scenes[k];
    if (sc?.live && sc.project.url) window.open(sc.project.url, "_blank", "noopener");
  }, [store, edit]);

  const { keyboard, swallow } = useKeyboardShortcuts({
    store,
    sceneCount: edit.count,
    keysOpen,
    setKeysOpen,
    keysButtonRef,
    toggleSound: sound.toggle,
    openLive,
  });

  const hover = useMemo<HoverHandlers>(() => {
    const clear = (k: number) => {
      setHoverIdx((h) => (h === k ? -1 : h));
      setTip(null);
    };
    return {
      enter(k, el, pointerType) {
        if (pointerType === "touch") return;
        setHoverIdx(k);
        setTip({ index: k, anchor: el });
      },
      leave: clear,
      focus(k, el) {
        setHoverIdx(k);
        if (keyboard.current) setTip({ index: k, anchor: el });
      },
      blur: clear,
    };
  }, [keyboard]);

  const hold = useCallback(
    (index: number) => {
      setTip(null);
      dispatch({ type: "hold", index });
    },
    [dispatch],
  );

  // The reader keeps showing the last held scene while it fades out.
  const [readerIdx, setReaderIdx] = useState(-1);
  if (view.heldIdx >= 0 && view.heldIdx !== readerIdx) setReaderIdx(view.heldIdx);

  const held = view.mode === "hold";
  const focus = computeFocus(hoverIdx, held ? view.heldIdx : -1, view.sceneIdx, edit.count);

  return (
    <div
      ref={rootRef}
      className={`${styles.root} ${fontVariables}`}
      data-mode={view.mode}
      data-intro={view.intro ? "1" : "0"}
      data-phone-held={phone && held ? "1" : "0"}
    >
      <a className={styles.skiplink} href="#cutlist">
        Skip to the cut list
      </a>
      <div className={styles.app}>
        <Header
          edit={edit}
          sceneIdx={view.sceneIdx}
          tabs={tabs}
          soundOn={sound.enabled}
          onToggleSound={sound.toggle}
          keysOpen={keysOpen}
          onToggleKeys={() => setKeysOpen((o) => !o)}
          keysButtonRef={keysButtonRef}
          onRestart={() => dispatch({ type: "restart" })}
          onSequence={() => {
            const mode = store.getState().mode;
            if (mode === "hold") dispatch({ type: "exitHold", to: "play" });
            else if (mode !== "play") dispatch({ type: "play" });
          }}
        />
        <Viewer
          edit={edit}
          store={store}
          view={view}
          readerIdx={readerIdx}
          canvasRef={canvasRef}
          wrapRef={wrapRef}
          onPictureClick={() => {
            if (swallow.current) return;
            dispatch(store.getState().mode === "hold" ? { type: "exitHold", to: "play" } : { type: "togglePlay" });
          }}
          onCloseReader={() => dispatch({ type: "exitHold", to: "play" })}
          onHold={hold}
          onPlayFromCard={() => dispatch({ type: "playFromCard" })}
          onSkipIntro={() => dispatch({ type: "skipIntro" })}
        />
        <Transport edit={edit} store={store} view={view} dispatch={dispatch} />
        <Timeline
          edit={edit}
          store={store}
          focus={focus}
          sceneIdx={view.sceneIdx}
          litChapters={view.litChapters}
          hover={hover}
          onHold={hold}
          onScrubStart={() => setTip(null)}
        />
        <CutList edit={edit} focus={focus} hover={hover} onHold={hold} />
      </div>
      <HoverCard edit={edit} target={tip} />
    </div>
  );
}
