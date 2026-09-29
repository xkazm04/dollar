import type { ProjectorGeom } from "../lib/geometry";
import styles from "./Orbit.module.css";

const TICKS = Array.from({ length: 48 }, (_, n) => {
  const a = (n / 48) * Math.PI * 2;
  const r0 = n % 4 === 0 ? 92 : 95;
  return {
    x1: +(Math.cos(a) * r0).toFixed(1),
    y1: +(Math.sin(a) * r0).toFixed(1),
    x2: +(Math.cos(a) * 100).toFixed(1),
    y2: +(Math.sin(a) * 100).toFixed(1),
  };
});

/** The lamp house the chosen reel mounts on: accent halo, turning gauge ring, barrel and lens. */
export function ProjectorHead({ geom, on }: { geom: ProjectorGeom; on: boolean }) {
  const { cx, cy, rsP: rs, ringR, lensX, lensR } = geom;
  const bl = lensX - cx;
  return (
    <div className={`${styles.proj} ${on ? styles.projOn : ""}`} style={{ transform: `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)` }} aria-hidden="true">
      <div className={styles.halo} style={{ left: -rs * 1.25, top: -rs * 1.25, width: rs * 2.5, height: rs * 2.5 }} />
      <svg className={styles.ticks} width={ringR * 2} height={ringR * 2} viewBox="-100 -100 200 200" style={{ left: -ringR, top: -ringR }} fill="none">
        <g>
          <circle r="98" stroke="#e9b95c" strokeOpacity=".8" strokeWidth="2.4" />
          <circle r="88" stroke="#e9b95c" strokeOpacity=".28" strokeWidth="1" />
          <g stroke="#e9b95c" strokeOpacity=".7" strokeWidth="1.2">
            {TICKS.map((t, i) => (
              <line key={i} {...t} />
            ))}
          </g>
        </g>
      </svg>
      <div className={styles.barrel} style={{ left: rs * 0.4, top: -lensR * 0.62, width: bl - rs * 0.4 + 4, height: lensR * 1.24 }} />
      <div className={styles.lens} style={{ left: bl - lensR, top: -lensR, width: lensR * 2, height: lensR * 2 }} />
    </div>
  );
}
