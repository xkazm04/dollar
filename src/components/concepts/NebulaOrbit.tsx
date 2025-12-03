"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Project } from "@/data/projects";
import { ExternalLink, X } from "lucide-react";
import { OrbitMode } from "@/components/ui/OrbitModeSwitcher";

interface NebulaOrbitProps {
  projects: Project[];
  orbitMode: OrbitMode;
}

// Check if a point is within the exclusion zone (center area where main content is)
// Returns true if the point should be hidden/dimmed
function isInCenterZone(x: number, y: number, orbitRadius: number = 380): boolean {
  // x, y are in percentages (0-100)
  // Convert to distance from center (50, 50)
  const dx = x - 50;
  const dy = y - 50;
  // Approximate: viewport is roughly 1920x1080, so 1% ~ 19.2px width, 10.8px height
  // Orbit radius 380px + node size 48px margin = ~430px from center
  // As percentage of typical viewport: ~45% horizontally, ~80% vertically
  // Use a circular zone of roughly 42% from center
  const distFromCenter = Math.sqrt(dx * dx + dy * dy);
  return distFromCenter < 38; // Percentage units - covers center + orbit area
}

// Twinkling stars field - reduced count and avoiding center area
function StarField() {
  const stars = useMemo(() => {
    const allStars = [];
    let attempts = 0;
    // Reduced from 200 to 100
    while (allStars.length < 100 && attempts < 300) {
      attempts++;
      const x = Math.random() * 100;
      const y = Math.random() * 100;

      // Skip stars in center zone entirely
      if (isInCenterZone(x, y)) continue;

      allStars.push({
        id: allStars.length,
        x,
        y,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.2,
        twinkleDuration: 2 + Math.random() * 4,
        twinkleDelay: Math.random() * 5,
      });
    }
    return allStars;
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
          }}
          animate={{
            opacity: [star.opacity, star.opacity * 2.5, star.opacity],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: star.twinkleDuration,
            delay: star.twinkleDelay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// Cosmic dust clouds - subtle animated nebula wisps - reduced and positioned at edges
function CosmicDust() {
  const clouds = useMemo(() => {
    // Reduced from 8 to 4, positioned only in corners/edges
    return [
      { id: 0, x: 8, y: 15, size: 220, color: "139,92,246", opacity: 0.04 },
      { id: 1, x: 92, y: 20, size: 180, color: "6,182,212", opacity: 0.035 },
      { id: 2, x: 10, y: 85, size: 200, color: "236,72,153", opacity: 0.03 },
      { id: 3, x: 88, y: 80, size: 190, color: "139,92,246", opacity: 0.035 },
    ];
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {clouds.map((cloud) => (
        <motion.div
          key={cloud.id}
          className="absolute rounded-full blur-3xl"
          style={{
            left: `${cloud.x}%`,
            top: `${cloud.y}%`,
            width: cloud.size,
            height: cloud.size,
            background: `radial-gradient(circle, rgba(${cloud.color},${cloud.opacity}) 0%, transparent 70%)`,
            transform: "translate(-50%, -50%)",
          }}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -20, 10, 0],
            scale: [1, 1.1, 0.95, 1],
            opacity: [cloud.opacity, cloud.opacity * 1.5, cloud.opacity * 0.8, cloud.opacity],
          }}
          transition={{
            duration: 20 + cloud.id * 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// Aurora borealis effect at edges
function AuroraEffect() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Top aurora */}
      <motion.div
        className="absolute -top-20 left-0 right-0 h-64"
        style={{
          background: "linear-gradient(180deg, rgba(139,92,246,0.15) 0%, rgba(6,182,212,0.08) 50%, transparent 100%)",
          filter: "blur(40px)",
        }}
        animate={{
          opacity: [0.3, 0.6, 0.3],
          scaleY: [1, 1.2, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      {/* Bottom subtle glow */}
      <motion.div
        className="absolute -bottom-20 left-0 right-0 h-48"
        style={{
          background: "linear-gradient(0deg, rgba(236,72,153,0.1) 0%, transparent 100%)",
          filter: "blur(60px)",
        }}
        animate={{
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}

// Floating particles that drift slowly - reduced count and avoiding center
function DriftingParticles() {
  const particles = useMemo(() => {
    const allParticles = [];
    let attempts = 0;
    // Reduced from 30 to 15
    while (allParticles.length < 15 && attempts < 50) {
      attempts++;
      const x = Math.random() * 100;
      const y = Math.random() * 100;

      // Skip particles in center zone
      if (isInCenterZone(x, y)) continue;

      allParticles.push({
        id: allParticles.length,
        x,
        y,
        size: 2 + Math.random() * 3,
        color: allParticles.length % 2 === 0 ? "#a78bfa" : "#22d3ee",
        duration: 15 + Math.random() * 20,
      });
    }
    return allParticles;
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
            background: particle.color,
            boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
            opacity: 0.4,
          }}
          animate={{
            x: [0, 50, -30, 20, 0],
            y: [0, -40, 20, -60, 0],
            opacity: [0.2, 0.5, 0.3, 0.6, 0.2],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// Orbit item component - larger for future logos, grayed out if not complete
function OrbitItem({
  project,
  index,
  total,
  isSelected,
  hasSelection,
  onClick,
  orbitRadius,
}: {
  project: Project;
  index: number;
  total: number;
  isSelected: boolean;
  hasSelection: boolean;
  onClick: () => void;
  orbitRadius: number;
}) {
  const angle = (index / total) * 360 - 90; // Start from top
  const Icon = project.icon;
  const itemSize = 96; // Larger size for logos
  const isCompleted = project.status === "live";
  const isGrayed = !isCompleted;

  // Spotlight effect: dim non-selected nodes when something is selected
  const isDimmed = hasSelection && !isSelected;

  return (
    <motion.div
      className="absolute"
      style={{
        left: "50%",
        top: "50%",
      }}
      animate={{
        x: Math.cos((angle * Math.PI) / 180) * orbitRadius - itemSize / 2,
        y: Math.sin((angle * Math.PI) / 180) * orbitRadius - itemSize / 2,
        scale: isSelected ? 1.2 : 1,
        filter: isDimmed ? "blur(2px)" : "blur(0px)",
        opacity: isDimmed ? 0.3 : 1,
      }}
      transition={{
        x: { duration: 0.5 },
        y: { duration: 0.5 },
        scale: { type: "spring", stiffness: 300, damping: 20 },
        filter: { duration: 0.4 },
        opacity: { duration: 0.4 },
      }}
    >
      <motion.button
        data-testid={`orbit-node-${project.id}`}
        onClick={onClick}
        className={`relative flex items-center justify-center cursor-pointer transition-all duration-500 ${
          isSelected ? "z-30" : "z-10"
        }`}
        style={{
          width: itemSize,
          height: itemSize,
        }}
        whileHover={!isDimmed ? { scale: 1.15 } : {}}
        whileTap={!isDimmed ? { scale: 0.95 } : {}}
      >
        {/* Radial glow burst for selected node */}
        <AnimatePresence>
          {isSelected && (
            <motion.div
              className="absolute rounded-2xl pointer-events-none"
              style={{
                width: itemSize + 60,
                height: itemSize + 60,
                left: -30,
                top: -30,
                background: `radial-gradient(circle, ${project.accentColor}50 0%, ${project.accentColor}20 40%, transparent 70%)`,
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: [1, 1.4, 1.2],
                opacity: [0, 1, 0.8],
              }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{
                duration: 0.5,
                ease: "easeOut",
              }}
            />
          )}
        </AnimatePresence>

        {/* Pulsing glow ring for selected */}
        {isSelected && (
          <motion.div
            className="absolute rounded-2xl pointer-events-none"
            style={{
              width: itemSize + 40,
              height: itemSize + 40,
              left: -20,
              top: -20,
              border: `2px solid ${project.accentColor}`,
            }}
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.6, 0.3, 0.6],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}

        {/* Glow backdrop - only for selected or completed */}
        {(isSelected || isCompleted) && !isDimmed && (
          <motion.div
            className="absolute inset-0 rounded-2xl"
            style={{
              background: `radial-gradient(circle, ${project.accentColor}30 0%, transparent 70%)`,
            }}
            animate={isSelected ? {
              scale: [1, 1.3, 1],
              opacity: [0.5, 0.8, 0.5],
            } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}

        {/* Main container - solid background, always on top */}
        <motion.div
          className={`relative w-full h-full rounded-2xl flex flex-col items-center justify-center gap-1 transition-all duration-300 ${
            isSelected
              ? "border-2"
              : isGrayed
                ? "border border-white/20"
                : "border border-white/15 hover:border-white/25"
          }`}
          style={{
            background: isSelected
              ? `linear-gradient(135deg, #0a0a12 0%, #0f0f1a 100%)`
              : isGrayed
                ? "#050508"
                : "linear-gradient(135deg, #0a0a12 0%, #0d0d16 100%)",
            borderColor: isSelected ? `${project.accentColor}80` : undefined,
            boxShadow: isSelected
              ? `0 0 60px ${project.accentColor}60, 0 0 100px ${project.accentColor}30, inset 0 0 30px ${project.accentColor}10`
              : isGrayed
                ? "0 4px 20px rgba(0,0,0,0.5)"
                : "0 8px 32px rgba(0,0,0,0.6)",
            filter: isGrayed && !isSelected && !isDimmed ? "grayscale(100%)" : "none",
            opacity: isGrayed && !isSelected && !isDimmed ? 0.6 : 1,
          }}
          animate={isSelected ? {
            boxShadow: [
              `0 0 60px ${project.accentColor}60, 0 0 100px ${project.accentColor}30, inset 0 0 30px ${project.accentColor}10`,
              `0 0 80px ${project.accentColor}70, 0 0 120px ${project.accentColor}40, inset 0 0 40px ${project.accentColor}15`,
              `0 0 60px ${project.accentColor}60, 0 0 100px ${project.accentColor}30, inset 0 0 30px ${project.accentColor}10`,
            ]
          } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Icon
            size={36}
            style={{
              color: isSelected
                ? project.accentColor
                : isGrayed
                  ? "rgba(255,255,255,0.65)"
                  : "#fff"
            }}
            className="drop-shadow-lg transition-colors duration-300"
          />

          {/* App short name */}
          <span
            className="text-xs font-semibold tracking-wide transition-colors duration-300"
            style={{
              color: isSelected
                ? project.accentColor
                : isGrayed
                  ? "rgba(255,255,255,0.7)"
                  : "rgba(255,255,255,0.7)"
            }}
          >
            {project.shortName}
          </span>

          {project.status === "live" && (
            <motion.div
              className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0a0a0f]"
              animate={{
                scale: [1, 1.3, 1],
                boxShadow: ["0 0 0 0 rgba(34,197,94,0.7)", "0 0 0 8px rgba(34,197,94,0)", "0 0 0 0 rgba(34,197,94,0.7)"]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          )}
        </motion.div>
      </motion.button>
    </motion.div>
  );
}

// Text-based orbit item for featured mode - larger, text-only nodes
function TextOrbitItem({
  project,
  index,
  total,
  isSelected,
  hasSelection,
  onClick,
  orbitRadius,
}: {
  project: Project;
  index: number;
  total: number;
  isSelected: boolean;
  hasSelection: boolean;
  onClick: () => void;
  orbitRadius: number;
}) {
  const angle = (index / total) * 360 - 90; // Start from top
  const itemWidth = 160; // Wider for text
  const itemHeight = 80;
  const isCompleted = project.status === "live";
  const isGrayed = !isCompleted;

  // Spotlight effect: dim non-selected nodes when something is selected
  const isDimmed = hasSelection && !isSelected;

  return (
    <motion.div
      className="absolute"
      style={{
        left: "50%",
        top: "50%",
      }}
      animate={{
        x: Math.cos((angle * Math.PI) / 180) * orbitRadius - itemWidth / 2,
        y: Math.sin((angle * Math.PI) / 180) * orbitRadius - itemHeight / 2,
        scale: isSelected ? 1.15 : 1,
        filter: isDimmed ? "blur(2px)" : "blur(0px)",
        opacity: isDimmed ? 0.3 : 1,
      }}
      transition={{
        x: { duration: 0.5 },
        y: { duration: 0.5 },
        scale: { type: "spring", stiffness: 300, damping: 20 },
        filter: { duration: 0.4 },
        opacity: { duration: 0.4 },
      }}
    >
      <motion.button
        data-testid={`orbit-node-featured-${project.id}`}
        onClick={onClick}
        className={`relative flex items-center justify-center cursor-pointer transition-all duration-500 ${
          isSelected ? "z-30" : "z-10"
        }`}
        style={{
          width: itemWidth,
          height: itemHeight,
        }}
        whileHover={!isDimmed ? { scale: 1.08 } : {}}
        whileTap={!isDimmed ? { scale: 0.95 } : {}}
      >
        {/* Radial glow burst for selected node */}
        <AnimatePresence>
          {isSelected && (
            <motion.div
              className="absolute rounded-2xl pointer-events-none"
              style={{
                width: itemWidth + 60,
                height: itemHeight + 60,
                left: -30,
                top: -30,
                background: `radial-gradient(ellipse, ${project.accentColor}50 0%, ${project.accentColor}20 40%, transparent 70%)`,
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: [1, 1.3, 1.15],
                opacity: [0, 1, 0.8],
              }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{
                duration: 0.5,
                ease: "easeOut",
              }}
            />
          )}
        </AnimatePresence>

        {/* Pulsing glow ring for selected */}
        {isSelected && (
          <motion.div
            className="absolute rounded-2xl pointer-events-none"
            style={{
              width: itemWidth + 30,
              height: itemHeight + 30,
              left: -15,
              top: -15,
              border: `2px solid ${project.accentColor}`,
            }}
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.6, 0.3, 0.6],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}

        {/* Glow backdrop - only for selected or completed */}
        {(isSelected || isCompleted) && !isDimmed && (
          <motion.div
            className="absolute inset-0 rounded-2xl"
            style={{
              background: `radial-gradient(ellipse, ${project.accentColor}25 0%, transparent 70%)`,
            }}
            animate={isSelected ? {
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.8, 0.5],
            } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}

        {/* Main container - solid background */}
        <motion.div
          className={`relative w-full h-full rounded-2xl flex items-center justify-center transition-all duration-300 ${
            isSelected
              ? "border-2"
              : isGrayed
                ? "border border-white/20"
                : "border border-white/15 hover:border-white/25"
          }`}
          style={{
            background: isSelected
              ? `linear-gradient(135deg, #0a0a12 0%, #0f0f1a 100%)`
              : isGrayed
                ? "#050508"
                : "linear-gradient(135deg, #0a0a12 0%, #0d0d16 100%)",
            borderColor: isSelected ? `${project.accentColor}80` : undefined,
            boxShadow: isSelected
              ? `0 0 60px ${project.accentColor}50, 0 0 100px ${project.accentColor}25, inset 0 0 30px ${project.accentColor}10`
              : isGrayed
                ? "0 4px 20px rgba(0,0,0,0.5)"
                : "0 8px 32px rgba(0,0,0,0.6)",
            filter: isGrayed && !isSelected && !isDimmed ? "grayscale(100%)" : "none",
            opacity: isGrayed && !isSelected && !isDimmed ? 0.6 : 1,
          }}
          animate={isSelected ? {
            boxShadow: [
              `0 0 60px ${project.accentColor}50, 0 0 100px ${project.accentColor}25, inset 0 0 30px ${project.accentColor}10`,
              `0 0 80px ${project.accentColor}60, 0 0 120px ${project.accentColor}35, inset 0 0 40px ${project.accentColor}15`,
              `0 0 60px ${project.accentColor}50, 0 0 100px ${project.accentColor}25, inset 0 0 30px ${project.accentColor}10`,
            ]
          } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {/* Project name - styled text */}
          <span
            className="text-xl font-bold tracking-wide transition-colors duration-300"
            style={{
              color: isSelected
                ? project.accentColor
                : isGrayed
                  ? "rgba(255,255,255,0.7)"
                  : "#fff",
              textShadow: isSelected
                ? `0 0 20px ${project.accentColor}60`
                : "none",
            }}
          >
            {project.name}
          </span>

          {project.status === "live" && (
            <motion.div
              className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0a0a0f]"
              animate={{
                scale: [1, 1.3, 1],
                boxShadow: ["0 0 0 0 rgba(34,197,94,0.7)", "0 0 0 8px rgba(34,197,94,0)", "0 0 0 0 rgba(34,197,94,0.7)"]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          )}
        </motion.div>
      </motion.button>
    </motion.div>
  );
}

// Orbit focus aura - subtle lighting effect around the orbit area
function OrbitAura({ radius }: { radius: number }) {
  return (
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
      {/* Outer shadow/vignette - darkens edges beyond orbit */}
      <div
        className="absolute rounded-full"
        style={{
          width: (radius + 150) * 2,
          height: (radius + 150) * 2,
          left: -(radius + 150),
          top: -(radius + 150),
          background: `radial-gradient(circle, transparent 0%, transparent ${Math.round((radius / (radius + 150)) * 100)}%, rgba(5,5,8,0.4) ${Math.round((radius / (radius + 150)) * 100) + 15}%, rgba(5,5,8,0.7) 100%)`,
        }}
      />
      {/* Inner glow ring - subtle highlight at orbit boundary */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: radius * 2 + 100,
          height: radius * 2 + 100,
          left: -radius - 50,
          top: -radius - 50,
          background: `radial-gradient(circle, transparent 70%, rgba(139,92,246,0.04) 85%, rgba(6,182,212,0.03) 95%, transparent 100%)`,
        }}
        animate={{
          opacity: [0.6, 1, 0.6],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

// Animated orbit rings
function OrbitRings({ radius }: { radius: number }) {
  return (
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
      {/* Main orbit ring */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: radius * 2,
          height: radius * 2,
          left: -radius,
          top: -radius,
          border: "1px solid rgba(139,92,246,0.15)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
      />

      {/* Inner decorative ring */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: radius * 2 - 60,
          height: radius * 2 - 60,
          left: -radius + 30,
          top: -radius + 30,
          border: "1px dashed rgba(6,182,212,0.1)",
        }}
        animate={{ rotate: -360 }}
        transition={{ duration: 180, repeat: Infinity, ease: "linear" }}
      />

      {/* Outer decorative ring */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: radius * 2 + 80,
          height: radius * 2 + 80,
          left: -radius - 40,
          top: -radius - 40,
          border: "1px solid rgba(255,255,255,0.03)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 200, repeat: Infinity, ease: "linear" }}
      />

      {/* Orbiting accent dots */}
      {[0, 120, 240].map((startAngle, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full"
          style={{
            background: i === 0 ? "#8b5cf6" : i === 1 ? "#06b6d4" : "#ec4899",
            boxShadow: `0 0 10px ${i === 0 ? "#8b5cf6" : i === 1 ? "#06b6d4" : "#ec4899"}`,
            left: "50%",
            top: "50%",
          }}
          animate={{
            x: [
              Math.cos(((startAngle) * Math.PI) / 180) * (radius + 40),
              Math.cos(((startAngle + 360) * Math.PI) / 180) * (radius + 40),
            ],
            y: [
              Math.sin(((startAngle) * Math.PI) / 180) * (radius + 40),
              Math.sin(((startAngle + 360) * Math.PI) / 180) * (radius + 40),
            ],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

// Light beam connecting selected node to center
function LightBeam({
  selectedProject,
  selectedIndex,
  total,
  orbitRadius,
}: {
  selectedProject: Project | null;
  selectedIndex: number | null;
  total: number;
  orbitRadius: number;
}) {
  if (!selectedProject || selectedIndex === null) return null;

  const angle = (selectedIndex / total) * 360 - 90;
  const nodeX = Math.cos((angle * Math.PI) / 180) * orbitRadius;
  const nodeY = Math.sin((angle * Math.PI) / 180) * orbitRadius;

  return (
    <svg
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-5"
      style={{ width: orbitRadius * 2 + 200, height: orbitRadius * 2 + 200 }}
      viewBox={`${-orbitRadius - 100} ${-orbitRadius - 100} ${orbitRadius * 2 + 200} ${orbitRadius * 2 + 200}`}
    >
      <defs>
        <linearGradient id="beamGradientNebula" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={selectedProject.accentColor} stopOpacity="0" />
          <stop offset="30%" stopColor={selectedProject.accentColor} stopOpacity="0.6" />
          <stop offset="70%" stopColor={selectedProject.accentColor} stopOpacity="0.6" />
          <stop offset="100%" stopColor={selectedProject.accentColor} stopOpacity="0" />
        </linearGradient>
        <filter id="beamGlowNebula">
          <feGaussianBlur stdDeviation="4" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Main beam line */}
      <motion.line
        x1={0}
        y1={0}
        x2={nodeX}
        y2={nodeY}
        stroke={`url(#beamGradientNebula)`}
        strokeWidth={3}
        filter="url(#beamGlowNebula)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        exit={{ pathLength: 0, opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      />

      {/* Pulsing particle traveling along the beam */}
      <motion.circle
        r={5}
        fill={selectedProject.accentColor}
        filter="url(#beamGlowNebula)"
        initial={{ cx: 0, cy: 0, opacity: 0 }}
        animate={{
          cx: [0, nodeX, 0],
          cy: [0, nodeY, 0],
          opacity: [0.8, 1, 0.8],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </svg>
  );
}

// Center brand display - expanded for future screenshot with staggered animations
function BrandCenter({ selectedProject }: { selectedProject: Project | null }) {
  // Stagger animation variants for content reveal
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1,
        duration: 0.3,
      },
    },
  };

  const iconVariants = {
    hidden: { opacity: 0, scale: 0, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 400,
        damping: 15,
      },
    },
    exit: { opacity: 0, scale: 0, y: -20, transition: { duration: 0.2 } },
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 300,
        damping: 20,
      },
    },
    exit: { opacity: 0, y: -20, transition: { duration: 0.2 } },
  };

  const descriptionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" as const },
    },
    exit: { opacity: 0, transition: { duration: 0.15 } },
  };

  const actionVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 250,
        damping: 20,
        delay: 0.1,
      },
    },
    exit: { opacity: 0, scale: 0.8, transition: { duration: 0.15 } },
  };

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
      layout
    >
      <AnimatePresence mode="wait">
        {!selectedProject ? (
          <motion.div
            key="brand"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.3 } }}
            className="text-center"
          >
            {/* Smooth floating container using CSS transform for GPU acceleration */}
            <motion.div
              className="relative"
              animate={{
                y: [-8, 8, -8],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: [0.45, 0.05, 0.55, 0.95], // Custom smooth easing
              }}
              style={{
                willChange: "transform",
              }}
            >
              {/* Decorative halo */}
              <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full pointer-events-none"
                style={{
                  background: "radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 60%)",
                }}
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />

              <h1
                className="text-8xl font-black tracking-tight relative"
                style={{
                  background: "linear-gradient(135deg, #fff 0%, #a78bfa 40%, #22d3ee 80%, #fff 100%)",
                  backgroundSize: "200% 200%",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  filter: "drop-shadow(0 0 40px rgba(139,92,246,0.4))",
                }}
              >
                DOLLAR
              </h1>
              <h2
                className="text-5xl font-extralight tracking-[0.4em] -mt-2"
                style={{
                  background: "linear-gradient(135deg, #a78bfa 0%, #22d3ee 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  textShadow: "0 0 60px rgba(6,182,212,0.3)",
                }}
              >
                STORE
              </h2>
            </motion.div>

            <motion.p
              className="text-white/30 text-sm mt-8 tracking-[0.2em] uppercase font-light"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              Premium tools • Accessible price
            </motion.p>
          </motion.div>
        ) : (
          <motion.div
            key={selectedProject.id}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="text-center max-w-lg px-8"
          >
            {/* App icon with glow - pops in */}
            <motion.div
              variants={iconVariants}
              className={`inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-gradient-to-br ${selectedProject.gradient} mb-6`}
              style={{
                boxShadow: `0 0 60px ${selectedProject.accentColor}50`,
              }}
              animate={{
                boxShadow: [
                  `0 0 60px ${selectedProject.accentColor}50`,
                  `0 0 80px ${selectedProject.accentColor}60`,
                  `0 0 60px ${selectedProject.accentColor}50`,
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <selectedProject.icon size={48} className="text-white" />
            </motion.div>

            {/* Title slides up */}
            <motion.h2
              variants={titleVariants}
              className="text-5xl font-bold mb-4"
              style={{
                background: `linear-gradient(135deg, #fff 0%, ${selectedProject.accentColor} 100%)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {selectedProject.name}
            </motion.h2>

            {/* Description fades in */}
            <motion.p
              variants={descriptionVariants}
              className="text-white/50 text-lg leading-relaxed mb-8"
            >
              {selectedProject.description}
            </motion.p>

            {/* Screenshot placeholder area */}
            <motion.div
              variants={descriptionVariants}
              className="w-full h-48 rounded-xl mb-8 flex items-center justify-center"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px dashed rgba(255,255,255,0.1)",
              }}
            >
              <span className="text-white/20 text-sm">Screenshot coming soon</span>
            </motion.div>

            {selectedProject.status === "live" && selectedProject.url ? (
              <motion.a
                variants={actionVariants}
                href={selectedProject.url}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="launch-app-btn"
                className={`inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r ${selectedProject.gradient} text-white font-semibold text-lg`}
                style={{
                  boxShadow: `0 0 30px ${selectedProject.accentColor}40`,
                }}
                whileHover={{ scale: 1.05, boxShadow: `0 0 50px ${selectedProject.accentColor}60` }}
                whileTap={{ scale: 0.95 }}
              >
                Launch App <ExternalLink size={20} />
              </motion.a>
            ) : (
              <motion.div variants={actionVariants} className="space-y-4">
                <div className="flex items-center justify-center gap-4">
                  <div className="h-3 w-64 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full bg-gradient-to-r ${selectedProject.gradient} rounded-full`}
                      initial={{ width: 0 }}
                      animate={{ width: `${selectedProject.progress}%` }}
                      transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 }}
                    />
                  </div>
                  <span
                    className="text-lg font-mono font-semibold"
                    style={{ color: selectedProject.accentColor }}
                  >
                    {selectedProject.progress}%
                  </span>
                </div>
                <p className="text-white/30 text-sm uppercase tracking-wider">In Development</p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function NebulaOrbit({ projects, orbitMode }: NebulaOrbitProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  // Featured mode uses larger orbit to accommodate bigger text nodes
  const orbitRadius = orbitMode === "featured" ? 420 : 380;

  // Use appropriate node component based on mode
  const NodeComponent = orbitMode === "featured" ? TextOrbitItem : OrbitItem;

  // Track selection state for spotlight effect
  const hasSelection = selectedProject !== null;
  const selectedIndex = selectedProject
    ? projects.findIndex((p) => p.id === selectedProject.id)
    : null;

  return (
    <div className="relative w-full h-screen bg-[#050508] overflow-hidden">
      {/* Layered background effects */}
      <StarField />
      <CosmicDust />
      <AuroraEffect />
      <DriftingParticles />

      {/* Orbit focus aura - highlights the main content area */}
      <OrbitAura radius={orbitRadius} />

      {/* Orbit visualization */}
      <OrbitRings radius={orbitRadius} />

      {/* Light beam connecting selected node to center */}
      <AnimatePresence>
        {selectedProject && (
          <LightBeam
            selectedProject={selectedProject}
            selectedIndex={selectedIndex}
            total={projects.length}
            orbitRadius={orbitRadius}
          />
        )}
      </AnimatePresence>

      {/* Orbit items - z-20 ensures nodes are above background elements */}
      <div className="absolute left-1/2 top-1/2 z-20">
        {projects.map((project, index) => (
          <NodeComponent
            key={project.id}
            project={project}
            index={index}
            total={projects.length}
            isSelected={selectedProject?.id === project.id}
            hasSelection={hasSelection}
            onClick={() =>
              setSelectedProject(
                selectedProject?.id === project.id ? null : project
              )
            }
            orbitRadius={orbitRadius}
          />
        ))}
      </div>

      {/* Center brand */}
      <BrandCenter selectedProject={selectedProject} />

      {/* Close button when project selected */}
      <AnimatePresence>
        {selectedProject && (
          <motion.button
            data-testid="close-project-btn"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => setSelectedProject(null)}
            className="absolute top-8 left-1/2 -translate-x-1/2 p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-300 z-30"
          >
            <X size={20} className="text-white/60" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
