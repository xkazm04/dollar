"use client";

import type { ReactNode, RefObject } from "react";
import { BRAND } from "../../lib/brand";
import type { TrailerEdit } from "../../lib/edit";
import { pad } from "../../lib/timecode";
import { KeysOverlay } from "./KeysOverlay";
import { SocialLinks } from "./SocialLinks";
import s from "./Header.module.css";

interface HeaderProps {
  edit: TrailerEdit;
  /** Scene the viewer is on: -1 main title, N end card. */
  sceneIdx: number;
  tabs: ReactNode;
  soundOn: boolean;
  onToggleSound: () => void;
  keysOpen: boolean;
  onToggleKeys: () => void;
  keysButtonRef: RefObject<HTMLButtonElement | null>;
  /** Brand: restart the sequence from the top. */
  onRestart: () => void;
  /** "Sequence" crumb: back to the running trailer. */
  onSequence: () => void;
}

export function Header({
  edit,
  sceneIdx,
  tabs,
  soundOn,
  onToggleSound,
  keysOpen,
  onToggleKeys,
  keysButtonRef,
  onRestart,
  onSequence,
}: HeaderProps) {
  const scene = sceneIdx >= 0 && sceneIdx < edit.count ? edit.scenes[sceneIdx] : null;
  return (
    <header className={s.top} data-part="top">
      <a
        className={s.brand}
        href="#"
        aria-label={`${BRAND.name} - back to the start of the sequence`}
        onClick={(e) => {
          e.preventDefault();
          onRestart();
        }}
      >
        <span className={s.rec} aria-hidden="true" />
        <span className={s.brandName}>{BRAND.name.toUpperCase()}</span>
        <span className={s.brandTag}>{BRAND.tagline}</span>
      </a>

      <nav className={s.crumbs} aria-label="Where you are">
        <ol>
          <li>
            <button type="button" className={`${s.crumb} ${s.crumbButton}`} onClick={onSequence}>
              Sequence
            </button>
          </li>
          <li>
            <span className={s.crumb}>
              {scene ? (
                <>
                  <i className={s.sw} style={{ background: scene.ui }} />
                  {edit.tracks[scene.track].vLabel} {scene.category.label}
                </>
              ) : (
                "Titles"
              )}
            </span>
          </li>
          <li>
            <span className={`${s.crumb} ${s.cur}`} aria-current="location">
              {scene ? `${pad(sceneIdx + 1)} ${scene.project.name}` : sceneIdx < 0 ? "Main title" : "End card"}
            </span>
          </li>
        </ol>
      </nav>

      <div className={s.tabs}>{tabs}</div>

      <div className={s.tools} data-keys-zone>
        <button
          type="button"
          className={`${s.tbtn} ${s.soundBtn}`}
          aria-pressed={soundOn}
          title={soundOn ? "Sound is on. Click to mute." : "Sound is off. Toggle synth pad and clicks."}
          onClick={onToggleSound}
        >
          <span>SOUND</span>
          <b>{soundOn ? "ON" : "OFF"}</b>
        </button>
        <button
          ref={keysButtonRef}
          type="button"
          className={s.tbtn}
          aria-expanded={keysOpen}
          aria-controls="cut-keys"
          onClick={onToggleKeys}
        >
          <span>KEYS</span>
          <b>?</b>
        </button>
        <SocialLinks />
      </div>
      <KeysOverlay id="cut-keys" open={keysOpen} />
    </header>
  );
}
