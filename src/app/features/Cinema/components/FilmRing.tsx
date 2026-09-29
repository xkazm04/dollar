import type { RefObject } from "react";
import type { OrbitGeom } from "../lib/geometry";
import styles from "./Orbit.module.css";

interface FilmRingProps {
  orbit: OrbitGeom;
  visible: boolean;
  /** the ring's SVG, turned by the orbit motion loop */
  svgRef: RefObject<SVGSVGElement | null>;
}

/** The loop of sprocketed film running through every reel's centre. */
export function FilmRing({ orbit, visible, svgRef }: FilmRingProps) {
  const d = orbit.R * 2;
  return (
    <div
      className={`${styles.film} ${visible ? styles.filmOn : ""}`}
      style={{ width: d, height: d, transform: `translate(${(orbit.cx - orbit.R).toFixed(1)}px,${(orbit.cy - orbit.R).toFixed(1)}px)` }}
      aria-hidden="true"
    >
      <svg ref={svgRef} viewBox="-100 -100 200 200">
        <circle r="96" fill="none" stroke="#120c08" strokeWidth="7.5" />
        <circle r="96" fill="none" stroke="rgba(214,162,74,.16)" strokeWidth="7.5" strokeDasharray=".1 1.2" />
        <circle r="98.6" fill="none" stroke="rgba(255,230,190,.22)" strokeWidth="1" strokeDasharray="1.2 1.4" />
        <circle r="93.4" fill="none" stroke="rgba(255,230,190,.22)" strokeWidth="1" strokeDasharray="1.2 1.4" />
        <circle r="100.3" fill="none" stroke="rgba(214,162,74,.25)" strokeWidth=".25" />
        <circle r="91.7" fill="none" stroke="rgba(214,162,74,.25)" strokeWidth=".25" />
      </svg>
    </div>
  );
}
