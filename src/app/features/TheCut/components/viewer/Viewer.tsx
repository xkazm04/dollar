"use client";

import { useRef, type RefObject } from "react";
import type { TrailerEdit } from "../../lib/edit";
import type { PlaybackStore, PlaybackView } from "../../playback/store";
import { useGrainTile } from "../../hooks/useGrainTile";
import shared from "../../shared.module.css";
import { Hud } from "./Hud";
import { Reader, ScreenshotFigure } from "./Reader";
import s from "./Viewer.module.css";

interface ViewerProps {
  edit: TrailerEdit;
  store: PlaybackStore;
  view: PlaybackView;
  /** Scene the reader shows (the last held one). */
  readerIdx: number;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  wrapRef: RefObject<HTMLDivElement | null>;
  /** A click on the picture: play/pause, or back to the trailer when held. */
  onPictureClick: () => void;
  onCloseReader: () => void;
  onHold: (index: number) => void;
  onPlayFromCard: () => void;
  onSkipIntro: () => void;
}

/** The program monitor: key-art canvas, film grain, HUD, reader (held state) and title-card actions. */
export function Viewer({
  edit,
  store,
  view,
  readerIdx,
  canvasRef,
  wrapRef,
  onPictureClick,
  onCloseReader,
  onHold,
  onPlayFromCard,
  onSkipIntro,
}: ViewerProps) {
  const grainRef = useRef<HTMLDivElement>(null);
  useGrainTile(grainRef);
  const held = view.mode === "hold";
  const atCard = (view.sceneIdx < 0 || view.sceneIdx >= edit.count) && view.mode !== "play" && !view.intro;
  const shotScene = readerIdx >= 0 ? edit.scenes[readerIdx] : null;

  return (
    <div className={s.mwrap} ref={wrapRef}>
      <section
        className={s.monitor}
        aria-label="Program monitor"
        data-hold={held ? "1" : "0"}
        onClick={(e) => {
          if ((e.target as Element).closest("button,a,[data-reader]")) return;
          onPictureClick();
        }}
      >
        <canvas ref={canvasRef} className={s.stage} aria-hidden="true" />
        <ScreenshotFigure scene={shotScene} />
        <div ref={grainRef} className={s.grain} aria-hidden="true" />
        <div className={s.vig} aria-hidden="true" />
        <Hud edit={edit} store={store} view={view} />
        <Reader edit={edit} index={readerIdx} onClose={onCloseReader} onJump={(j) => onHold(j)} />
        {atCard && (
          <div className={s.cardActions}>
            <button type="button" className={`${shared.btn} ${shared.primary} ${shared.cardBtn}`} onClick={onPlayFromCard}>
              {view.atEnd ? "Replay trailer" : "Play trailer"}
            </button>
            <button type="button" className={`${shared.btn} ${shared.cardBtn}`} onClick={() => onHold(0)}>
              Hold scene 01
            </button>
          </div>
        )}
        {view.intro && (
          <button type="button" className={s.skip} onClick={onSkipIntro}>
            <span>Skip intro</span>
            <kbd>any key</kbd>
          </button>
        )}
      </section>
    </div>
  );
}
