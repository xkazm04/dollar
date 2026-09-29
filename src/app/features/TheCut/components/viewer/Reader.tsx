"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { techStackInfo } from "@/data/projects";
import { liftTo } from "../../lib/color";
import type { Scene, TrailerEdit } from "../../lib/edit";
import { pad } from "../../lib/timecode";
import shared from "../../shared.module.css";
import { AppMark } from "./AppMark";
import s from "./Reader.module.css";

interface ReaderProps {
  edit: TrailerEdit;
  /** Last held scene (kept rendered while the reader fades out), or -1 before anything was held. */
  index: number;
  onClose: () => void;
  onJump: (index: number) => void;
}

const cssVars = (v: Record<string, string | number>) => v as CSSProperties;

/** The held scene as a typeset reader: chapters, stack, linked clips, status and the way in. */
export function Reader({ edit, index, onClose, onJump }: ReaderProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.scrollTop = 0;
  }, [index]);
  const sc = index >= 0 ? edit.scenes[index] : null;
  return (
    <div ref={ref} className={s.reader} role="region" aria-live="polite" aria-label="Scene details" data-reader>
      {sc && (
        // Keyed so the staggered entrance replays for every newly held scene.
        <div className={s.content} key={index}>
          <ReaderContent edit={edit} sc={sc} onClose={onClose} onJump={onJump} />
        </div>
      )}
    </div>
  );
}

function ReaderContent({ edit, sc, onClose, onJump }: { edit: TrailerEdit; sc: Scene; onClose: () => void; onJump: (i: number) => void }) {
  const p = sc.project;
  const ac = sc.ui;
  const logo = sc.direction.logo;
  const host = (p.url ?? "").replace(/^https?:\/\//, "");
  const related = edit.related[sc.index] ?? [];
  return (
    <>
      <div className={s.top}>
        <span className={s.num}>
          SCENE {pad(sc.index + 1)} / {pad(edit.count)}
        </span>
        <span className={shared.chip}>
          <i className={shared.sw} style={{ background: liftTo(sc.category.color, 0.2) }} />
          {sc.category.label}
        </span>
        {sc.live ? (
          <span className={`${shared.chip} ${shared.live}`}>Now showing</span>
        ) : (
          <span className={`${shared.chip} ${shared.prod}`}>In production</span>
        )}
        {sc.featured && <span className={`${shared.chip} ${shared.feat}`}>★ Featured</span>}
        <button type="button" className={s.close} aria-label="Close details, back to the trailer" onClick={onClose}>
          Close ✕
        </button>
      </div>

      <div className={s.name}>
        <span className={`${s.mark} ${logo ? s.plate : ""}`} style={cssVars({ "--ac": ac })}>
          {logo ? <Image src={logo} alt="" width={60} height={63} unoptimized /> : <AppMark id={p.id} name={p.name} />}
        </span>
        <h2 tabIndex={-1}>{p.name}</h2>
      </div>

      <p className={s.desc}>{p.description}</p>

      <div className={s.grid}>
        <div className={s.sec} style={cssVars({ "--ac": ac })}>
          <h3>Chapters</h3>
          <ol className={s.chapters}>
            {p.features.slice(0, 3).map((f, j) => (
              <li key={f.label}>
                <span className={s.cn}>CH {pad(j + 1)}</span>
                <b>{f.label}</b>
                <span className={s.cd}>{f.description}</span>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <div className={s.sec}>
            <h3>Effects applied</h3>
            <div className={s.chips}>
              {p.techStack.map((key) => {
                const t = techStackInfo[key];
                return t ? (
                  <span key={key} className={s.tech}>
                    <i style={{ background: liftTo(t.color, 0.17) }} />
                    {t.label}
                  </span>
                ) : null;
              })}
            </div>
          </div>
          {related.length > 0 && (
            <div className={s.sec}>
              <h3>Linked clips</h3>
              <div className={s.links}>
                {related.map((j) => {
                  const o = edit.scenes[j];
                  return (
                    <button key={o.id} type="button" className={s.link} onClick={() => onJump(j)}>
                      <i className={s.sw} style={{ background: o.ui }} />
                      {o.project.name}
                      <small>{pad(j + 1)}</small>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className={s.act} style={cssVars({ "--ac": ac })}>
        {sc.live && p.url && (
          <a className={`${shared.btn} ${shared.primary}`} href={p.url} target="_blank" rel="noopener noreferrer">
            Open {p.name}
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M6 3h7v7l-2.4-2.4L4.9 13.3 2.7 11.1l5.7-5.7z" />
            </svg>
          </a>
        )}
        {sc.live ? (
          <div className={s.status}>
            <span className={`${shared.chip} ${shared.live}`}>LIVE</span>
            <span>Public · {host}</span>
          </div>
        ) : (
          <div className={s.status}>
            <b>{sc.progress}%</b>
            <span className={s.rbar} style={cssVars({ "--p": sc.progress })} role="img" aria-label={`${sc.progress} percent rendered`}>
              <i />
            </span>
            <span>
              In production
              <br />
              rendered
            </span>
          </div>
        )}
        <span className={s.esc}>
          <kbd>Esc</kbd> back to trailer
        </span>
      </div>
    </>
  );
}

/** The held scene's real product capture, pinned beside the reader. Only scenes with a screenshot get one. */
export function ScreenshotFigure({ scene }: { scene: Scene | null }) {
  const shot = scene?.direction.screenshot;
  return (
    <div className={`${s.shot} ${shot ? s.on : ""}`} aria-hidden={!shot}>
      {shot && scene && (
        <figure>
          <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="(max-width: 760px) 0px, 40vw" />
          <figcaption>
            <b>REAL SCREENSHOT</b>
            <span>{shot.caption}</span>
          </figcaption>
        </figure>
      )}
    </div>
  );
}
