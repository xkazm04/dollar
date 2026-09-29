import { memo } from "react";
import { rng } from "../../lib/random";

const BARS = 220;

function buildBars(sceneCount: number) {
  const R = rng(4242);
  return Array.from({ length: BARS }, (_, j) => {
    const scene = Math.floor((j / BARS) * sceneCount);
    const env = 0.35 + 0.65 * Math.abs(Math.sin(j * 0.21 + scene)) * (0.5 + 0.5 * R());
    const h = Math.max(1, env * 16);
    return { x: ((j * 1100) / BARS).toFixed(1), y: (10 - h / 2).toFixed(1), h: h.toFixed(1) };
  });
}

/** A1: a decorative (seeded) soundtrack waveform under the clips. */
function WaveformImpl({ sceneCount }: { sceneCount: number }) {
  const bars = buildBars(sceneCount);
  return (
    <svg viewBox="0 0 1100 20" preserveAspectRatio="none" fill="rgba(246,238,219,.42)" aria-hidden="true" focusable="false">
      {bars.map((b, j) => (
        <rect key={j} x={b.x} y={b.y} width="2.6" height={b.h} />
      ))}
    </svg>
  );
}

export const Waveform = memo(WaveformImpl);
