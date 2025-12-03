"use client";

import { memo, useId } from "react";
import { motion } from "framer-motion";
import { ProjectorBeamProps } from "../types";

export const ProjectorBeam = memo(function ProjectorBeam({
  isProjecting,
  accentColor,
  orbitCenterX,
}: ProjectorBeamProps) {
  // Unique IDs for SVG defs to avoid conflicts
  const gradientId = useId();
  const filterId = useId();

  if (!isProjecting) return null;

  return (
    <motion.div
      className="absolute pointer-events-none z-[5]"
      style={{
        left: `${orbitCenterX}%`,
        top: "50%",
        width: `${100 - orbitCenterX}%`,
        height: "80%",
        transform: "translateY(-50%)",
        willChange: "opacity",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 600 500"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.2" />
            <stop offset="20%" stopColor={accentColor} stopOpacity="0.1" />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0.03" />
          </linearGradient>
          <filter id={filterId}>
            <feGaussianBlur stdDeviation="12" />
          </filter>
        </defs>
        <motion.path
          d="M 120,230 L 130,250 L 400,500 L 800,0 Z"
          fill={`url(#${gradientId})`}
          filter={`url(#${filterId})`}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.5, 0.7, 0.5] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </svg>

      {/* Light source glow */}
      <motion.div
        className="absolute rounded-full"
        style={{
          left: -30,
          top: "50%",
          width: 60,
          height: 60,
          transform: "translateY(-50%)",
          background: `radial-gradient(circle, ${accentColor}60 0%, ${accentColor}20 40%, transparent 70%)`,
          willChange: "transform, opacity",
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.8, 1, 0.8],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </motion.div>
  );
});
