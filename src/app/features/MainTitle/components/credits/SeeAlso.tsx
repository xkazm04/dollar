import { CREDITS_COPY } from "../../data/copy";
import type { CSSVars, GoOptions, RelatedScene } from "../../types";
import shared from "../shared/shared.module.css";
import styles from "./SeeAlso.module.css";

interface SeeAlsoProps {
  related: RelatedScene[];
  onGo: (index: number, options?: GoOptions) => void;
}

/** Cut-paper tickets that cut straight to related apps. */
export function SeeAlso({ related, onGo }: SeeAlsoProps) {
  return (
    <div>
      <p className={shared.lbl}>{CREDITS_COPY.seeAlso}</p>
      <div className={styles.see}>
        {related.map((r) => (
          <button key={r.index} type="button" style={{ "--c": r.field } as CSSVars} onClick={() => onGo(r.index, { focusHeading: true })}>
            <i aria-hidden="true" />
            {r.name} &rarr;
          </button>
        ))}
      </div>
    </div>
  );
}
