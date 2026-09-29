import { memo, useMemo } from "react";
import { INK, PAPER } from "../../lib/color";
import { G, roughPath } from "../../lib/geometry";
import { hashStr, rng } from "../../lib/random";

interface DecorBarsProps {
  sceneIndex: number;
  deep: string;
}

/** Three jagged paper bars slicing across the frame behind the art; seeded per scene. */
function DecorBarsImpl({ sceneIndex: i, deep }: DecorBarsProps) {
  const paths = useMemo(() => {
    const R = rng(hashStr(`decor${i}`));
    const y1 = 560 + R() * 220;
    const a = -(8 + R() * 12);
    const wide = G.bar(-80, y1, 760, y1 + Math.tan((a * Math.PI) / 180) * 840, 70 + R() * 60);
    const yb = 880 + R() * 60;
    const low = G.bar(-60, yb, 560 + R() * 200, yb - 40 - R() * 60, 14 + R() * 10);
    const yc = 120 + R() * 120;
    const thin = G.bar(-40, yc, 300 + R() * 260, yc + 20 + R() * 40, 9);
    return {
      wide: roughPath([wide], 3, i * 11 + 1),
      low: roughPath([low], 2, i * 11 + 2),
      thin: roughPath([thin], 1.5, i * 11 + 3),
    };
  }, [i]);

  return (
    <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <path fill={deep} opacity={0.9} d={paths.wide} />
      <path fill={INK} d={paths.low} />
      <path fill={PAPER} opacity={0.85} d={paths.thin} />
    </svg>
  );
}

export const DecorBars = memo(DecorBarsImpl);
