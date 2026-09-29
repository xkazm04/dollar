import type { CSSVars } from "../../types";
import styles from "./Letters.module.css";

interface LettersProps {
  text: string;
  /** Running index offset, so a second line continues the first line's stagger. */
  base?: number;
}

/**
 * Title type split into letters that drop in one by one, alternating from above and below with
 * a slight twist. Timing is tuned by the parent via --l-step, --l-offset and --l-dur.
 */
export function Letters({ text, base = 0 }: LettersProps) {
  return (
    <>
      {Array.from(text).map((ch, n) => {
        const i = base + n;
        if (ch === " ") {
          return (
            <span key={n} className={styles.l} style={{ "--i": i } as CSSVars} data-letter="" aria-hidden="true">
              {" "}
            </span>
          );
        }
        const odd = i % 2 === 1;
        const style: CSSVars = { "--i": i, "--ty": odd ? ".55em" : "-.6em", "--tr": odd ? "7deg" : "-9deg" };
        return (
          <span key={n} className={styles.l} style={style} data-letter="" aria-hidden="true">
            {ch}
          </span>
        );
      })}
    </>
  );
}
