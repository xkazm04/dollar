"use client";

import { useEffect, useRef } from "react";
import { grainTexture, paperTexture } from "../../lib/textures";
import styles from "./TextureLayers.module.css";

/**
 * The film surface over the stage: paper stock (multiply), moving grain (overlay), exposure
 * flicker and a warm vignette. Textures are generated on canvas after mount (once per session).
 */
export function TextureLayers() {
  const paperRef = useRef<HTMLDivElement>(null);
  const grainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      if (paperRef.current) paperRef.current.style.backgroundImage = `url(${paperTexture()})`;
      if (grainRef.current) grainRef.current.style.backgroundImage = `url(${grainTexture()})`;
    } catch {
      /* canvas unavailable: the flat colour field still reads fine */
    }
  }, []);

  return (
    <>
      <div className={styles.paper} ref={paperRef} aria-hidden="true" />
      <div className={styles.grainWrap} aria-hidden="true">
        <div className={styles.grain} ref={grainRef} />
      </div>
      <div className={styles.flicker} aria-hidden="true" />
      <div className={styles.vignette} aria-hidden="true" />
    </>
  );
}
