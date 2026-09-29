import Image from "next/image";
import type { StillImage } from "../../data/sceneArt";
import styles from "./ProductionStill.module.css";

/** A real product screenshot, matted and taped over the motif, captioned as real. */
export function ProductionStill({ still }: { still: StillImage }) {
  return (
    <figure className={styles.still}>
      <span className={`${styles.tape} ${styles.tapeA}`} aria-hidden="true" />
      <span className={`${styles.tape} ${styles.tapeB}`} aria-hidden="true" />
      <div className={styles.mat}>
        <Image src={still.src} width={still.width} height={still.height} alt={still.alt} sizes="(max-width: 700px) 92vw, 400px" />
        <figcaption>
          <span>{still.label}</span>
          <span>{still.credit}</span>
        </figcaption>
      </div>
    </figure>
  );
}
