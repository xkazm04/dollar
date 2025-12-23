"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Sparkles, ArrowRight } from "lucide-react";
import { ProjectedScreenProps, SMOOTH_TRANSITION } from "../types";
import { ScreenshotGrid } from "./ScreenshotGrid";
import {
  techStackInfo,
  categoryInfo,
  getRelatedProjects,
  TechStack,
} from "@/data/projects";

// Tech stack badge component
const TechStackBadge = memo(function TechStackBadge({
  tech,
  index,
  accentColor,
}: {
  tech: TechStack;
  index: number;
  accentColor: string;
}) {
  const info = techStackInfo[tech];

  return (
    <motion.div
      className="flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium"
      style={{
        background: `${info.color}20`,
        border: `1px solid ${info.color}40`,
        color: "#fff",
      }}
      initial={{ opacity: 0, scale: 0.8, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.6 + index * 0.08, duration: 0.3 }}
      whileHover={{
        scale: 1.1,
        boxShadow: `0 0 15px ${info.color}50`,
      }}
    >
      <div
        className="w-2 h-2 rounded-full"
        style={{ background: info.color }}
      />
      {info.label}
    </motion.div>
  );
});

// Feature highlight component with staggered animation
const FeatureHighlight = memo(function FeatureHighlight({
  feature,
  index,
  accentColor,
}: {
  feature: { label: string; description: string };
  index: number;
  accentColor: string;
}) {
  return (
    <motion.div
      className="flex items-start gap-3 group"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.8 + index * 0.15, duration: 0.4 }}
    >
      {/* Animated bullet */}
      <motion.div
        className="relative mt-1 flex-shrink-0"
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          delay: index * 0.3,
        }}
      >
        <Sparkles
          size={14}
          style={{ color: accentColor }}
          className="relative z-10"
        />
        <motion.div
          className="absolute inset-0 rounded-full blur-sm"
          style={{ background: accentColor }}
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
        />
      </motion.div>

      <div className="flex-1 min-w-0">
        <span
          className="font-semibold text-sm block"
          style={{ color: accentColor }}
        >
          {feature.label}
        </span>
        <span className="text-white/50 text-xs">{feature.description}</span>
      </div>
    </motion.div>
  );
});

// Related project pill
const RelatedProjectPill = memo(function RelatedProjectPill({
  project,
  index,
  onClick,
}: {
  project: { id: string; name: string; accentColor: string; shortName: string };
  index: number;
  onClick?: () => void;
}) {
  return (
    <motion.button
      className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all"
      style={{
        background: `${project.accentColor}15`,
        border: `1px solid ${project.accentColor}30`,
        color: project.accentColor,
      }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2 + index * 0.1, duration: 0.3 }}
      whileHover={{
        scale: 1.05,
        background: `${project.accentColor}30`,
        boxShadow: `0 0 20px ${project.accentColor}30`,
      }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
    >
      {project.shortName}
      <ArrowRight size={12} />
    </motion.button>
  );
});

// Film sprocket decoration
const FilmSprockets = memo(function FilmSprockets({
  position,
}: {
  position: "left" | "right";
}) {
  return (
    <div
      className={`absolute top-0 bottom-0 w-6 flex flex-col justify-around py-4 ${position === "left" ? "left-0" : "right-0"
        }`}
      style={{
        background: "linear-gradient(to bottom, #1a1a1a, #0c0c0c, #1a1a1a)",
      }}
    >
      {/* Film strip texture between sprockets */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent 0px,
            rgba(30,30,30,0.5) 2px,
            transparent 4px
          )`,
        }}
      />

      {/* Metallic sheen animation */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(
            ${position === "left" ? "90deg" : "270deg"},
            transparent 0%,
            rgba(255,255,255,0.03) 50%,
            transparent 100%
          )`,
        }}
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {Array.from({ length: 16 }, (_, i) => (
        <div
          key={i}
          className="relative w-3 h-3.5 mx-auto rounded-sm overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #080808 0%, #050505 50%, #0a0a0a 100%)",
            boxShadow: `
              inset 0 1px 2px rgba(255,255,255,0.04),
              inset 0 -1px 1px rgba(0,0,0,0.8),
              0 1px 2px rgba(0,0,0,0.5)
            `,
          }}
        >
          {/* Inner highlight */}
          <div
            className="absolute inset-0.5 rounded-sm"
            style={{
              background: "linear-gradient(180deg, rgba(255,255,255,0.02) 0%, transparent 50%)",
            }}
          />
        </div>
      ))}
    </div>
  );
});

export const ProjectedScreen = memo(function ProjectedScreen({
  selectedProject,
  isVisible,
  mousePos,
}: ProjectedScreenProps) {
  if (!isVisible || !selectedProject) return null;

  const Icon = selectedProject.icon;

  // 2. Interactive 3D Tilt
  const tiltX = mousePos.y * 5; // Rotate X axis based on Y mouse position
  const tiltY = mousePos.x * -5; // Rotate Y axis based on X mouse position

  return (
    <motion.div
      className="absolute right-[2%] top-1/2 z-20"
      style={{
        width: "90vh",
        minWidth: "500px",
        height: "90vh",
        transform: "translateY(-50%)",
        perspective: "1500px",
        willChange: "opacity",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* 5. Ambient Light Cast - Stronger glow behind screen */}
      <motion.div
        className="absolute inset-0 -z-10 blur-[100px] opacity-40"
        style={{
          background: selectedProject.accentColor,
        }}
        animate={{
          opacity: [0.3, 0.5, 0.3],
          scale: [0.9, 1.1, 0.9],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: "preserve-3d" }}
        initial={{ rotateY: -25, opacity: 0, x: 50 }}
        animate={{
          rotateX: tiltX,
          rotateY: -8 + tiltY,
          opacity: 1,
          x: 0
        }}
        exit={{ rotateY: -25, opacity: 0, x: 50 }}
        transition={{
          duration: 0.6,
          ease: "easeOut",
          rotateX: { type: "spring", stiffness: 50, damping: 20 },
          rotateY: { type: "spring", stiffness: 50, damping: 20 }
        }}
      >
        {/* Screen frame with 1. Holographic Frame effect */}
        <div
          className="absolute inset-0 rounded-lg"
          style={{
            background: "linear-gradient(135deg, #252525, #151515)",
            padding: "3px",
            boxShadow: `
              0 0 80px ${selectedProject.accentColor}25,
              0 20px 60px rgba(0,0,0,0.8),
              inset 0 0 1px rgba(255,255,255,0.1)
            `,
          }}
        >
          {/* Holographic Border Pulse */}
          <motion.div
            className="absolute inset-0 rounded-lg pointer-events-none"
            style={{
              border: `2px solid ${selectedProject.accentColor}`,
              opacity: 0.5,
            }}
            animate={{
              opacity: [0.2, 0.6, 0.2],
              boxShadow: [
                `0 0 10px ${selectedProject.accentColor}20`,
                `0 0 30px ${selectedProject.accentColor}60`,
                `0 0 10px ${selectedProject.accentColor}20`,
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />

          <div
            className="relative w-full h-full rounded-md overflow-hidden flex flex-col"
            style={{ background: "#0a0a0a" }}
          >
            <FilmSprockets position="left" />
            <FilmSprockets position="right" />

            <div className="flex-1 mx-6 flex flex-col">
              {/* Top bar with 3. Living HUD Metadata */}
              <motion.div
                className="flex items-center gap-4 py-3 px-4 border-b border-white/5"
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, ...SMOOTH_TRANSITION }}
              >
                <div
                  className={`w-10 h-10 rounded-lg bg-gradient-to-br ${selectedProject.gradient} flex items-center justify-center flex-shrink-0`}
                  style={{ boxShadow: `0 0 20px ${selectedProject.accentColor}40` }}
                >
                  <Icon size={22} className="text-white" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3">
                    <motion.h2
                      className="text-2xl font-bold"
                      style={{
                        color: selectedProject.accentColor,
                        textShadow: `0 0 20px ${selectedProject.accentColor}40`,
                      }}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4, duration: 0.5 }}
                    >
                      {selectedProject.name}
                    </motion.h2>

                    {/* Category badge */}
                    <motion.span
                      className="px-2 py-0.5 rounded text-[10px] font-medium uppercase tracking-wider"
                      style={{
                        background: `${categoryInfo[selectedProject.category].color}20`,
                        color: categoryInfo[selectedProject.category].color,
                        border: `1px solid ${categoryInfo[selectedProject.category].color}30`,
                      }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      {categoryInfo[selectedProject.category].label}
                    </motion.span>

                    {selectedProject.status === "live" ? (
                      <div className="flex items-center gap-1.5 ml-auto">
                        <motion.div
                          className="w-2 h-2 rounded-full bg-green-500"
                          animate={{ scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        />
                        <span className="text-green-400 text-xs font-medium uppercase tracking-wider">
                          Live
                        </span>
                      </div>
                    ) : (
                      <span className="text-white/30 text-xs font-medium uppercase tracking-wider ml-auto">
                        In Production
                      </span>
                    )}
                  </div>

                  <p className="text-white/40 text-sm line-clamp-1 leading-tight mt-1">
                    {selectedProject.description}
                  </p>
                </div>
              </motion.div>

              {/* Tech Stack Row */}
              <motion.div
                className="flex items-center gap-2 px-4 py-2 border-b border-white/5 overflow-x-auto scrollbar-hide"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <span className="text-white/30 text-[10px] uppercase tracking-wider flex-shrink-0">
                  Built with
                </span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {selectedProject.techStack.map((tech, index) => (
                    <TechStackBadge
                      key={tech}
                      tech={tech}
                      index={index}
                      accentColor={selectedProject.accentColor}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Screenshot area */}
              <motion.div
                className="flex-1 relative m-3 rounded-lg overflow-hidden"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.05)",
                }}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.4 }}
              >
                {/* Flicker effect - reduced frequency for performance */}
                <motion.div
                  className="absolute inset-0 pointer-events-none z-10"
                  style={{
                    background: `radial-gradient(ellipse at 30% 50%, ${selectedProject.accentColor}06 0%, transparent 60%)`,
                  }}
                  animate={{ opacity: [0.4, 0.7, 0.5, 0.8, 0.4] }}
                  transition={{ duration: 0.3, repeat: Infinity, ease: "linear" }}
                />

                {/* Film scratches - optimized */}
                <motion.div
                  className="absolute inset-0 pointer-events-none opacity-30 z-10"
                  style={{
                    background: "linear-gradient(90deg, transparent 49.5%, rgba(255,255,255,0.015) 50%, transparent 50.5%)",
                    backgroundSize: "12px 100%",
                    willChange: "background-position",
                  }}
                  animate={{ backgroundPosition: ["0px 0px", "200px 0px"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />

                {/* 4. Analog Signal Noise - Enhanced scanlines and chromatic aberration */}
                <motion.div
                  className="absolute inset-0 pointer-events-none z-10 opacity-[0.06]"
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

                {/* Chromatic Aberration Shift */}
                <motion.div
                  className="absolute inset-0 pointer-events-none z-20 mix-blend-screen opacity-30"
                  animate={{
                    x: [0, 2, -2, 0],
                    opacity: [0, 0.2, 0, 0.1, 0]
                  }}
                  transition={{
                    duration: 0.2,
                    repeat: Infinity,
                    repeatDelay: 5
                  }}
                  style={{
                    background: `linear-gradient(90deg, ${selectedProject.accentColor} 0%, transparent 100%)`,
                  }}
                />

                {/* Screenshot Grid (2xl+) or Single Image (smaller) */}
                <ScreenshotGrid accentColor={selectedProject.accentColor} />

                {/* Vignette */}
                <div
                  className="absolute inset-0 pointer-events-none z-10"
                  style={{
                    background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.4) 100%)",
                  }}
                />
              </motion.div>

              {/* Features Section */}
              <motion.div
                className="px-4 py-3 border-t border-white/5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <div className="flex items-start gap-6">
                  {/* Key Features */}
                  <div className="flex-1">
                    <span className="text-white/30 text-[10px] uppercase tracking-wider block mb-2">
                      Key Features
                    </span>
                    <div className="space-y-2">
                      {selectedProject.features.map((feature, index) => (
                        <FeatureHighlight
                          key={feature.label}
                          feature={feature}
                          index={index}
                          accentColor={selectedProject.accentColor}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Related Projects */}
                  {getRelatedProjects(selectedProject.id).length > 0 && (
                    <div className="w-48 flex-shrink-0">
                      <span className="text-white/30 text-[10px] uppercase tracking-wider block mb-2">
                        Related Projects
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {getRelatedProjects(selectedProject.id).map(
                          (related, index) => (
                            <RelatedProjectPill
                              key={related.id}
                              project={related}
                              index={index}
                            />
                          )
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>

              {/* Bottom bar */}
              <motion.div
                className="py-3 px-4 border-t border-white/5 flex items-center justify-between"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, ...SMOOTH_TRANSITION }}
              >
                {selectedProject.status === "live" && selectedProject.url ? (
                  <>
                    <span className="text-white/30 text-xs uppercase tracking-wider">
                      Ready to watch
                    </span>
                    <motion.a
                      href={selectedProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r ${selectedProject.gradient} text-white font-semibold text-sm`}
                      style={{ boxShadow: `0 0 25px ${selectedProject.accentColor}35` }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Launch <ExternalLink size={16} />
                    </motion.a>
                  </>
                ) : (
                  <>
                    <span className="text-white/30 text-xs uppercase tracking-wider">
                      Production Progress
                    </span>
                    <div className="flex items-center gap-4">
                      <div className="w-48 h-2 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full bg-gradient-to-r ${selectedProject.gradient} rounded-full`}
                          initial={{ width: 0 }}
                          animate={{ width: `${selectedProject.progress}%` }}
                          transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
                        />
                      </div>
                      <span
                        className="text-sm font-mono font-bold min-w-[3ch]"
                        style={{ color: selectedProject.accentColor }}
                      >
                        {selectedProject.progress}%
                      </span>
                    </div>
                  </>
                )}
              </motion.div>
            </div>

            {/* Overall vignette */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.3) 100%)",
              }}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
});
