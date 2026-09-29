// Small colour helpers shared by the reels, key art and projector light.

export type RGB = readonly [number, number, number];

export function hexToRgb(hex: string): RGB {
  let h = hex.replace("#", "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

export function rgbToHex(c: RGB): string {
  return (
    "#" +
    c
      .map((v) => {
        const n = Math.max(0, Math.min(255, Math.round(v)));
        return (n < 16 ? "0" : "") + n.toString(16);
      })
      .join("")
  );
}

/** Linear mix of two hex colours, t = 0 gives `a`, t = 1 gives `b`. */
export function mix(a: string, b: string, t: number): string {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  return rgbToHex([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t]);
}

export function rgba(hex: string, alpha: number): string {
  const c = hexToRgb(hex);
  return `rgba(${c[0]},${c[1]},${c[2]},${alpha})`;
}

/** Perceived brightness, 0..1 (simple weighted sum, as the prototype used). */
export function luminance(hex: string): number {
  const c = hexToRgb(hex);
  return (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255;
}

/** Brightens colours too dark to read on the warm-black hall (e.g. Next.js black, slate grey). */
export function lift(hex: string): string {
  const l = luminance(hex);
  return l < 0.34 ? mix(hex, "#ffffff", 0.64 - l) : hex;
}
