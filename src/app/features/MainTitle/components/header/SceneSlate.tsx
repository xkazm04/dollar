import { CHROME_COPY } from "../../data/copy";
import { pad2, cx } from "../../lib/format";
import type { SceneModel } from "../../types";
import styles from "./Header.module.css";

interface SceneSlateProps {
  scene: SceneModel;
  prevScene?: SceneModel;
  nextScene?: SceneModel;
  lastIndex: number;
  onPrev: () => void;
  onNext: () => void;
}

/** The slate label, top left: "SC 03 / 10 HYPER" with the neighbouring scenes one click away. */
export function SceneSlate({ scene, prevScene, nextScene, lastIndex, onPrev, onNext }: SceneSlateProps) {
  return (
    <nav className={cx(styles.tag, styles.loc)} aria-label={CHROME_COPY.slate}>
      <div className={styles.l1}>
        <span className={styles.sc}>
          SC {pad2(scene.index)} / {pad2(lastIndex)}
        </span>
        <span>{scene.name}</span>
      </div>
      <div className={styles.l2}>
        {prevScene && (
          <button type="button" onClick={onPrev} aria-label={`Previous scene: ${prevScene.name}`}>
            &lsaquo; {prevScene.name}
          </button>
        )}
        {nextScene && (
          <button type="button" onClick={onNext} aria-label={`Next scene: ${nextScene.name}`}>
            {nextScene.name} &rsaquo;
          </button>
        )}
      </div>
    </nav>
  );
}
