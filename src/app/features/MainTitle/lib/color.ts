import type { CSSVars, Tone } from "../types";

/** Paper palette shared by every scene: warm black ink and cream stock. */
export const INK = "#15120e";
export const PAPER = "#f6eedb";
/** Marker yellow used for live flags, timecode and the play button. */
export const MARKER = "#ffd54a";

type RGB = [number, number, number];

function hexToRgb(hex: string): RGB {
  let h = hex.replace("#", "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbToHex(rgb: RGB): string {
  return (
    "#" +
    rgb
      .map((v) => {
        const c = Math.max(0, Math.min(255, Math.round(v)));
        return (c < 16 ? "0" : "") + c.toString(16);
      })
      .join("")
  );
}

export function mix(a: string, b: string, t: number): string {
  const x = hexToRgb(a);
  const y = hexToRgb(b);
  return rgbToHex([x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t]);
}

/** WCAG relative luminance. */
export function luminance(hex: string): number {
  const w = [0.2126, 0.7152, 0.0722];
  return hexToRgb(hex).reduce((sum, v, i) => {
    const c = v / 255;
    const lin = c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    return sum + lin * w[i];
  }, 0);
}

/** Fallback grade for an app without a hand-tuned one: its accent colour becomes the field. */
export function toneFromAccent(accent: string): Tone {
  const dark = luminance(accent) < 0.2;
  return {
    field: accent,
    ink: dark ? PAPER : INK,
    deep: mix(accent, "#000000", 0.4),
    hi: mix(accent, "#ffffff", 0.7),
  };
}

/** A tone as the CSS custom properties every scene component paints with. */
export function toneVars(t: Tone): CSSVars {
  return { "--field": t.field, "--ink": t.ink, "--deep": t.deep, "--hi": t.hi };
}
