import type { RefObject } from "react";
import { toneVars } from "../../lib/color";
import { cx } from "../../lib/format";
import type { GoOptions, SceneModel } from "../../types";
import { AppScene } from "../scenes/AppScene";
import { TitleScene } from "../scenes/TitleScene";
import sceneStyles from "../scenes/scene.module.css";
import shared from "../shared/shared.module.css";
import { DecorBars } from "./DecorBars";
import { TextureLayers } from "./TextureLayers";
import styles from "./Stage.module.css";

interface StageProps {
  scene: SceneModel;
  /** The title card sits already assembled beneath the intro (no entrance animation). */
  settled: boolean;
  boil: boolean;
  onGo: (index: number, options?: GoOptions) => void;
  onRoll: () => void;
  stageRef: RefObject<HTMLDivElement | null>;
}

/** The colour field for the scene on stage: decor bars, the scene itself, then the film surface. */
export function Stage({ scene, settled, boil, onGo, onRoll, stageRef }: StageProps) {
  return (
    <div className={styles.stage} style={toneVars(scene.tone)} ref={stageRef}>
      <div className={cx(styles.decor, shared.weave)} aria-hidden="true">
        <DecorBars sceneIndex={scene.index} deep={scene.tone.deep} />
      </div>
      {/* Keyed by scene: a cut remounts it, so every entrance animation replays like a fresh shot. */}
      <div
        key={scene.index}
        className={sceneStyles.sceneBox}
        data-stage=""
        data-settled={settled ? "" : undefined}
        aria-label={scene.name}
        role="group"
      >
        {scene.kind === "title" ? (
          <TitleScene variant="stage" tone={scene.tone} boil={boil} onGo={onGo} onRoll={onRoll} />
        ) : (
          <AppScene scene={scene} boil={boil} onGo={onGo} />
        )}
      </div>
      <TextureLayers />
    </div>
  );
}
