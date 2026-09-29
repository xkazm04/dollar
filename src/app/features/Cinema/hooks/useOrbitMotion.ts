import { useEffect, type RefObject } from "react";
import { REELS, isLive, progressOf } from "../data/programme";
import type { Pt } from "../lib/geometry";

export interface OrbitMotionState {
  sel: number;
  hot: number;
  hidden: readonly boolean[];
  /** false on the compact layout (no orbit to move) */
  enabled: boolean;
  reduced: boolean;
}

interface OrbitMotionRefs {
  /** container that drifts with the pointer */
  parallax: RefObject<HTMLElement | null>;
  /** the sprocketed film ring, turned slowly */
  film: RefObject<SVGSVGElement | null>;
  /** each reel's spinning body, by reel index */
  bodies: RefObject<(HTMLElement | null)[]>;
  state: RefObject<OrbitMotionState>;
  /** written every frame: the parallax offset, so the beam can follow the lens */
  offset: RefObject<Pt>;
}

// Degrees per second: more film shot, faster the reel turns; the live reel runs quickest.
const SPEED = REELS.map((p) => 7 + (isLive(p) ? 5 : progressOf(p) * 0.06));
const FILM_IDLE = 360 / 140;
const FILM_PROJECTING = 360 / 26;

/** One rAF loop for the orbit: reel spin, film-ring drift and pointer parallax. */
export function useOrbitMotion({ parallax, film, bodies, state, offset }: OrbitMotionRefs) {
  useEffect(() => {
    const rot = REELS.map((_, k) => (k * 47) % 360);
    let filmAngle = 0;
    let filmSpeed = FILM_IDLE;
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    const onMove = (ev: PointerEvent) => {
      target.x = (ev.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      target.y = (ev.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      const s = state.current;
      const box = parallax.current;
      if (!s.enabled || s.reduced) {
        if (box && box.style.transform) box.style.transform = "";
        offset.current = { x: 0, y: 0 };
        return;
      }
      const list = bodies.current;
      for (let k = 0; k < list.length; k++) {
        const el = list[k];
        if (!el || s.hidden[k]) continue;
        rot[k] += SPEED[k] * (k === s.sel ? 6 : k === s.hot ? 2.4 : 1) * dt;
        el.style.transform = `rotate(${rot[k].toFixed(1)}deg)`;
      }
      filmSpeed += ((s.sel >= 0 ? FILM_PROJECTING : FILM_IDLE) - filmSpeed) * Math.min(1, dt * 1.5);
      filmAngle = (filmAngle + filmSpeed * dt) % 360;
      if (film.current) film.current.style.transform = `rotate(${filmAngle.toFixed(2)}deg)`;

      cur.x += (target.x - cur.x) * Math.min(1, dt * 3);
      cur.y += (target.y - cur.y) * Math.min(1, dt * 3);
      const pk = s.sel >= 0 ? 0.4 : 1;
      const ox = cur.x * -9 * pk;
      const oy = cur.y * -6 * pk;
      offset.current = { x: ox, y: oy };
      if (box) box.style.transform = `translate3d(${ox.toFixed(2)}px,${oy.toFixed(2)}px,0)`;
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, [parallax, film, bodies, state, offset]);
}
