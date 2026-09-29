import { cx } from "../../lib/format";
import type { CSSVars } from "../../types";
import styles from "./FilmStrip.module.css";

const FRAMES = 20;

interface FilmStripProps {
  /** 0-100: how much of the picture is "in the can". */
  pct: number;
  label: string;
}

/** Production progress drawn as exposed frames on a strip of film. */
export function FilmStrip({ pct, label }: FilmStripProps) {
  const filled = (pct / 100) * FRAMES;
  return (
    <div className={styles.film} role="img" aria-label={label}>
      {Array.from({ length: FRAMES }, (_, f) => {
        const on = f + 1 <= filled;
        const part = !on && f < filled;
        const style: CSSVars = { "--i": f };
        if (part) style["--p"] = (filled - f).toFixed(2);
        return <b key={f} className={cx(on && styles.on, part && styles.part)} style={style} />;
      })}
    </div>
  );
}
