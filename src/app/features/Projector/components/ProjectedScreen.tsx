"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { ProjectedScreenProps, SMOOTH_TRANSITION } from "../types";

// Film sprocket decoration
const FilmSprockets = memo(function FilmSprockets({
  position,
}: {
  position: "left" | "right";
}) {
  return (
    <div
      className={`absolute top-0 bottom-0 w-5 flex flex-col justify-around py-4 ${
        position === "left" ? "left-0" : "right-0"
      }`}
      style={{
        background: "linear-gradient(to bottom, #151515, #0a0a0a, #151515)",
      }}
    >
      {Array.from({ length: 16 }, (_, i) => (
        <div
          key={i}
          className="w-2.5 h-3 mx-auto rounded-sm"
          style={{
            background: "#050505",
            boxShadow: "inset 0 1px 2px rgba(255,255,255,0.03)",
          }}
        />
      ))}
    </div>
  );
});

export const ProjectedScreen = memo(function ProjectedScreen({
  selectedProject,
  isVisible,
}: ProjectedScreenProps) {
  if (!isVisible || !selectedProject) return null;

  const Icon = selectedProject.icon;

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
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: "preserve-3d" }}
        initial={{ rotateY: -25, opacity: 0, x: 50 }}
        animate={{ rotateY: -8, opacity: 1, x: 0 }}
        exit={{ rotateY: -25, opacity: 0, x: 50 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Screen frame */}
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
          <div
            className="relative w-full h-full rounded-md overflow-hidden flex flex-col"
            style={{ background: "#0a0a0a" }}
          >
            <FilmSprockets position="left" />
            <FilmSprockets position="right" />

            <div className="flex-1 mx-6 flex flex-col">
              {/* Top bar */}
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

                <h2
                  className="text-2xl font-bold flex-shrink-0"
                  style={{
                    color: selectedProject.accentColor,
                    textShadow: `0 0 20px ${selectedProject.accentColor}40`,
                  }}
                >
                  {selectedProject.name}
                </h2>

                <div className="w-px h-6 bg-white/10 flex-shrink-0" />

                <p className="text-white/40 text-sm flex-1 line-clamp-2 leading-tight">
                  {selectedProject.description}
                </p>

                {selectedProject.status === "live" ? (
                  <div className="flex items-center gap-2 flex-shrink-0">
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
                  <span className="text-white/30 text-xs font-medium uppercase tracking-wider flex-shrink-0">
                    In Production
                  </span>
                )}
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
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: `radial-gradient(ellipse at 30% 50%, ${selectedProject.accentColor}06 0%, transparent 60%)`,
                  }}
                  animate={{ opacity: [0.4, 0.7, 0.5, 0.8, 0.4] }}
                  transition={{ duration: 0.3, repeat: Infinity, ease: "linear" }}
                />

                {/* Film scratches - optimized */}
                <motion.div
                  className="absolute inset-0 pointer-events-none opacity-30"
                  style={{
                    background: "linear-gradient(90deg, transparent 49.5%, rgba(255,255,255,0.015) 50%, transparent 50.5%)",
                    backgroundSize: "12px 100%",
                    willChange: "background-position",
                  }}
                  animate={{ backgroundPosition: ["0px 0px", "200px 0px"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />

                {/* Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div
                      className="w-20 h-20 mx-auto mb-4 rounded-xl flex items-center justify-center"
                      style={{
                        background: `linear-gradient(135deg, ${selectedProject.accentColor}15, ${selectedProject.accentColor}05)`,
                        border: `1px dashed ${selectedProject.accentColor}30`,
                      }}
                    >
                      <Icon size={36} style={{ color: `${selectedProject.accentColor}50` }} />
                    </div>
                    <p className="text-white/20 text-sm">Screenshot Coming Soon</p>
                    <p className="text-white/10 text-xs mt-1">16:9 Preview Area</p>
                  </div>
                </div>

                {/* Vignette */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.4) 100%)",
                  }}
                />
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
