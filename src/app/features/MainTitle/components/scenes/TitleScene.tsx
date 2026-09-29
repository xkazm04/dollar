import { APP_SCENES } from "../../data/reel";
import { cx } from "../../lib/format";
import type { GoOptions, Tone } from "../../types";
import { StarringList } from "./StarringList";
import { TitleCard, type TitleCardVariant } from "./TitleCard";
import styles from "./scene.module.css";

interface TitleSceneProps {
  variant: TitleCardVariant;
  tone: Tone;
  boil: boolean;
  onGo: (index: number, options?: GoOptions) => void;
  onRoll: () => void;
}

/** Scene 00: the main title card on the left, the "Starring" cast index on the right. */
export function TitleScene({ variant, tone, boil, onGo, onRoll }: TitleSceneProps) {
  return (
    <>
      <div className={cx(styles.motifCell, styles.titleCell)}>
        <TitleCard variant={variant} tone={tone} boil={boil} />
      </div>
      <StarringList scenes={APP_SCENES} onGo={onGo} onRoll={onRoll} hidden={variant === "intro"} />
    </>
  );
}
