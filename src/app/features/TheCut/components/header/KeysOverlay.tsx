import { Fragment } from "react";
import { KEY_HELP } from "../../lib/keymap";
import s from "./Header.module.css";

export function KeysOverlay({ id, open }: { id: string; open: boolean }) {
  return (
    <div className={s.keys} id={id} hidden={!open} role="dialog" aria-label="Keyboard shortcuts" data-keys-zone>
      <h3>KEYBOARD</h3>
      <dl>
        {KEY_HELP.map(([keys, action]) => (
          <Fragment key={keys}>
            <dt>{keys}</dt>
            <dd>{action}</dd>
          </Fragment>
        ))}
      </dl>
    </div>
  );
}
