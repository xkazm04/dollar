import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";
import { TECH_COUNT, techInfo } from "../../data/programme";
import { lift } from "../../lib/color";
import styles from "./Screen.module.css";
import { reveal } from "./reveal";

/** "Filmed with": the tech stack, each chip showing how many of the ten apps share it. */
export function Credits({ project }: { project: Project }) {
  return (
    <ul className={`${styles.cred} ${styles.rv}`} style={reveal(3)} aria-label="Filmed with">
      <li className={styles.label} aria-hidden="true">
        Filmed with
      </li>
      {project.techStack.map((key) => {
        const info = techInfo(key);
        return (
          <li key={key} className={styles.chip} style={{ "--tc": lift(info.color) } as CSSProperties}>
            <span className={styles.sw} />
            {info.label}
            <sup>×{TECH_COUNT[key] ?? 1}</sup>
          </li>
        );
      })}
    </ul>
  );
}
