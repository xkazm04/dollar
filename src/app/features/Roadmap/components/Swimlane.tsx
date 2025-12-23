"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import type { SwimlaneProps } from "../types";
import { MilestoneBar } from "./MilestoneBar";

export const Swimlane = memo(function Swimlane({
  project,
  roadmap,
  index,
}: SwimlaneProps) {
  const Icon = project.icon;
  const isLive = project.status === "live";

  return (
    <motion.div
      className="flex items-stretch border-b border-white/5 group"
      style={{
        background: "rgba(255,255,255,0.01)",
      }}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 + index * 0.08 }}
      whileHover={{
        background: "rgba(255,255,255,0.03)",
      }}
    >
      {/* Project info column */}
      <motion.div
        className="w-64 flex-shrink-0 flex items-center gap-4 px-6 py-5 border-r border-white/10"
        whileHover={{ x: 4 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      >
        {/* Icon */}
        <div
          className={`w-10 h-10 rounded-lg bg-gradient-to-br ${project.gradient} flex items-center justify-center flex-shrink-0`}
          style={{
            boxShadow: `0 0 20px ${project.accentColor}40`,
          }}
        >
          <Icon size={20} className="text-white" />
        </div>

        {/* Name and status */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span
              className="font-semibold text-sm truncate"
              style={{ color: project.accentColor }}
            >
              {project.shortName}
            </span>
            {isLive && (
              <motion.div
                className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0"
                animate={{ scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            )}
          </div>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[10px] text-white/40 uppercase tracking-wider">
              {isLive ? "Live" : "In Progress"}
            </span>
            {!isLive && project.progress && (
              <span
                className="text-[10px] font-mono"
                style={{ color: project.accentColor }}
              >
                {project.progress}%
              </span>
            )}
          </div>
        </div>
      </motion.div>

      {/* Milestone columns */}
      <div className="flex-1 grid grid-cols-4">
        {roadmap.quarters.map((milestone, milestoneIndex) => (
          <div
            key={milestone.quarter}
            className="border-r border-white/5 last:border-r-0"
          >
            <MilestoneBar
              milestone={milestone}
              gradient={project.gradient}
              accentColor={project.accentColor}
              index={milestoneIndex}
            />
          </div>
        ))}
      </div>

      {/* Hover glow effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `linear-gradient(90deg, ${project.accentColor}08 0%, transparent 30%)`,
        }}
      />
    </motion.div>
  );
});

export default Swimlane;
