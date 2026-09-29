import type { ReactNode } from "react";
import { SOCIAL_LINKS } from "@/components/landing/views";
import { CHROME_COPY } from "../../data/copy";
import { cx } from "../../lib/format";
import { LinkedInIcon, SpeakerIcon, XIcon } from "../shared/icons";
import styles from "./Header.module.css";

interface HeaderControlsProps {
  tabs: ReactNode;
  soundOn: boolean;
  onToggleSound: () => void;
}

const SOCIAL_ICONS: Record<(typeof SOCIAL_LINKS)[number]["id"], typeof XIcon> = {
  linkedin: LinkedInIcon,
  x: XIcon,
};

/** Top right: the landing view tabs, the sound toggle and social links, all as black paper labels. */
export function HeaderControls({ tabs, soundOn, onToggleSound }: HeaderControlsProps) {
  return (
    <div className={styles.ctl}>
      <div className={cx(styles.tag, styles.tabs)}>{tabs}</div>
      <button
        type="button"
        className={cx(styles.tag, styles.button, styles.sound)}
        aria-pressed={soundOn}
        aria-label={soundOn ? CHROME_COPY.soundOnAria : CHROME_COPY.soundOffAria}
        onClick={onToggleSound}
      >
        <SpeakerIcon on={soundOn} />
        <span className={styles.soundText}>{soundOn ? CHROME_COPY.soundOn : CHROME_COPY.soundOff}</span>
      </button>
      {SOCIAL_LINKS.map((link) => {
        const Icon = SOCIAL_ICONS[link.id];
        return (
          <a
            key={link.id}
            className={cx(styles.tag, styles.button)}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${link.label} profile`}
          >
            <Icon />
          </a>
        );
      })}
    </div>
  );
}
