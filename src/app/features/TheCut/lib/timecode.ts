export const pad = (n: number, l = 2) => String(n).padStart(l, "0");

/** SMPTE-style timecode `HH:MM:SS:FF`. */
export function timecode(seconds: number, fps: number): string {
  const fr = Math.max(0, Math.floor(seconds * fps + 1e-6));
  const ff = fr % fps;
  const ss = Math.floor(fr / fps);
  return `${pad(Math.floor(ss / 3600))}:${pad(Math.floor(ss / 60) % 60)}:${pad(ss % 60)}:${pad(ff)}`;
}
