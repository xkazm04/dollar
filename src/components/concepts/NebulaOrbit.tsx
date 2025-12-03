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
  onClick,
  orbitRadius,
}: {
  project: Project;
  index: number;
  total: number;
  isSelected: boolean;
  onClick: () => void;
  orbitRadius: number;
}) {
  const angle = (index / total) * 360 - 90; // Start from top
  const Icon = project.icon;
  const itemSize = 96; // Larger size for logos
  const isCompleted = project.status === "live";
  const isGrayed = !isCompleted;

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
      }}
      transition={{
        x: { duration: 0.5 },
        y: { duration: 0.5 },
      }}
    >
      <motion.button
        onClick={onClick}
        className={`relative flex items-center justify-center cursor-pointer transition-all duration-500 ${
          isSelected ? "z-20" : "z-10"
        }`}
        style={{
          width: itemSize,
          height: itemSize,
        }}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Glow backdrop - only for selected or completed */}
        {(isSelected || isCompleted) && (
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
        <div
          className={`relative w-full h-full rounded-2xl flex flex-col items-center justify-center gap-1 transition-all duration-300 ${
            isSelected
              ? "border-2"
              : isGrayed
                ? "border border-white/[0.08]"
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
              ? `0 0 40px ${project.accentColor}40, inset 0 0 30px ${project.accentColor}10`
              : isGrayed
                ? "0 4px 20px rgba(0,0,0,0.5)"
                : "0 8px 32px rgba(0,0,0,0.6)",
            filter: isGrayed && !isSelected ? "grayscale(100%)" : "none",
            opacity: isGrayed && !isSelected ? 0.6 : 1,
          }}
        >
          <Icon
            size={36}
            style={{
              color: isSelected
                ? project.accentColor
                : isGrayed
                  ? "rgba(255,255,255,0.4)"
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
                  ? "rgba(255,255,255,0.3)"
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
        </div>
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
  onClick,
  orbitRadius,
}: {
  project: Project;
  index: number;
  total: number;
  isSelected: boolean;
  onClick: () => void;
  orbitRadius: number;
}) {
  const angle = (index / total) * 360 - 90; // Start from top
  const itemWidth = 160; // Wider for text
  const itemHeight = 80;
  const isCompleted = project.status === "live";
  const isGrayed = !isCompleted;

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
      }}
      transition={{
        x: { duration: 0.5 },
        y: { duration: 0.5 },
      }}
    >
      <motion.button
        onClick={onClick}
        className={`relative flex items-center justify-center cursor-pointer transition-all duration-500 ${
          isSelected ? "z-20" : "z-10"
        }`}
        style={{
          width: itemWidth,
          height: itemHeight,
        }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Glow backdrop - only for selected or completed */}
        {(isSelected || isCompleted) && (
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
        <div
          className={`relative w-full h-full rounded-2xl flex items-center justify-center transition-all duration-300 ${
            isSelected
              ? "border-2"
              : isGrayed
                ? "border border-white/[0.08]"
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
              ? `0 0 50px ${project.accentColor}40, inset 0 0 30px ${project.accentColor}10`
              : isGrayed
                ? "0 4px 20px rgba(0,0,0,0.5)"
                : "0 8px 32px rgba(0,0,0,0.6)",
            filter: isGrayed && !isSelected ? "grayscale(100%)" : "none",
            opacity: isGrayed && !isSelected ? 0.6 : 1,
          }}
        >
          {/* Project name - styled text */}
          <span
            className="text-xl font-bold tracking-wide transition-colors duration-300"
            style={{
              color: isSelected
                ? project.accentColor
                : isGrayed
                  ? "rgba(255,255,255,0.4)"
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
        </div>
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

// Center brand display - expanded for future screenshot
function BrandCenter({ selectedProject }: { selectedProject: Project | null }) {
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
            exit={{ opacity: 0, scale: 0.8 }}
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
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            className="text-center max-w-lg px-8"
          >
            {/* App icon with glow */}
            <motion.div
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

            <h2
              className="text-5xl font-bold mb-4"
              style={{
                background: `linear-gradient(135deg, #fff 0%, ${selectedProject.accentColor} 100%)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {selectedProject.name}
            </h2>

            <p className="text-white/50 text-lg leading-relaxed mb-8">
              {selectedProject.description}
            </p>

            {/* Screenshot placeholder area */}
            <div
              className="w-full h-48 rounded-xl mb-8 flex items-center justify-center"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px dashed rgba(255,255,255,0.1)",
              }}
            >
              <span className="text-white/20 text-sm">Screenshot coming soon</span>
            </div>

            {selectedProject.status === "live" && selectedProject.url ? (
              <motion.a
                href={selectedProject.url}
                target="_blank"
                rel="noopener noreferrer"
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
              <div className="space-y-4">
                <div className="flex items-center justify-center gap-4">
                  <div className="h-3 w-64 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full bg-gradient-to-r ${selectedProject.gradient} rounded-full`}
                      initial={{ width: 0 }}
                      animate={{ width: `${selectedProject.progress}%` }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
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
              </div>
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

      {/* Orbit items - z-20 ensures nodes are above background elements */}
      <div className="absolute left-1/2 top-1/2 z-20">
        {projects.map((project, index) => (
          <NodeComponent
            key={project.id}
            project={project}
            index={index}
            total={projects.length}
            isSelected={selectedProject?.id === project.id}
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
