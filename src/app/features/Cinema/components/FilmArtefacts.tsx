import type { RefObject } from "react";
import styles from "../Cinema.module.css";

/** Grain, vignette and the occasional scratch over the whole picture. */
export function FilmArtefacts({ scratchRef }: { scratchRef: RefObject<HTMLDivElement | null> }) {
  return (
    <>
      <div className={styles.grain} aria-hidden="true" />
      <div className={styles.vignette} aria-hidden="true" />
      <div className={styles.scratch} ref={scratchRef} aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
    </>
  );
}
