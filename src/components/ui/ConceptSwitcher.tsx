"use client";

import { motion } from "framer-motion";
import { Sparkles, Brain, Film } from "lucide-react";

export type ConceptType = "nebula" | "neural" | "projector";

interface ConceptSwitcherProps {
  current: ConceptType;
  onChange: (concept: ConceptType) => void;
}

const concepts = [
  {
    id: "nebula" as const,
    name: "Nebula",
    icon: Sparkles,
    color: "#8b5cf6",
    description: "Cosmic",
  },
  {
    id: "neural" as const,
    name: "Neural",
    icon: Brain,
    color: "#06b6d4",
    description: "AI Network",
  },
  {
    id: "projector" as const,
    name: "Cinema",
    icon: Film,
    color: "#ffc864",
    description: "Projector",
  },
];

export default function ConceptSwitcher({
  current,
  onChange,
}: ConceptSwitcherProps) {
  return (
    <motion.div
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 }}
    >
      <div
        className="flex items-center gap-2 p-2 rounded-2xl"
        style={{
          background: "rgba(0,0,0,0.7)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
        }}
      >
        {/* Label */}
        <span className="text-white/30 text-xs font-medium uppercase tracking-wider px-3">
          Theme
        </span>

        <div className="w-px h-6 bg-white/10" />

        {concepts.map((concept) => {
          const Icon = concept.icon;
          const isActive = current === concept.id;

          return (
            <motion.button
              key={concept.id}
              onClick={() => onChange(concept.id)}
              className={`relative flex items-center gap-2.5 px-5 py-2.5 rounded-xl transition-all duration-300 ${
                isActive
                  ? "text-white"
                  : "text-white/40 hover:text-white/70"
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isActive && (
                <motion.div
                  className="absolute inset-0 rounded-xl"
                  style={{
                    background: `linear-gradient(135deg, ${concept.color}30, ${concept.color}10)`,
                    border: `1px solid ${concept.color}40`,
                    boxShadow: `0 0 20px ${concept.color}20`,
                  }}
                  layoutId="activeConcept"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <Icon
                size={18}
                className="relative z-10"
                style={{ color: isActive ? concept.color : undefined }}
              />
              <span className="relative z-10 text-sm font-medium">
                {concept.name}
              </span>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
