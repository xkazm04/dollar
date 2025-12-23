"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import type { Quarter } from "../types";

const quarterMonths: Record<Quarter, string> = {
  Q1: "Jan - Mar",
  Q2: "Apr - Jun",
  Q3: "Jul - Sep",
  Q4: "Oct - Dec",
};

export const TimelineHeader = memo(function TimelineHeader() {
  const quarters: Quarter[] = ["Q1", "Q2", "Q3", "Q4"];

  return (
    <motion.div
      className="sticky top-0 z-30 flex items-stretch border-b border-white/10"
      style={{ background: "rgba(8,8,8,0.95)", backdropFilter: "blur(10px)" }}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      {/* Project column header */}
      <div
        className="w-64 flex-shrink-0 flex items-center px-6 py-4 border-r border-white/10"
      >
        <span className="text-xs font-medium text-white/30 uppercase tracking-wider">
          Projects
        </span>
      </div>

      {/* Quarter columns */}
      <div className="flex-1 grid grid-cols-4">
        {quarters.map((quarter, index) => (
          <motion.div
            key={quarter}
            className="flex flex-col items-center justify-center py-4 border-r border-white/5 last:border-r-0"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
          >
            <span
              className="text-lg font-bold"
              style={{
                color: "#fff",
                textShadow: "0 0 20px rgba(255,200,100,0.3)",
              }}
            >
              {quarter}
            </span>
            <span className="text-[10px] text-white/40 uppercase tracking-wider mt-1">
              {quarterMonths[quarter]}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
});

export default TimelineHeader;
