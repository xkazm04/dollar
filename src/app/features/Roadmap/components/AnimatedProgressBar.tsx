"use client";

import { memo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface AnimatedProgressBarProps {
  progress: number;
  gradient: string;
  accentColor: string;
  delay?: number;
  height?: string;
  showPercentage?: boolean;
  showTrail?: boolean;
}

export const AnimatedProgressBar = memo(function AnimatedProgressBar({
  progress,
  gradient,
  accentColor,
  delay = 0,
  height = "h-3",
  showPercentage = false,
  showTrail = true,
}: AnimatedProgressBarProps) {
  const [isAnimating, setIsAnimating] = useState(true);
  const [showLightBeam, setShowLightBeam] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimating(false);
    }, (delay + 1.5) * 1000);

    const beamTimer = setTimeout(() => {
      setShowLightBeam(false);
    }, (delay + 2) * 1000);

    return () => {
      clearTimeout(timer);
      clearTimeout(beamTimer);
    };
  }, [delay]);

  return (
    <div className="relative w-full">
      {/* Track */}
      <div
        className={`relative ${height} rounded-full overflow-hidden`}
        style={{
          background: "rgba(255,255,255,0.05)",
          boxShadow: "inset 0 1px 3px rgba(0,0,0,0.3)",
        }}
      >
        {/* Animated fill */}
        <motion.div
          className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${gradient}`}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{
            delay,
            duration: 1.2,
            ease: [0.34, 1.56, 0.64, 1], // Custom spring-like easing
          }}
          style={{
            boxShadow: `0 0 10px ${accentColor}60, inset 0 1px 0 rgba(255,255,255,0.2)`,
          }}
        />

        {/* Light beam traveling effect */}
        <AnimatePresence>
          {showLightBeam && showTrail && (
            <motion.div
              className="absolute inset-y-0 w-16 pointer-events-none"
              style={{
                background: `linear-gradient(90deg, transparent, rgba(255,255,255,0.4), rgba(255,255,255,0.6), rgba(255,255,255,0.4), transparent)`,
                filter: "blur(2px)",
              }}
              initial={{ left: "-10%" }}
              animate={{ left: `${progress}%` }}
              exit={{ opacity: 0 }}
              transition={{
                delay,
                duration: 1.2,
                ease: "easeOut",
              }}
            />
          )}
        </AnimatePresence>

        {/* Trailing glow particles */}
        <AnimatePresence>
          {isAnimating && showTrail && (
            <>
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute top-1/2 -translate-y-1/2 w-1 h-1 rounded-full"
                  style={{ background: accentColor }}
                  initial={{ left: "0%", opacity: 0, scale: 0 }}
                  animate={{
                    left: [`${(progress * i) / 5}%`, `${progress}%`],
                    opacity: [0, 0.8, 0],
                    scale: [0, 1.5, 0],
                  }}
                  transition={{
                    delay: delay + i * 0.1,
                    duration: 1,
                    ease: "easeOut",
                  }}
                />
              ))}
            </>
          )}
        </AnimatePresence>

        {/* Shimmer effect on bar */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)",
            backgroundSize: "200% 100%",
          }}
          animate={{
            backgroundPosition: ["200% 0%", "-200% 0%"],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
            delay: delay + 1.5,
          }}
        />

        {/* Pulsing glow at the end */}
        <motion.div
          className="absolute inset-y-0 w-4 pointer-events-none"
          style={{
            right: `${100 - progress}%`,
            background: `radial-gradient(circle at right, ${accentColor}60, transparent)`,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.8, 0.4] }}
          transition={{ delay: delay + 1.2, duration: 0.5 }}
        />
      </div>

      {/* Percentage label */}
      {showPercentage && (
        <motion.span
          className="absolute -right-8 top-1/2 -translate-y-1/2 text-xs font-mono font-bold"
          style={{ color: accentColor }}
          initial={{ opacity: 0, x: -5 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: delay + 1 }}
        >
          {progress}%
        </motion.span>
      )}
    </div>
  );
});

export default AnimatedProgressBar;
