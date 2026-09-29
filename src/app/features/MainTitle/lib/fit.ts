// Measure-and-fit for display type. Titles are sized to the column they sit in (never wider,
// capped by viewport height), and the credits block shrinks its scale `--k` until it fits.
// DOM-only helpers; call from layout effects.

export const MOBILE_MAX = 700;

export interface FitTitleOptions {
  kind: "brand" | "app";
  /** Column the title must fit. */
  box: HTMLElement;
  /** Element beside the title on the same row (the logo badge), whose width is reserved. */
  aside?: HTMLElement | null;
}

/** Elements marked as fit lines (one per rendered line of the title). */
const LINE_SELECTOR = "[data-fit-line]";
const LETTER_SELECTOR = "[data-letter]";
const MEASURE_PX = 100;

export function fitTitle(el: HTMLElement, { kind, box, aside }: FitTitleOptions): void {
  const brand = kind === "brand";
  let avail = box.clientWidth;
  if (!avail) return;
  if (aside) avail -= aside.offsetWidth + 24;

  const H = window.innerHeight;
  const mobile = window.innerWidth <= MOBILE_MAX;
  let maxH = brand ? (mobile ? 110 : Math.min(H * 0.215, 230)) : mobile ? 92 : Math.min(H * 0.15, 168);
  const lines = el.querySelectorAll<HTMLElement>(LINE_SELECTOR);
  if (lines.length > 1 && !mobile && !brand) maxH *= 0.8;

  el.style.fontSize = `${MEASURE_PX}px`;
  let widest = 0;
  lines.forEach((line) => {
    let w = line.scrollWidth;
    if (brand) {
      // Sum letter widths (the slab behind the second word adds its own padding).
      w = 0;
      line.querySelectorAll<HTMLElement>(LETTER_SELECTOR).forEach((l) => {
        w += l.offsetWidth;
      });
      if (line.dataset.fitLine === "slab") w += MEASURE_PX * 0.54;
    }
    widest = Math.max(widest, w);
  });
  if (!widest) widest = el.scrollWidth || 1;

  const fs = Math.max(28, Math.min(maxH, (MEASURE_PX * avail * (brand ? 0.93 : 0.98)) / widest));
  el.style.fontSize = `${fs.toFixed(1)}px`;
}

/** Shrink the credits scale in 6% steps (max 6) until the block no longer overflows. */
export function fitCredits(credits: HTMLElement, refitTitle: () => void): void {
  let k = 1;
  credits.style.setProperty("--k", String(k));
  refitTitle();
  if (window.innerWidth <= MOBILE_MAX) return;
  for (let n = 0; n < 6 && credits.scrollHeight > credits.clientHeight + 2; n++) {
    k -= 0.06;
    credits.style.setProperty("--k", k.toFixed(2));
    refitTitle();
  }
}
