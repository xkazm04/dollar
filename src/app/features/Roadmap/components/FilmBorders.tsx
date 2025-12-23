"use client";

import { memo } from "react";
import { motion } from "framer-motion";

interface FilmBorderProps {
  position: "left" | "right";
}

const FilmBorder = memo(function FilmBorder({ position }: FilmBorderProps) {
  return (
    <div
      className={`fixed top-0 bottom-0 w-5 flex flex-col justify-around py-4 z-40 ${
        position === "left" ? "left-0" : "right-0"
      }`}
      style={{
        background: "linear-gradient(to bottom, #1a1a1a, #0c0c0c, #1a1a1a)",
      }}
    >
      {/* Film strip texture */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent 0px, rgba(30,30,30,0.5) 2px, transparent 4px)`,
        }}
      />

      {/* Metallic sheen animation */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(${position === "left" ? "90deg" : "270deg"}, transparent 0%, rgba(255,255,255,0.03) 50%, transparent 100%)`,
        }}
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Sprocket holes */}
      {Array.from({ length: 20 }, (_, i) => (
        <div
          key={i}
          className="relative w-2.5 h-3 mx-auto rounded-sm overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #080808 0%, #050505 50%, #0a0a0a 100%)",
            boxShadow: `inset 0 1px 2px rgba(255,255,255,0.04), inset 0 -1px 1px rgba(0,0,0,0.8)`,
          }}
        />
      ))}
    </div>
  );
});

export const FilmBorders = memo(function FilmBorders() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.1 }}
    >
      <FilmBorder position="left" />
      <FilmBorder position="right" />
    </motion.div>
  );
});

export default FilmBorders;
