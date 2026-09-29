import styles from "./Timeline.module.css";

/** The keyboard map, printed on the timeline like an edit-suite cheat sheet. */
export function KeyHints() {
  return (
    <div className={styles.keys}>
      <kbd>&larr;</kbd>
      <kbd>&rarr;</kbd> cut &nbsp;<kbd>Space</kbd> play &nbsp;<kbd>Esc</kbd> title &nbsp;<kbd>0</kbd>&ndash;<kbd>9</kbd> jump &nbsp;drag the ruler to
      scrub
    </div>
  );
}
