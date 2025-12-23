"use client";

import { memo, useState, useEffect, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CinematicEntryProps {
  children: ReactNode;
  onComplete?: () => void;
}

// Phase timing in milliseconds
const PHASE_TIMING = {
  curtainOpen: 800,
  projectorWarmup: 1200,
  orbitDraw: 800,
  nodesStagger: 100, // per node
  centerReveal: 600,
  totalMinimum: 2500,
};

// Duration for each countdown number in milliseconds
const COUNTDOWN_DURATION = 800;

// Countdown reel numbers component - stable, no blinking
const CountdownReel = memo(function CountdownReel({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const [count, setCount] = useState(3);
  const [cycleKey, setCycleKey] = useState(0);

  useEffect(() => {
    if (count > 0) {
      // Wait for circle animation to complete, then show next number
      const timer = setTimeout(() => {
        setCount(count - 1);
        setCycleKey((k) => k + 1); // Reset circle animation
      }, COUNTDOWN_DURATION);
      return () => clearTimeout(timer);
    } else {
      // Countdown finished
      const timer = setTimeout(onComplete, 200);
      return () => clearTimeout(timer);
    }
  }, [count, onComplete]);

  // Calculate circumference for SVG circle (2 * PI * r)
  const radius = 120;
  const circumference = 2 * Math.PI * radius;

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* Film countdown circle - always visible */}
      <div className="relative w-64 h-64">
        {/* Background ring (track) */}
        <svg className="absolute inset-0 w-full h-full -rotate-90">
          <circle
            cx="128"
            cy="128"
            r={radius}
            fill="none"
            stroke="rgba(255,200,100,0.15)"
            strokeWidth="4"
          />
          {/* Animated progress ring */}
          {count > 0 && (
            <motion.circle
              key={cycleKey}
              cx="128"
              cy="128"
              r={radius}
              fill="none"
              stroke="rgba(255,200,100,0.8)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: COUNTDOWN_DURATION / 1000, ease: "linear" }}
              style={{
                filter: "drop-shadow(0 0 6px rgba(255,200,100,0.5))",
              }}
            />
          )}
        </svg>

        {/* Cross marks - static */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="absolute w-full h-0.5 bg-amber-500/20" />
          <div className="absolute w-0.5 h-full bg-amber-500/20" />
          {/* Diagonal crosses */}
          <div className="absolute w-full h-0.5 bg-amber-500/10 rotate-45" />
          <div className="absolute w-full h-0.5 bg-amber-500/10 -rotate-45" />
        </div>

        {/* Inner decorative ring */}
        <div
          className="absolute inset-8 rounded-full border border-amber-500/20"
        />

        {/* Number - subtle scale animation on change */}
        <AnimatePresence mode="wait">
          <motion.span
            key={count}
            className="absolute inset-0 flex items-center justify-center text-8xl font-bold"
            style={{
              color: "#ffc864",
              textShadow: "0 0 40px rgba(255,200,100,0.6)",
              fontFamily: "monospace",
            }}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.1, opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            {count > 0 ? count : ""}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Film grain - static */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          mixBlendMode: "overlay",
        }}
      />

      {/* Corner film marks - static */}
      {[0, 1, 2, 3].map((corner) => (
        <div
          key={corner}
          className="absolute w-8 h-8"
          style={{
            top: corner < 2 ? "20%" : undefined,
            bottom: corner >= 2 ? "20%" : undefined,
            left: corner % 2 === 0 ? "20%" : undefined,
            right: corner % 2 === 1 ? "20%" : undefined,
          }}
        >
          <div className="w-full h-0.5 bg-amber-500/30 absolute top-1/2" />
          <div className="h-full w-0.5 bg-amber-500/30 absolute left-1/2" />
        </div>
      ))}
    </motion.div>
  );
});

// Projector warmup effect
const ProjectorWarmup = memo(function ProjectorWarmup({
  isActive,
}: {
  isActive: boolean;
}) {
  if (!isActive) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[90] pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Projector light source */}
      <motion.div
        className="absolute left-[10%] top-[20%] w-4 h-4 rounded-full bg-amber-300"
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: [0, 1, 1.2, 1],
          opacity: [0, 1, 1, 0.8],
        }}
        transition={{ duration: 0.8 }}
        style={{
          boxShadow: "0 0 60px 30px rgba(255,200,100,0.4)",
        }}
      />

      {/* Light beam expanding */}
      <motion.div
        className="absolute left-[10%] top-[20%] origin-top-left"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: [0, 0.3, 0.2], scale: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        style={{
          width: "150vw",
          height: "150vh",
          background:
            "conic-gradient(from 30deg at 0% 0%, transparent 0deg, rgba(255,200,100,0.08) 15deg, rgba(255,200,100,0.12) 30deg, rgba(255,200,100,0.08) 45deg, transparent 60deg)",
        }}
      />

      {/* Dust particles in beam */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-amber-200"
          style={{
            width: 1 + Math.random() * 2,
            height: 1 + Math.random() * 2,
            left: `${15 + Math.random() * 50}%`,
            top: `${25 + Math.random() * 40}%`,
          }}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 0.4, 0],
            x: [0, 100 + Math.random() * 200],
            y: [0, 50 + Math.random() * 100],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            delay: 0.5 + Math.random() * 0.5,
            ease: "linear",
          }}
        />
      ))}
    </motion.div>
  );
});

// Curtain opening effect - stable during countdown, animates only when isOpen changes to true
const CurtainReveal = memo(function CurtainReveal({
  isOpen,
  isVisible,
}: {
  isOpen: boolean;
  isVisible: boolean;
}) {
  if (!isVisible) return null;

  return (
    <>
      {/* Left curtain */}
      <motion.div
        className="fixed left-0 top-0 bottom-0 z-[95]"
        style={{
          width: "55%",
          background:
            "linear-gradient(90deg, #1a0505 0%, #2d0808 80%, #3d0a0a 100%)",
          boxShadow: "inset -20px 0 60px rgba(0,0,0,0.5)",
        }}
        initial={false}
        animate={{ x: isOpen ? "-100%" : "0%" }}
        transition={isOpen ? { duration: 1.2, ease: [0.76, 0, 0.24, 1] } : { duration: 0 }}
      >
        {/* Curtain folds */}
        <div
          className="absolute inset-0"
          style={{
            background: `repeating-linear-gradient(
              90deg,
              transparent 0px,
              rgba(0,0,0,0.2) 20px,
              transparent 40px
            )`,
          }}
        />
        {/* Gold trim */}
        <div
          className="absolute right-0 top-0 bottom-0 w-3"
          style={{
            background:
              "linear-gradient(180deg, #8b6914 0%, #d4a84b 20%, #8b6914 40%, #d4a84b 60%, #8b6914 80%, #d4a84b 100%)",
            boxShadow: "0 0 20px rgba(212,168,75,0.3)",
          }}
        />
      </motion.div>

      {/* Right curtain */}
      <motion.div
        className="fixed right-0 top-0 bottom-0 z-[95]"
        style={{
          width: "55%",
          background:
            "linear-gradient(270deg, #1a0505 0%, #2d0808 80%, #3d0a0a 100%)",
          boxShadow: "inset 20px 0 60px rgba(0,0,0,0.5)",
        }}
        initial={false}
        animate={{ x: isOpen ? "100%" : "0%" }}
        transition={isOpen ? { duration: 1.2, ease: [0.76, 0, 0.24, 1] } : { duration: 0 }}
      >
        {/* Curtain folds */}
        <div
          className="absolute inset-0"
          style={{
            background: `repeating-linear-gradient(
              90deg,
              transparent 0px,
              rgba(0,0,0,0.2) 20px,
              transparent 40px
            )`,
          }}
        />
        {/* Gold trim */}
        <div
          className="absolute left-0 top-0 bottom-0 w-3"
          style={{
            background:
              "linear-gradient(180deg, #8b6914 0%, #d4a84b 20%, #8b6914 40%, #d4a84b 60%, #8b6914 80%, #d4a84b 100%)",
            boxShadow: "0 0 20px rgba(212,168,75,0.3)",
          }}
        />
      </motion.div>
    </>
  );
});

// Main entry sequence orchestrator
export const CinematicEntry = memo(function CinematicEntry({
  children,
  onComplete,
}: CinematicEntryProps) {
  const [phase, setPhase] = useState<
    "countdown" | "curtains" | "warmup" | "complete"
  >("countdown");

  const handleCountdownComplete = () => {
    // Countdown finished, now open curtains
    setPhase("curtains");

    // After curtains fully open, show warmup
    setTimeout(() => {
      setPhase("warmup");
    }, 1400); // Wait for curtain animation (1.2s) + buffer

    // Complete the sequence
    setTimeout(() => {
      setPhase("complete");
      onComplete?.();
    }, PHASE_TIMING.totalMinimum);
  };

  const showCurtains = phase === "countdown" || phase === "curtains";
  const curtainsOpen = phase === "curtains";

  return (
    <>
      {/* Main content - always rendered but may be hidden */}
      <motion.div
        className="w-full h-full"
        initial={{ opacity: 0 }}
        animate={{
          opacity: phase === "complete" || phase === "warmup" ? 1 : 0,
        }}
        transition={{ duration: 0.5 }}
      >
        {children}
      </motion.div>

      {/* Countdown reel - appears on top of closed curtains */}
      <AnimatePresence>
        {phase === "countdown" && (
          <CountdownReel onComplete={handleCountdownComplete} />
        )}
      </AnimatePresence>

      {/* Curtain reveal - stable during countdown, spreads after */}
      <CurtainReveal isOpen={curtainsOpen} isVisible={showCurtains} />

      {/* Projector warmup effect */}
      <AnimatePresence>
        {phase === "warmup" && <ProjectorWarmup isActive={true} />}
      </AnimatePresence>
    </>
  );
});

// Context to share entry phase with child components
export type EntryPhase =
  | "countdown"
  | "curtains"
  | "warmup"
  | "nodes"
  | "complete";

// Export phase timing for use in other components
export { PHASE_TIMING };
