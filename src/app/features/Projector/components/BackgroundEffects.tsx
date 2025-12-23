"use client";

import { memo, useMemo } from "react";
import { motion } from "framer-motion";

// Film grain overlay - static, no animations needed
export const FilmGrain = memo(function FilmGrain() {
  return (
    <div
      className="absolute inset-0 pointer-events-none z-50 opacity-[0.025]"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        mixBlendMode: "overlay",
        willChange: "auto",
      }}
    />
  );
});

// Dust particles - memoized with reduced count for performance
export const DustParticles = memo(function DustParticles({
  isProjecting,
  mousePos,
}: {
  isProjecting: boolean;
  mousePos: { x: number; y: number };
}) {
  const particles = useMemo(() => {
    // Reduced particle count for better performance
    return Array.from({ length: 15 }, (_, i) => ({
      id: i,
      startX: 25 + Math.random() * 20,
      startY: 30 + Math.random() * 40,
      size: 1 + Math.random() * 1.5,
      duration: 12 + Math.random() * 10,
      delay: Math.random() * 6,
    }));
  }, []);

  if (!isProjecting) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-amber-100"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.startX}%`,
            top: `${particle.startY}%`,
            willChange: "transform, opacity",
          }}
          initial={{ opacity: 0, x: 0, y: 0 }}
          animate={{
            x: [0, 150 + mousePos.x * -50, 350 + mousePos.x * -100, 500],
            y: [0, -30 + mousePos.y * -50, 15 + mousePos.y * -100, -20],
            opacity: [0, 0.3, 0.25, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
});

// Cinema curtain edges - static decorations
export const CinemaCurtains = memo(function CinemaCurtains() {
  return (
    <>
      <div
        className="absolute left-0 top-0 bottom-0 w-12 pointer-events-none z-30"
        style={{
          background: "linear-gradient(90deg, #080505 0%, transparent 100%)",
        }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-12 pointer-events-none z-30"
        style={{
          background: "linear-gradient(270deg, #080505 0%, transparent 100%)",
        }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-6 pointer-events-none z-30"
        style={{
          background: "linear-gradient(180deg, #080505 0%, transparent 100%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-6 pointer-events-none z-30"
        style={{
          background: "linear-gradient(0deg, #080505 0%, transparent 100%)",
        }}
      />
    </>
  );
});

// Ambient glow background with Dynamic Spotlight
export const AmbientGlow = memo(function AmbientGlow({
  orbitCenterX,
  hasSelection,
  mousePos,
}: {
  orbitCenterX: number;
  hasSelection: boolean;
  mousePos: { x: number; y: number };
}) {
  return (
    <>
      {/* Base ambient glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          background: hasSelection
            ? `radial-gradient(ellipse at ${orbitCenterX}% 50%, rgba(255,200,100,0.04) 0%, transparent 40%)`
            : "radial-gradient(ellipse at 50% 50%, rgba(255,200,100,0.03) 0%, transparent 50%)",
        }}
        transition={{ duration: 0.6 }}
        style={{ willChange: "background" }}
      />

      {/* Dynamic Spotlight following mouse */}
      <motion.div
        className="absolute inset-0 pointer-events-none mix-blend-screen"
        animate={{
          background: `radial-gradient(circle 400px at ${50 + mousePos.x * 20}% ${50 + mousePos.y * 20}%, rgba(255,200,100,0.03), transparent 100%)`
        }}
        transition={{ type: "tween", ease: "linear", duration: 0.2 }}
      />
    </>
  );
});
