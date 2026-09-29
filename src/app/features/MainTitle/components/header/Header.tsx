import type { ReactNode } from "react";
import type { SceneModel } from "../../types";
import { HeaderControls } from "./HeaderControls";
import { SceneSlate } from "./SceneSlate";
import styles from "./Header.module.css";

interface HeaderProps {
  scenes: readonly SceneModel[];
  cur: number;
  /** Hidden (slid up) while the intro plays. */
  visible: boolean;
  tabs: ReactNode;
  soundOn: boolean;
  onToggleSound: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function Header({ scenes, cur, visible, tabs, soundOn, onToggleSound, onPrev, onNext }: HeaderProps) {
  return (
    <header className={styles.header} data-hidden={visible ? undefined : ""}>
      <SceneSlate
        scene={scenes[cur]}
        prevScene={scenes[cur - 1]}
        nextScene={scenes[cur + 1]}
        lastIndex={scenes.length - 1}
        onPrev={onPrev}
        onNext={onNext}
      />
      <HeaderControls tabs={tabs} soundOn={soundOn} onToggleSound={onToggleSound} />
    </header>
  );
}
