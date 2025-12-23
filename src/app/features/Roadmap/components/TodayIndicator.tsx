"use client";

import { memo, useMemo } from "react";
import { motion } from "framer-motion";

interface TodayIndicatorProps {
  offsetLeft?: number; // Offset for project column width
}

// Calculate position based on current date in 2026
function getTodayPosition(): number {
  const now = new Date();
  const year = 2026;
  const startOfYear = new Date(year, 0, 1);
  const endOfYear = new Date(year, 11, 31);

  // For demo purposes, simulate we're partway through the year
  // In production, use: const current = now;
  const simulatedDate = new Date(year, 2, 15); // Mid-March 2026 for demo

  const totalDays = (endOfYear.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24);
  const daysPassed = (simulatedDate.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24);

  return Math.min(100, Math.max(0, (daysPassed / totalDays) * 100));
}

function formatTodayDate(): string {
  // Simulated date for demo
  return "Mar 15, 2026";
}

export const TodayIndicator = memo(function TodayIndicator({
  offsetLeft = 0
}: TodayIndicatorProps) {
  const position = useMemo(() => getTodayPosition(), []);
  const dateLabel = useMemo(() => formatTodayDate(), []);

  return (
    <motion.div
      className="absolute top-0 bottom-0 z-20 pointer-events-none"
      style={{ left: `calc(${offsetLeft}px + ${position}% * (100% - ${offsetLeft}px) / 100)` }}
      initial={{ opacity: 0, scaleY: 0 }}
      animate={{ opacity: 1, scaleY: 1 }}
      transition={{ delay: 0.8, duration: 0.6, ease: "easeOut" }}
    >
      {/* Main line */}
      <div className="relative h-full">
        {/* Glow effect */}
        <motion.div
          className="absolute inset-y-0 w-8 -translate-x-1/2"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(255,200,100,0.15), transparent)",
          }}
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Core line */}
        <div
          className="absolute inset-y-0 w-0.5 -translate-x-1/2"
          style={{
            background: "linear-gradient(180deg, rgba(255,200,100,0.8), rgba(255,200,100,0.4), rgba(255,200,100,0.8))",
            boxShadow: "0 0 10px rgba(255,200,100,0.5), 0 0 20px rgba(255,200,100,0.3)",
          }}
        />

        {/* Dust particles floating around the line */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-amber-200/60"
            style={{
              top: `${15 + i * 14}%`,
              left: "-2px",
            }}
            animate={{
              x: [-4, 4, -4],
              y: [-3, 3, -3],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Today label badge */}
        <motion.div
          className="absolute -top-1 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.4 }}
        >
          <div
            className="px-2 py-1 rounded-md text-[9px] font-bold uppercase tracking-wider whitespace-nowrap"
            style={{
              background: "linear-gradient(135deg, rgba(255,200,100,0.9), rgba(251,146,60,0.9))",
              color: "#000",
              boxShadow: "0 2px 10px rgba(255,200,100,0.4)",
            }}
          >
            Today
          </div>
          {/* Date below */}
          <div
            className="text-center text-[8px] mt-1 font-mono"
            style={{ color: "rgba(255,200,100,0.7)" }}
          >
            {dateLabel}
          </div>
        </motion.div>

        {/* Bottom pulse dot */}
        <motion.div
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
          style={{
            background: "rgba(255,200,100,0.9)",
            boxShadow: "0 0 10px rgba(255,200,100,0.6)",
          }}
          animate={{ scale: [1, 1.5, 1], opacity: [0.8, 0.4, 0.8] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </div>
    </motion.div>
  );
});

export default TodayIndicator;
