import { Volume2, VolumeX } from "lucide-react";
import type { ReactNode } from "react";
import type { Project } from "@/data/projects";
import { SOCIAL_LINKS } from "@/components/landing/views";
import styles from "./Header.module.css";

interface HeaderProps {
  /** the projected app, or null in the lobby */
  project: Project | null;
  /** the shell's view switcher */
  tabs: ReactNode;
  /** hidden until the intro hands over control */
  intro: boolean;
  soundOn: boolean;
  onToggleSound: () => void;
  /** back to the lobby */
  onHome: () => void;
}

// Brand marks (Lucide has no X logo, and its LinkedIn glyph is outlined).
const SOCIAL_ICON: Record<(typeof SOCIAL_LINKS)[number]["id"], string> = {
  linkedin:
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  x: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
};

/** The Dollar Store mark: a seven-hole reel. */
function ReelLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="12" r="9.6" />
      <circle cx="12" cy="12" r="2.2" />
      <circle cx="12" cy="6.6" r="1.9" />
      <circle cx="16.7" cy="9.3" r="1.9" />
      <circle cx="16.7" cy="14.7" r="1.9" />
      <circle cx="12" cy="17.4" r="1.9" />
      <circle cx="7.3" cy="14.7" r="1.9" />
      <circle cx="7.3" cy="9.3" r="1.9" />
    </svg>
  );
}

export function Header({ project, tabs, intro, soundOn, onToggleSound, onHome }: HeaderProps) {
  return (
    <header className={`${styles.top} ${intro ? styles.intro : ""} ${project ? styles.projecting : ""}`}>
      <nav className={styles.crumbs} aria-label="Where you are">
        <button type="button" className={styles.brand} onClick={onHome} aria-label="Dollar Store, back to the programme">
          <ReelLogo />
          <span className={styles.brandName}>Dollar Store</span>
        </button>
        <span className={`${styles.sep} ${styles.hideCompact}`} aria-hidden="true">
          /
        </span>
        {project ? (
          <button type="button" className={styles.section} onClick={onHome}>
            Programme
          </button>
        ) : (
          <span className={styles.section} aria-current="page">
            Programme
          </span>
        )}
        {project && (
          <>
            <span className={styles.sep} aria-hidden="true">
              /
            </span>
            <span className={styles.app} key={project.id} aria-current="page">
              {project.name}
            </span>
          </>
        )}
      </nav>
      <div className={styles.tabs}>{tabs}</div>
      <div className={styles.tools}>
        {SOCIAL_LINKS.map((s) => (
          <a key={s.id} className={styles.ico} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`} title={s.label}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d={SOCIAL_ICON[s.id]} />
            </svg>
          </a>
        ))}
        <button
          type="button"
          className={styles.ico}
          aria-pressed={soundOn}
          aria-label={soundOn ? "Sound: on. Turn sound off" : "Sound: off. Turn sound on"}
          title="Projector sound"
          onClick={onToggleSound}
        >
          {soundOn ? <Volume2 strokeWidth={1.7} aria-hidden="true" /> : <VolumeX strokeWidth={1.7} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
