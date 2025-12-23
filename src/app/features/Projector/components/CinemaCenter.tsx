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
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center relative"
      >
        {/* Spotlight effect - Breathing */}
        <motion.div
          className="absolute -inset-24 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at center, rgba(255,200,100,0.12) 0%, transparent 65%)",
          }}
          animate={{
            opacity: [0.4, 0.7, 0.4],
            scale: [0.95, 1.05, 0.95]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Frame - Subtle pulse */}
        <motion.div
          className="absolute -inset-12 rounded-xl pointer-events-none"
          style={{
            border: "2px solid rgba(255,200,100,0.1)",
            boxShadow: "inset 0 0 40px rgba(255,200,100,0.03)",
          }}
          animate={{
            borderColor: ["rgba(255,200,100,0.08)", "rgba(255,200,100,0.15)", "rgba(255,200,100,0.08)"]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Main Title - Flicker Effect */}
        <motion.h1
          className="text-7xl font-black tracking-tight relative"
          style={{
            background: "linear-gradient(135deg, #fff 0%, #ffc864 50%, #ff9500 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter: "drop-shadow(0 0 35px rgba(255,200,100,0.4))",
          }}
          animate={{
            opacity: [1, 0.95, 1, 0.98, 1, 0.9, 1],
            textShadow: [
              "0 0 35px rgba(255,200,100,0.4)",
              "0 0 25px rgba(255,200,100,0.3)",
              "0 0 35px rgba(255,200,100,0.4)",
            ]
          }}
          transition={{
            duration: 0.2,
            repeat: Infinity,
            repeatType: "reverse",
            repeatDelay: 3 + Math.random() * 5
          }}
        >
          DOLLAR
        </motion.h1>

        {/* Subtitle - Steady Glow */}
        <motion.h2
          className="text-4xl font-light tracking-[0.35em] -mt-2"
          style={{
            color: "#ffc864",
            textShadow: "0 0 30px rgba(255,200,100,0.4)",
          }}
          animate={{
            textShadow: ["0 0 20px rgba(255,200,100,0.3)", "0 0 40px rgba(255,200,100,0.5)", "0 0 20px rgba(255,200,100,0.3)"]
          }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          STORE
        </motion.h2>

        <motion.p
          className="text-amber-200/40 text-xs mt-6 tracking-[0.2em] uppercase font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ delay: 0.5, duration: 3, repeat: Infinity }}
        >
          Select a feature
        </motion.p>
      </motion.div>
    </motion.div>
  );
});
