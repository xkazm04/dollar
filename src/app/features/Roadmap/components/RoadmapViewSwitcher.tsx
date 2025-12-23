"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Flag, Sparkles } from "lucide-react";
import type { RoadmapView } from "../types";

interface RoadmapViewSwitcherProps {
  currentView: RoadmapView;
  onViewChange: (view: RoadmapView) => void;
}

const views: { id: RoadmapView; label: string; icon: typeof CalendarDays; color: string }[] = [
  { id: "quarterly", label: "Quarterly", icon: CalendarDays, color: "#f59e0b" },
  { id: "milestones", label: "Milestones", icon: Flag, color: "#8b5cf6" },
  { id: "features", label: "Features", icon: Sparkles, color: "#06b6d4" },
];

export const RoadmapViewSwitcher = memo(function RoadmapViewSwitcher({
  currentView,
  onViewChange,
}: RoadmapViewSwitcherProps) {
  return (
    <motion.div
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 }}
    >
      <div
        className="flex items-center gap-1 p-1.5 rounded-full"
        style={{
          background: "rgba(0,0,0,0.8)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
        }}
      >
        {views.map((view) => {
          const Icon = view.icon;
          const isActive = currentView === view.id;

          return (
            <motion.button
              key={view.id}
              onClick={() => onViewChange(view.id)}
              className="relative flex items-center gap-2 px-4 py-2 rounded-full transition-colors"
              style={{
                background: isActive
                  ? `linear-gradient(135deg, ${view.color}30, ${view.color}10)`
                  : "transparent",
                border: isActive ? `1px solid ${view.color}40` : "1px solid transparent",
                boxShadow: isActive ? `0 0 20px ${view.color}20` : "none",
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon
                size={16}
                style={{ color: isActive ? view.color : "rgba(255,255,255,0.4)" }}
              />
              <span
                className="text-sm font-medium"
                style={{ color: isActive ? view.color : "rgba(255,255,255,0.4)" }}
              >
                {view.label}
              </span>

              {isActive && (
                <motion.div
                  className="absolute inset-0 rounded-full pointer-events-none"
                  layoutId="activeViewIndicator"
                  style={{
                    border: `1px solid ${view.color}40`,
                    boxShadow: `0 0 15px ${view.color}30`,
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
});

export default RoadmapViewSwitcher;
