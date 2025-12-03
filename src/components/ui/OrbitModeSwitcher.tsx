"use client";

import { motion } from "framer-motion";
import { Grid3X3, LayoutList } from "lucide-react";

export type OrbitMode = "full" | "featured";

interface OrbitModeSwitcherProps {
  current: OrbitMode;
  onChange: (mode: OrbitMode) => void;
}

const modes = [
  {
    id: "full" as const,
    name: "All",
    icon: Grid3X3,
    description: "10 projects",
  },
  {
    id: "featured" as const,
    name: "Featured",
    icon: LayoutList,
    description: "5 projects",
  },
];

export default function OrbitModeSwitcher({
  current,
  onChange,
}: OrbitModeSwitcherProps) {
  return (
    <motion.div
      className="fixed bottom-8 right-8 z-50"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.2 }}
    >
      <div
        className="flex items-center gap-1 p-1.5 rounded-xl"
        style={{
          background: "rgba(0,0,0,0.7)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
        }}
      >
        {modes.map((mode) => {
          const Icon = mode.icon;
          const isActive = current === mode.id;

          return (
            <motion.button
              key={mode.id}
              onClick={() => onChange(mode.id)}
              className={`relative flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                isActive
                  ? "text-white"
                  : "text-white/40 hover:text-white/70"
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              title={mode.description}
            >
              {isActive && (
                <motion.div
                  className="absolute inset-0 rounded-lg"
                  style={{
                    background: "linear-gradient(135deg, rgba(139,92,246,0.2), rgba(6,182,212,0.15))",
                    border: "1px solid rgba(139,92,246,0.3)",
                  }}
                  layoutId="activeOrbitMode"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <Icon
                size={16}
                className="relative z-10"
              />
              <span className="relative z-10 text-xs font-medium">
                {mode.name}
              </span>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
