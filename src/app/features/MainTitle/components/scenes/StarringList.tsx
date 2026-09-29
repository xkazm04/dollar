import { CREDITS_COPY, TITLE_COPY } from "../../data/copy";
import { cx } from "../../lib/format";
import type { AppSceneModel, CSSVars, GoOptions } from "../../types";
import { PlayIcon } from "../shared/icons";
import shared from "../shared/shared.module.css";
import styles from "./StarringList.module.css";

interface StarringListProps {
  scenes: readonly AppSceneModel[];
  onGo: (index: number, options?: GoOptions) => void;
  onRoll: () => void;
  /** Laid out but invisible (the intro copy of the title card). */
  hidden?: boolean;
}

function statusLine(scene: AppSceneModel): string {
  if (scene.project.status === "live") return `● ${CREDITS_COPY.nowShowing}`;
  return `${scene.stage.name} · ${scene.stage.pct}%`;
}

/** "Starring": the whole cast of apps as a two-column index, plus the trailer call to action. */
export function StarringList({ scenes, onGo, onRoll, hidden }: StarringListProps) {
  return (
    <div className={cx(styles.cast, hidden && styles.hidden)}>
      <p className={cx(shared.lbl, styles.label)}>{TITLE_COPY.starring}</p>
      <ol className={styles.list}>
        {scenes.map((scene, k) => (
          <li key={scene.project.id} style={{ "--i": k } as CSSVars}>
            <button
              type="button"
              className={styles.star}
              style={{ "--c": scene.tone.field } as CSSVars}
              onClick={() => onGo(scene.index, { focusHeading: true })}
              tabIndex={hidden ? -1 : undefined}
            >
              <i className={styles.chip} aria-hidden="true" />
              <span className={styles.nm}>{scene.name}</span>
              <span className={styles.st}>{statusLine(scene)}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className={cx(styles.cta, shared.rise)} style={{ "--d": ".9s" } as CSSVars}>
        <button type="button" className={styles.roll} onClick={onRoll} tabIndex={hidden ? -1 : undefined}>
          <PlayIcon />
          {TITLE_COPY.roll}
        </button>
        <span>{TITLE_COPY.rollHint}</span>
      </div>
    </div>
  );
}
