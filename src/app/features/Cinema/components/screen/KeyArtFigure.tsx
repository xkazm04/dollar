import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Project } from "@/data/projects";
import { HYPER_SCREENSHOT, isLive, reelNo } from "../../data/programme";
import { ART_H, ART_W, keyArtContent } from "../../data/keyArt";
import styles from "./Screen.module.css";
import { reveal } from "./reveal";

interface KeyArtFigureProps {
  project: Project;
  index: number;
  reduced: boolean;
}

/** Hyper's real screenshot, or a clearly labelled stylised title card for apps still in production. */
export function KeyArtFigure({ project: p, index, reduced }: KeyArtFigureProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const real = isLive(p) && p.id === "hyper";

  // SMIL animations ignore the reduced-motion media query; hold them still explicitly.
  useEffect(() => {
    if (reduced) svgRef.current?.pauseAnimations();
    else svgRef.current?.unpauseAnimations();
  }, [reduced]);

  if (real) {
    return (
      <figure className={`${styles.art} ${styles.artReal} ${styles.rv}`} style={reveal(4)}>
        <Image
          src={HYPER_SCREENSHOT}
          alt={`Screenshot of the ${p.name} story reader: a book spread with text on the left and a woodcut landscape on the right`}
          fill
          sizes="(max-width: 860px) 100vw, 60vw"
        />
        <figcaption>Real screenshot</figcaption>
      </figure>
    );
  }
  return (
    <figure className={`${styles.art} ${styles.rv}`} style={reveal(4)}>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${ART_W} ${ART_H}`}
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={`Stylised key art for ${p.name} (not a screenshot)`}
      >
        {keyArtContent(p.id, p.accentColor, reelNo(index), styles.artBar)}
      </svg>
    </figure>
  );
}
