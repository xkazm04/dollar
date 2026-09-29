/** The keyboard map, shown in the KEYS overlay. Handled by hooks/useKeyboardShortcuts. */
export const KEY_HELP: ReadonlyArray<readonly [keys: string, action: string]> = [
  ["Space", "Play / pause the trailer"],
  ["J  K  L", "Shuttle back / stop / forward"],
  ["←  →", "Previous / next clip"],
  [",  .", "Step one frame"],
  ["Home  End", "Start / last clip"],
  ["1-9  0", "Hold scene 01-09 / 10"],
  ["Enter", "Open the live app (when held)"],
  ["Esc", "Back to the trailer"],
  ["M", "Sound on / off"],
];
