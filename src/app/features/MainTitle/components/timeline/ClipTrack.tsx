import type { RefObject } from "react";
import { TIMELINE_COPY } from "../../data/copy";
import { cx, pad2 } from "../../lib/format";
import type { CSSVars, SceneModel } from "../../types";
import styles from "./ClipTrack.module.css";

interface ClipTrackProps {
  scenes: readonly SceneModel[];
  cur: number;
  onGo: (index: number) => void;
  trackRef: RefObject<HTMLOListElement | null>;
}

function clipLabel(scene: SceneModel): string {
  if (scene.kind === "title") return `Scene 0: ${scene.name}`;
  const { stage, project, featured } = scene;
  return `Scene ${scene.index}: ${scene.name}, ${stage.name}${project.status === "live" ? "" : `, ${stage.pct} percent`}${featured ? ", featured" : ""}`;
}

/** V1: one coloured clip per scene, with name, progress, LIVE flag and featured star. */
export function ClipTrack({ scenes, cur, onGo, trackRef }: ClipTrackProps) {
  return (
    <ol className={styles.track} ref={trackRef}>
      {scenes.map((scene) => {
        const style = { "--c": scene.tone.field, "--ci": scene.tone.ink } as CSSVars;
        const current = scene.index === cur;
        return (
          <li key={scene.index} className={cx(styles.item, scene.kind === "title" && styles.titleItem)}>
            <button
              type="button"
              className={styles.clip}
              style={style}
              aria-current={current ? "true" : undefined}
              aria-label={clipLabel(scene)}
              title={scene.kind === "title" ? scene.name : `${scene.name} — ${scene.stage.name}`}
              onClick={() => onGo(scene.index)}
            >
              {scene.kind === "app" && scene.featured && (
                <span className={styles.star} aria-hidden="true">
                  &#9733;
                </span>
              )}
              <span className={styles.cn}>{scene.name}</span>
              <span className={styles.cs}>
                {scene.kind === "title" ? (
                  `SC ${pad2(0)}`
                ) : scene.project.status === "live" ? (
                  <span className={styles.lv}>{`● ${TIMELINE_COPY.live}`}</span>
                ) : (
                  `${scene.stage.pct}% · ${scene.stage.short}`
                )}
              </span>
              {scene.kind === "app" && <span className={styles.cp} style={{ width: `${scene.stage.pct}%` }} />}
            </button>
          </li>
        );
      })}
    </ol>
  );
}
