import { useMemo } from "react";
import { CutPaper } from "../../illustrations/CutPaper";
import { getMotif } from "../../illustrations/registry";
import { cx } from "../../lib/format";
import { hashStr } from "../../lib/random";
import type { AppSceneModel, GoOptions } from "../../types";
import { Credits } from "../credits/Credits";
import { ProductionStill } from "../credits/ProductionStill";
import shared from "../shared/shared.module.css";
import styles from "./scene.module.css";

interface AppSceneProps {
  scene: AppSceneModel;
  boil: boolean;
  onGo: (index: number, options?: GoOptions) => void;
}

/** One app: its cut-paper motif (plus a real production still, if it has one) and its credits. */
export function AppScene({ scene, boil, onGo }: AppSceneProps) {
  const { art, project } = scene;
  const seed = useMemo(() => hashStr(project.id) % 9973, [project.id]);
  return (
    <>
      <div className={cx(styles.motifCell, art.still && styles.hasStill, shared.weave)}>
        <CutPaper shapes={getMotif(art.motif)} tone={scene.tone} seed={seed} delay={0.12} boil={boil} className={styles.motifArt} />
        {art.still && <ProductionStill still={art.still} />}
      </div>
      <Credits scene={scene} onGo={onGo} />
    </>
  );
}
