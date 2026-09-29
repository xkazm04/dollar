// Mapping between reel time and x on the timeline. Clips are not equal width (the title clip is
// narrower), so each scene's time maps linearly onto its own clip's span.

/** [left, right] of each clip in px, relative to the lanes container. */
export type ClipSpan = [number, number];

export function timeToX(t: number, spans: ClipSpan[], sceneDuration: number): number {
  if (!spans.length) return 0;
  const i = Math.max(0, Math.min(spans.length - 1, Math.floor(t / sceneDuration)));
  const f = Math.max(0, Math.min(1, (t - i * sceneDuration) / sceneDuration));
  const [l, r] = spans[i];
  return l + (r - l) * f;
}

export function xToTime(x: number, spans: ClipSpan[], sceneDuration: number): number {
  const total = spans.length * sceneDuration;
  for (let i = 0; i < spans.length; i++) {
    const [l, r] = spans[i];
    if (x <= r + 1.5 || i === spans.length - 1) {
      const f = (x - l) / (r - l || 1);
      return Math.max(0, Math.min(total - 0.001, i * sceneDuration + Math.max(0, Math.min(0.999, f)) * sceneDuration));
    }
  }
  return 0;
}
