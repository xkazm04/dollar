"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import type { MilestoneBarProps } from "../types";

export const MilestoneBar = memo(function MilestoneBar({
  milestone,
  gradient,
  accentColor,
  index,
}: MilestoneBarProps) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center h-full px-3 py-4"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.6 + index * 0.1 }}
    >
      {/* Milestone label */}
      <motion.span
        className="text-[10px] font-semibold uppercase tracking-wider mb-2 text-center"
        style={{ color: accentColor }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 + index * 0.1 }}
      >
        {milestone.milestoneLabel}
      </motion.span>

      {/* Progress bar container */}
      <div
        className="w-full h-3 rounded-full overflow-hidden relative"
        style={{
          background: "rgba(255,255,255,0.05)",
          boxShadow: "inset 0 1px 3px rgba(0,0,0,0.3)",
        }}
      >
        {/* Animated fill */}
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${gradient}`}
          initial={{ width: 0 }}
          animate={{ width: `${milestone.targetProgress}%` }}
          transition={{ delay: 0.9 + index * 0.1, duration: 0.8, ease: "easeOut" }}
          style={{
            boxShadow: `0 0 10px ${accentColor}60, inset 0 1px 0 rgba(255,255,255,0.2)`,
          }}
        />

        {/* Glow overlay */}
        <motion.div
          className="absolute inset-0 rounded-full pointer-events-none"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${accentColor}20 50%, transparent 100%)`,
          }}
        />
      </div>

      {/* Target percentage */}
      <motion.span
        className="text-xs font-mono font-bold mt-2"
        style={{ color: accentColor }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 + index * 0.1 }}
      >
        {milestone.targetProgress}%
      </motion.span>

      {/* Deliverables tooltip-style text */}
      <div className="mt-1 flex flex-wrap justify-center gap-1">
        {milestone.keyDeliverables.slice(0, 2).map((deliverable) => (
          <span
            key={deliverable}
            className="text-[8px] text-white/30 px-1.5 py-0.5 rounded"
            style={{ background: "rgba(255,255,255,0.03)" }}
          >
            {deliverable}
          </span>
        ))}
      </div>
    </motion.div>
  );
});

export default MilestoneBar;
