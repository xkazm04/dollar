/** Colour helpers shared by the DOM chrome and the canvas renderer. */

export type RGB = readonly [number, number, number];

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

export function hexToRgb(hex: string): RGB {
  let h = String(hex || "#888").replace("#", "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgbToHex(c: RGB): string {
  return "#" + c.map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, "0")).join("");
}

function relativeLuminance(c: RGB): number {
  const f = (v: number) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]);
}

/** Lightens a colour towards white until it reaches a minimum luminance (keeps dark accents legible on near-black). */
export function liftTo(hex: string, minLuminance: number): string {
  let c: RGB = hexToRgb(hex);
  for (let k = 0; relativeLuminance(c) < minLuminance && k < 24; k++) {
    c = c.map((v) => v + (255 - v) * 0.12) as unknown as RGB;
  }
  return rgbToHex(c);
}

/** `rgba()` string from an RGB triple. */
export function rgba(c: RGB, a: number): string {
  return `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a.toFixed(3)})`;
}
