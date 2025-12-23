"use client";

import { memo } from "react";
import { motion } from "framer-motion";

// Film grain overlay - static texture
export const FilmGrain = memo(function FilmGrain() {
  return (
    <div
      className="absolute inset-0 pointer-events-none z-50 opacity-[0.025]"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        mixBlendMode: "overlay",
      }}
    />
  );
});

// Ambient glow - centered warm radial gradient
export const AmbientGlow = memo(function AmbientGlow() {
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background: "radial-gradient(ellipse at 50% 30%, rgba(255,200,100,0.04) 0%, transparent 60%)",
      }}
    />
  );
});

// Animated scanlines effect
export const Scanlines = memo(function Scanlines() {
  return (
    <motion.div
      className="absolute inset-0 pointer-events-none z-10 opacity-[0.04]"
      style={{
        backgroundImage: `repeating-linear-gradient(
          0deg,
          transparent,
          transparent 2px,
          rgba(0,0,0,0.8) 2px,
          rgba(0,0,0,0.8) 4px
        )`,
      }}
      animate={{
        backgroundPosition: ["0px 0px", "0px 8px"],
      }}
      transition={{
        duration: 0.5,
        repeat: Infinity,
        ease: "linear",
      }}
    />
  );
});

// Vignette - darkened edges
export const Vignette = memo(function Vignette() {
  return (
    <div
      className="absolute inset-0 pointer-events-none z-20"
      style={{
        background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.6) 100%)",
      }}
    />
  );
});

// Combined background effects with fade-in
export const BackgroundEffects = memo(function BackgroundEffects() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <AmbientGlow />
      <Scanlines />
      <Vignette />
      <FilmGrain />
    </motion.div>
  );
});

export default BackgroundEffects;
