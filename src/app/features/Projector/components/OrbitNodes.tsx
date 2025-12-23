"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { OrbitNodeProps, ORBIT_CONFIG, GPU_TRANSITION } from "../types";

// Sprocket holes for film reel effect
const SprocketHoles = memo(function SprocketHoles({
  nodeSize,
  count = 8,
}: {
  nodeSize: number;
  count?: number;
}) {
  const angles = Array.from({ length: count }, (_, i) => (360 / count) * i);

  return (
    <>
      {angles.map((angle) => (
        <div
          key={angle}
          className="absolute w-2 h-2 rounded-full bg-black/60"
          style={{
            left: "50%",
            top: "50%",
            transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-${nodeSize / 2 - 8}px)`,
          }}
        />
      ))}
    </>
  );
});

// Film reel orbit node for full mode
export const FilmReelNode = memo(function FilmReelNode({
  project,
  index,
  total,
  isSelected,
  isInCenter,
  hasSelection,
  onClick,
  orbitRadius,
  mousePos,
  onHover,
}: OrbitNodeProps) {
  const angle = (index / total) * 360 - 90;
  const Icon = project.icon;
  const { nodeSize, innerSize } = ORBIT_CONFIG.full;
  const isCompleted = project.status === "live";
  const isGrayed = !isCompleted;
  const isDimmed = hasSelection && !isSelected && !isInCenter;

  // Parallax effect calculation
  const parallaxX = isInCenter ? 0 : mousePos.x * 15;
  const parallaxY = isInCenter ? 0 : mousePos.y * 15;

  // When in center, position at 0,0; otherwise calculate orbit position
  const targetX = isInCenter ? -nodeSize / 2 : Math.cos((angle * Math.PI) / 180) * orbitRadius - nodeSize / 2;
  const targetY = isInCenter ? -nodeSize / 2 : Math.sin((angle * Math.PI) / 180) * orbitRadius - nodeSize / 2;

  return (
    <motion.div
      className="absolute"
      style={{
        left: "50%",
        top: "50%",
        willChange: "transform, opacity",
      }}
      animate={{
        x: targetX + parallaxX,
        y: targetY + parallaxY,
        scale: isInCenter ? 1.3 : isSelected ? 1.15 : 1,
        opacity: isDimmed ? 0.5 : 1,
      }}
      transition={GPU_TRANSITION}
    >
      <motion.button
        onClick={onClick}
        onMouseEnter={() => onHover?.(true)}
        onMouseLeave={() => onHover?.(false)}
        className={`relative flex flex-col items-center justify-center cursor-pointer group ${isSelected || isInCenter ? "z-30" : "z-10"
          }`}
        style={{ width: nodeSize, height: nodeSize + 24 }}
        whileHover={{ scale: isInCenter ? 1.3 : 1.15 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Holographic Cone Effect on Hover */}
        <motion.div
          className="absolute bottom-full left-1/2 -translate-x-1/2 w-32 h-40 origin-bottom pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `conic-gradient(from 180deg at 50% 100%, transparent 0deg, ${project.accentColor}20 20deg, transparent 40deg)`,
            filter: "blur(8px)",
            transform: "perspective(100px) rotateX(20deg)",
          }}
        />

        {/* Film reel outer ring */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: nodeSize,
            height: nodeSize,
            top: 0,
            background: isSelected || isInCenter
              ? `conic-gradient(from 0deg, ${project.accentColor}50, #1a1a1a, ${project.accentColor}50)`
              : "conic-gradient(from 0deg, #2a2a2a, #151515, #2a2a2a)",
            boxShadow: isSelected || isInCenter
              ? `0 0 35px ${project.accentColor}50, inset 0 0 15px rgba(0,0,0,0.6)`
              : "0 4px 15px rgba(0,0,0,0.5), inset 0 0 15px rgba(0,0,0,0.5)",
            filter: isDimmed ? "blur(2px)" : "none",
            willChange: "transform",
          }}
          animate={isSelected || isInCenter ? { rotate: 360 } : { rotate: 0 }}
          whileHover={{ rotate: 90, transition: { duration: 0.5, ease: "backOut" } }}
          transition={
            isSelected || isInCenter
              ? { duration: 6, repeat: Infinity, ease: "linear" }
              : { duration: 0.3 }
          }
        >
          <SprocketHoles nodeSize={nodeSize} />
        </motion.div>

        {/* Inner circle with icon */}
        <div
          className="absolute rounded-full flex items-center justify-center overflow-hidden"
          style={{
            width: innerSize,
            height: innerSize,
            top: (nodeSize - innerSize) / 2,
            background: isSelected || isInCenter
              ? `linear-gradient(135deg, #0c0c0c 0%, ${project.accentColor}12 100%)`
              : isGrayed
                ? "#0a0a0a"
                : "linear-gradient(135deg, #0f0f0f 0%, #0a0a0a 100%)",
            border: `2px solid ${isSelected || isInCenter ? project.accentColor : isGrayed ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.12)"}`,
            filter: isGrayed && !isSelected && !isInCenter && !isDimmed ? "grayscale(100%)" : isDimmed ? "blur(1px)" : "none",
            opacity: isGrayed && !isSelected && !isInCenter ? 0.55 : 1,
          }}
        >
          {/* Glitch effect overlay */}
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-20 transition-opacity duration-100"
            style={{ mixBlendMode: "overlay" }} />

          <Icon
            size={30}
            style={{
              color: isSelected || isInCenter ? project.accentColor : isGrayed ? "rgba(255,255,255,0.55)" : "#fff",
              filter: isDimmed ? "blur(1px)" : "none",
            }}
          />
        </div>

        {/* Text label */}
        <span
          className="absolute text-[10px] font-semibold tracking-wide transition-all duration-200 group-hover:text-[12px] group-hover:text-white group-hover:font-bold"
          style={{
            top: nodeSize + 4,
            color: isSelected || isInCenter
              ? project.accentColor
              : isDimmed
                ? "rgba(255,255,255,0.5)"
                : isGrayed
                  ? "rgba(255,255,255,0.55)"
                  : "rgba(255,255,255,0.65)",
            textShadow: isSelected || isInCenter ? `0 0 10px ${project.accentColor}` : "none",
          }}
        >
          {project.shortName}
        </span>

        {/* Live indicator */}
        {project.status === "live" && (
          <motion.div
            className="absolute w-3 h-3 bg-green-500 rounded-full border-2 border-[#0a0a0a]"
            style={{ top: 0, right: 0 }}
            animate={{
              scale: [1, 1.3, 1],
              boxShadow: [
                "0 0 0 0 rgba(34,197,94,0.7)",
                "0 0 0 6px rgba(34,197,94,0)",
                "0 0 0 0 rgba(34,197,94,0.7)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </motion.button>
    </motion.div>
  );
});

// Text node for featured mode
export const TextFilmNode = memo(function TextFilmNode({
  project,
  index,
  total,
  isSelected,
  isInCenter,
  hasSelection,
  onClick,
  orbitRadius,
  mousePos,
  onHover,
}: OrbitNodeProps) {
  const angle = (index / total) * 360 - 90;
  const { nodeWidth, nodeHeight } = ORBIT_CONFIG.featured;
  const isCompleted = project.status === "live";
  const isGrayed = !isCompleted;
  const isDimmed = hasSelection && !isSelected && !isInCenter;

  // Parallax effect calculation
  const parallaxX = isInCenter ? 0 : mousePos.x * 12;
  const parallaxY = isInCenter ? 0 : mousePos.y * 12;

  const targetX = isInCenter ? -nodeWidth / 2 : Math.cos((angle * Math.PI) / 180) * orbitRadius - nodeWidth / 2;
  const targetY = isInCenter ? -nodeHeight / 2 : Math.sin((angle * Math.PI) / 180) * orbitRadius - nodeHeight / 2;

  return (
    <motion.div
      className="absolute"
      style={{
        left: "50%",
        top: "50%",
        willChange: "transform, opacity",
      }}
      animate={{
        x: targetX + parallaxX,
        y: targetY + parallaxY,
        scale: isInCenter ? 1.2 : isSelected ? 1.1 : 1,
        opacity: isDimmed ? 0.5 : 1,
      }}
      transition={GPU_TRANSITION}
    >
      <motion.button
        onClick={onClick}
        onMouseEnter={() => onHover?.(true)}
        onMouseLeave={() => onHover?.(false)}
        className={`relative cursor-pointer group ${isSelected || isInCenter ? "z-30" : "z-10"}`}
        style={{ width: nodeWidth, height: nodeHeight }}
        whileHover={{ scale: isInCenter ? 1.2 : 1.15 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Holographic Glow Effect */}
        <div
          className="absolute -inset-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"
          style={{
            background: `radial-gradient(circle at center, ${project.accentColor}20 0%, transparent 70%)`,
            filter: "blur(10px)",
          }}
        />

        {/* Film strip container */}
        <div
          className="relative w-full h-full rounded-lg overflow-hidden transition-all duration-200 group-hover:border-white/30"
          style={{
            background: isSelected || isInCenter
              ? `linear-gradient(135deg, #1a1a1a 0%, ${project.accentColor}12 100%)`
              : isGrayed
                ? "#0c0c0c"
                : "linear-gradient(135deg, #1a1a1a 0%, #0c0c0c 100%)",
            border: `2px solid ${isSelected || isInCenter ? project.accentColor : isGrayed ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.12)"}`,
            boxShadow: isSelected || isInCenter ? `0 0 25px ${project.accentColor}40` : "0 4px 15px rgba(0,0,0,0.5)",
            opacity: isGrayed && !isSelected && !isInCenter ? 0.55 : 1,
          }}
        >
          {/* Sprocket holes */}
          <div
            className="absolute top-0 left-0 right-0 h-2 flex justify-around px-3"
            style={{ filter: isDimmed ? "blur(1px)" : "none" }}
          >
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-1.5 h-1.5 rounded-sm bg-black/50" />
            ))}
          </div>
          <div
            className="absolute bottom-0 left-0 right-0 h-2 flex justify-around px-3"
            style={{ filter: isDimmed ? "blur(1px)" : "none" }}
          >
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-1.5 h-1.5 rounded-sm bg-black/50" />
            ))}
          </div>

          {/* Project name */}
          <div className="flex items-center justify-center h-full">
            <span
              className="text-lg font-bold tracking-wide transition-all duration-200 group-hover:text-xl group-hover:text-white"
              style={{
                color: isSelected || isInCenter
                  ? project.accentColor
                  : isDimmed
                    ? "rgba(255,255,255,0.5)"
                    : isGrayed
                      ? "rgba(255,255,255,0.55)"
                      : "#fff",
                textShadow: isSelected || isInCenter ? `0 0 15px ${project.accentColor}50` : "none",
              }}
            >
              {project.name}
            </span>
          </div>
        </div>

        {/* Live indicator */}
        {project.status === "live" && (
          <motion.div
            className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0a0a0a]"
            animate={{
              scale: [1, 1.3, 1],
              boxShadow: [
                "0 0 0 0 rgba(34,197,94,0.7)",
                "0 0 0 6px rgba(34,197,94,0)",
                "0 0 0 0 rgba(34,197,94,0.7)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </motion.button>
    </motion.div>
  );
});

// Orbit rings decoration
export const FilmOrbitRings = memo(function FilmOrbitRings({
  radius,
  mousePos,
}: {
  radius: number;
  mousePos: { x: number; y: number };
}) {
  return (
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
      <motion.div
        className="absolute rounded-full"
        style={{
          width: radius * 2,
          height: radius * 2,
          left: -radius,
          top: -radius,
          border: "1px dashed rgba(255,200,100,0.08)",
          willChange: "transform",
        }}
        animate={{
          rotate: 360,
          x: mousePos.x * -10,
          y: mousePos.y * -10,
        }}
        transition={{
          rotate: { duration: 90, repeat: Infinity, ease: "linear" },
          x: { type: "spring", stiffness: 50, damping: 20 },
          y: { type: "spring", stiffness: 50, damping: 20 }
        }}
      />
      <motion.div
        className="absolute rounded-full"
        style={{
          width: radius * 2 - 80,
          height: radius * 2 - 80,
          left: -radius + 40,
          top: -radius + 40,
          border: "1px solid rgba(255,200,100,0.04)",
        }}
        animate={{
          x: mousePos.x * -5,
          y: mousePos.y * -5,
        }}
        transition={{
          type: "spring", stiffness: 40, damping: 20
        }}
      />
    </div>
  );
});
