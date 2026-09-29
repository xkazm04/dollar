import type { Project } from "@/data/projects";
import styles from "./Screen.module.css";
import { reveal } from "./reveal";

/** The app's three features, billed as scenes. */
export function Scenes({ project }: { project: Project }) {
  return (
    <section className={`${styles.sec} ${styles.rv}`} style={reveal(5)}>
      <h3>Scenes</h3>
      <ol className={styles.scenes}>
        {project.features.map((f, q) => (
          <li key={f.label} className={styles.scene}>
            <small>Scene {q + 1}</small>
            <b>{f.label}</b>
            <p>{f.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
