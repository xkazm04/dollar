"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { Project } from "@/data/projects";

interface CinemaCenterProps {
  selectedProject: Project | null;
}

export const CinemaCenter = memo(function CinemaCenter({
  selectedProject,
}: CinemaCenterProps) {
  // Don't render when projecting
  if (selectedProject) return null;

  return (
    <motion.div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="text-center relative"
      >
        {/* Spotlight effect */}
        <motion.div
          className="absolute -inset-16 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at center, rgba(255,200,100,0.08) 0%, transparent 60%)",
          }}
          animate={{ opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        {/* Frame */}
        <motion.div
          className="absolute -inset-10 rounded-xl pointer-events-none"
          style={{
            border: "2px solid rgba(255,200,100,0.1)",
            boxShadow: "inset 0 0 40px rgba(255,200,100,0.03)",
          }}
        />

        <motion.h1
          className="text-6xl font-black tracking-tight relative"
          style={{
            background: "linear-gradient(135deg, #fff 0%, #ffc864 50%, #ff9500 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter: "drop-shadow(0 0 25px rgba(255,200,100,0.3))",
          }}
        >
          DOLLAR
        </motion.h1>
        <motion.h2
          className="text-3xl font-light tracking-[0.25em] -mt-1"
          style={{
            color: "#ffc864",
            textShadow: "0 0 30px rgba(255,200,100,0.4)",
          }}
        >
          STORE
        </motion.h2>

        <motion.p
          className="text-amber-200/25 text-xs mt-5 tracking-[0.12em] uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Select a feature
        </motion.p>
      </motion.div>
    </motion.div>
  );
});
