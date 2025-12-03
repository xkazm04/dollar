"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Project } from "@/data/projects";
import { ExternalLink, X } from "lucide-react";
import { OrbitMode } from "@/components/ui/OrbitModeSwitcher";

interface NeuralNetworkProps {
  projects: Project[];
  orbitMode: OrbitMode;
}

// Architectural blueprint background with organic irregularities - dynamically scales to screen
function BlueprintBackground() {
  const [dimensions, setDimensions] = useState({ width: 1920, height: 1080 });

  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    };
    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  const { width, height } = dimensions;
  const centerX = width / 2;
  const centerY = height / 2;

  // Generate irregular grid sections with varying visibility - scales to screen
  const gridSections = useMemo(() => {
    const sections: {
      id: number;
      x: number;
      y: number;
      width: number;
      height: number;
      opacity: number;
      hasDetail: boolean;
      detailType: string;
    }[] = [];

    // Create organic, non-uniform grid - dynamically sized
    let id = 0;
    const baseSize = Math.max(60, Math.min(100, width / 24)); // Scale base size with screen
    const rows = Math.ceil(height / baseSize) + 1;
    const cols = Math.ceil(width / baseSize) + 2;

    for (let row = 0; row < rows; row++) {
      let xOffset = 0;
      const rowY = row * baseSize + (Math.random() - 0.5) * 20;

      for (let col = 0; col < cols; col++) {
        const cellWidth = baseSize + (Math.random() - 0.5) * 40;
        const cellHeight = baseSize + (Math.random() - 0.5) * 30;

        // Varying opacity - fade toward center
        const distFromCenter = Math.sqrt(
          Math.pow((xOffset + cellWidth / 2 - centerX) / centerX, 2) +
          Math.pow((rowY + cellHeight / 2 - centerY) / centerY, 2)
        );
        const baseOpacity = 0.03 + Math.random() * 0.04;
        const opacity = baseOpacity * (1 - distFromCenter * 0.5);

        // Random decorative elements
        const hasDetail = Math.random() > 0.85;
        const detailTypes = ["corner", "cross", "circle", "dimension", "hash"];
        const detailType = detailTypes[Math.floor(Math.random() * detailTypes.length)];

        sections.push({
          id: id++,
          x: xOffset,
          y: rowY,
          width: cellWidth,
          height: cellHeight,
          opacity: Math.max(0.01, opacity),
          hasDetail,
          detailType,
        });

        xOffset += cellWidth;
      }
    }

    return sections;
  }, [width, height, centerX, centerY]);

  // Technical annotations - positioned relative to screen edges
  const annotations = useMemo(() => {
    return [
      { x: width * 0.06, y: height * 0.07, text: "A-01", rotation: 0 },
      { x: width * 0.92, y: height * 0.14, text: "B-12", rotation: 0 },
      { x: width * 0.04, y: height * 0.79, text: "C-07", rotation: -90 },
      { x: width * 0.94, y: height * 0.83, text: "D-23", rotation: 0 },
      { x: centerX - 10, y: height * 0.05, text: "SECTION α", rotation: 0 },
      { x: width * 0.1, y: height * 0.46, text: "REF.LINE", rotation: -90 },
    ];
  }, [width, height, centerX]);

  // Dimension lines - relative positioning
  const dimensionLines = useMemo(() => {
    return [
      { x1: width * 0.05, y1: height * 0.11, x2: width * 0.18, y2: height * 0.11, label: "2.4m" },
      { x1: width * 0.85, y1: height * 0.19, x2: width * 0.85, y2: height * 0.42, label: "3.1m", vertical: true },
      { x1: width * 0.2, y1: height * 0.88, x2: width * 0.4, y2: height * 0.88, label: "1.8m" },
    ];
  }, [width, height]);

  // Floating measurement points - distributed across screen
  const measurementDots = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: width * 0.05 + Math.random() * width * 0.9,
      y: height * 0.1 + Math.random() * height * 0.8,
      size: 3 + Math.random() * 2,
      delay: Math.random() * 8,
    }));
  }, [width, height]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="absolute inset-0 w-full h-full">
        <defs>
          {/* Blueprint grid pattern */}
          <pattern id="smallGrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="rgba(6,182,212,0.03)"
              strokeWidth="0.5"
            />
          </pattern>
          <pattern id="largeGrid" width="100" height="100" patternUnits="userSpaceOnUse">
            <rect width="100" height="100" fill="url(#smallGrid)" />
            <path
              d="M 100 0 L 0 0 0 100"
              fill="none"
              stroke="rgba(6,182,212,0.06)"
              strokeWidth="0.5"
            />
          </pattern>

          {/* Gradient for fading edges */}
          <radialGradient id="centerFade" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stopColor="white" stopOpacity="0.3" />
            <stop offset="100%" stopColor="white" stopOpacity="1" />
          </radialGradient>

          <mask id="fadeMask">
            <rect width="100%" height="100%" fill="url(#centerFade)" />
          </mask>
        </defs>

        {/* Base fine grid - fades toward center */}
        <g mask="url(#fadeMask)">
          <rect width="100%" height="100%" fill="url(#largeGrid)" />
        </g>

        {/* Irregular architectural grid sections */}
        {gridSections.map((section) => (
          <g key={section.id}>
            {/* Section outline */}
            <rect
              x={section.x}
              y={section.y}
              width={section.width}
              height={section.height}
              fill="none"
              stroke={`rgba(6,182,212,${section.opacity})`}
              strokeWidth="0.5"
              strokeDasharray={Math.random() > 0.7 ? "4 2" : "none"}
            />

            {/* Decorative details */}
            {section.hasDetail && section.detailType === "corner" && (
              <>
                <line
                  x1={section.x}
                  y1={section.y}
                  x2={section.x + 15}
                  y2={section.y}
                  stroke="rgba(139,92,246,0.15)"
                  strokeWidth="1"
                />
                <line
                  x1={section.x}
                  y1={section.y}
                  x2={section.x}
                  y2={section.y + 15}
                  stroke="rgba(139,92,246,0.15)"
                  strokeWidth="1"
                />
              </>
            )}

            {section.hasDetail && section.detailType === "cross" && (
              <>
                <line
                  x1={section.x + section.width / 2 - 8}
                  y1={section.y + section.height / 2}
                  x2={section.x + section.width / 2 + 8}
                  y2={section.y + section.height / 2}
                  stroke="rgba(6,182,212,0.12)"
                  strokeWidth="0.5"
                />
                <line
                  x1={section.x + section.width / 2}
                  y1={section.y + section.height / 2 - 8}
                  x2={section.x + section.width / 2}
                  y2={section.y + section.height / 2 + 8}
                  stroke="rgba(6,182,212,0.12)"
                  strokeWidth="0.5"
                />
              </>
            )}

            {section.hasDetail && section.detailType === "circle" && (
              <circle
                cx={section.x + section.width / 2}
                cy={section.y + section.height / 2}
                r="6"
                fill="none"
                stroke="rgba(139,92,246,0.1)"
                strokeWidth="0.5"
              />
            )}

            {section.hasDetail && section.detailType === "dimension" && (
              <>
                <line
                  x1={section.x + 5}
                  y1={section.y + section.height - 5}
                  x2={section.x + section.width - 5}
                  y2={section.y + section.height - 5}
                  stroke="rgba(6,182,212,0.08)"
                  strokeWidth="0.5"
                  markerStart="url(#arrowStart)"
                  markerEnd="url(#arrowEnd)"
                />
              </>
            )}

            {section.hasDetail && section.detailType === "hash" && (
              <>
                {[0, 1, 2].map((i) => (
                  <line
                    key={i}
                    x1={section.x + 10 + i * 8}
                    y1={section.y + 10}
                    x2={section.x + 10 + i * 8}
                    y2={section.y + 25}
                    stroke="rgba(6,182,212,0.08)"
                    strokeWidth="0.5"
                  />
                ))}
              </>
            )}
          </g>
        ))}

        {/* Dimension lines with arrows and labels */}
        {dimensionLines.map((dim, i) => (
          <g key={i} opacity="0.15">
            <line
              x1={dim.x1}
              y1={dim.y1}
              x2={dim.x2}
              y2={dim.y2}
              stroke="rgba(6,182,212,1)"
              strokeWidth="0.5"
            />
            {/* End ticks */}
            {dim.vertical ? (
              <>
                <line x1={dim.x1 - 5} y1={dim.y1} x2={dim.x1 + 5} y2={dim.y1} stroke="rgba(6,182,212,1)" strokeWidth="0.5" />
                <line x1={dim.x1 - 5} y1={dim.y2} x2={dim.x1 + 5} y2={dim.y2} stroke="rgba(6,182,212,1)" strokeWidth="0.5" />
              </>
            ) : (
              <>
                <line x1={dim.x1} y1={dim.y1 - 5} x2={dim.x1} y2={dim.y1 + 5} stroke="rgba(6,182,212,1)" strokeWidth="0.5" />
                <line x1={dim.x2} y1={dim.y1 - 5} x2={dim.x2} y2={dim.y1 + 5} stroke="rgba(6,182,212,1)" strokeWidth="0.5" />
              </>
            )}
            <text
              x={dim.vertical ? dim.x1 + 10 : (dim.x1 + dim.x2) / 2}
              y={dim.vertical ? (dim.y1 + dim.y2) / 2 : dim.y1 - 8}
              fill="rgba(6,182,212,0.8)"
              fontSize="8"
              fontFamily="monospace"
              textAnchor="middle"
            >
              {dim.label}
            </text>
          </g>
        ))}

        {/* Technical annotations */}
        {annotations.map((ann, i) => (
          <g key={i} transform={`translate(${ann.x}, ${ann.y}) rotate(${ann.rotation})`}>
            <rect
              x="-2"
              y="-10"
              width={ann.text.length * 6 + 8}
              height="14"
              fill="rgba(10,10,18,0.8)"
              stroke="rgba(6,182,212,0.2)"
              strokeWidth="0.5"
            />
            <text
              x="2"
              y="0"
              fill="rgba(6,182,212,0.4)"
              fontSize="9"
              fontFamily="monospace"
            >
              {ann.text}
            </text>
          </g>
        ))}

        {/* Construction reference lines - diagonal - relative to screen corners */}
        <line
          x1="0"
          y1="0"
          x2={width * 0.21}
          y2={height * 0.37}
          stroke="rgba(139,92,246,0.04)"
          strokeWidth="0.5"
          strokeDasharray="8 4"
        />
        <line
          x1={width}
          y1="0"
          x2={width * 0.79}
          y2={height * 0.37}
          stroke="rgba(139,92,246,0.04)"
          strokeWidth="0.5"
          strokeDasharray="8 4"
        />
        <line
          x1="0"
          y1={height}
          x2={width * 0.21}
          y2={height * 0.63}
          stroke="rgba(139,92,246,0.04)"
          strokeWidth="0.5"
          strokeDasharray="8 4"
        />
        <line
          x1={width}
          y1={height}
          x2={width * 0.79}
          y2={height * 0.63}
          stroke="rgba(139,92,246,0.04)"
          strokeWidth="0.5"
          strokeDasharray="8 4"
        />

        {/* Center construction circle - scales with screen */}
        <circle
          cx={centerX}
          cy={centerY}
          r={Math.min(width, height) * 0.46}
          fill="none"
          stroke="rgba(6,182,212,0.02)"
          strokeWidth="1"
          strokeDasharray="20 10"
        />
        <circle
          cx={centerX}
          cy={centerY}
          r={Math.min(width, height) * 0.32}
          fill="none"
          stroke="rgba(139,92,246,0.025)"
          strokeWidth="0.5"
        />

        {/* Compass rose / orientation marker - bottom right corner */}
        <g transform={`translate(${width - 100}, ${height - 100})`} opacity="0.2">
          <circle cx="0" cy="0" r="25" fill="none" stroke="rgba(6,182,212,0.5)" strokeWidth="0.5" />
          <line x1="0" y1="-30" x2="0" y2="-20" stroke="rgba(6,182,212,0.8)" strokeWidth="1" />
          <line x1="0" y1="20" x2="0" y2="30" stroke="rgba(6,182,212,0.5)" strokeWidth="0.5" />
          <line x1="-30" y1="0" x2="-20" y2="0" stroke="rgba(6,182,212,0.5)" strokeWidth="0.5" />
          <line x1="20" y1="0" x2="30" y2="0" stroke="rgba(6,182,212,0.5)" strokeWidth="0.5" />
          <text x="0" y="-35" fill="rgba(6,182,212,0.6)" fontSize="8" fontFamily="monospace" textAnchor="middle">N</text>
        </g>

        {/* Scale bar - bottom left corner */}
        <g transform={`translate(${width * 0.05}, ${height - 80})`} opacity="0.15">
          <line x1="0" y1="0" x2="100" y2="0" stroke="rgba(6,182,212,1)" strokeWidth="1" />
          <line x1="0" y1="-5" x2="0" y2="5" stroke="rgba(6,182,212,1)" strokeWidth="1" />
          <line x1="50" y1="-3" x2="50" y2="3" stroke="rgba(6,182,212,1)" strokeWidth="0.5" />
          <line x1="100" y1="-5" x2="100" y2="5" stroke="rgba(6,182,212,1)" strokeWidth="1" />
          <text x="50" y="15" fill="rgba(6,182,212,0.8)" fontSize="8" fontFamily="monospace" textAnchor="middle">1:100</text>
        </g>

        {/* Revision cloud / change marker - relative position */}
        <g transform={`translate(${width * 0.86}, ${height * 0.69})`} opacity="0.08">
          <path
            d="M 0,0 Q 10,-15 25,-10 Q 40,-20 55,-8 Q 70,-15 80,0 Q 90,12 75,20 Q 85,35 65,35 Q 55,50 40,38 Q 25,48 15,35 Q -5,40 0,25 Q -15,15 0,0"
            fill="none"
            stroke="rgba(236,72,153,1)"
            strokeWidth="1"
          />
          <text x="40" y="20" fill="rgba(236,72,153,0.8)" fontSize="8" fontFamily="monospace" textAnchor="middle">REV.3</text>
        </g>
      </svg>

      {/* Animated measurement/survey points */}
      {measurementDots.map((dot) => (
        <motion.div
          key={dot.id}
          className="absolute"
          style={{
            left: dot.x,
            top: dot.y,
            width: dot.size,
            height: dot.size,
          }}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0.05, 0.15, 0.05],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 4,
            delay: dot.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div
            className="w-full h-full rounded-full"
            style={{
              background: "rgba(6,182,212,0.6)",
              boxShadow: "0 0 4px rgba(6,182,212,0.3)",
            }}
          />
          {/* Crosshair */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{
              width: dot.size * 3,
              height: 1,
              background: "rgba(6,182,212,0.15)",
            }}
          />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{
              width: 1,
              height: dot.size * 3,
              background: "rgba(6,182,212,0.15)",
            }}
          />
        </motion.div>
      ))}

      {/* Subtle scanning line effect */}
      <motion.div
        className="absolute left-0 right-0 h-px"
        style={{
          background: "linear-gradient(90deg, transparent 0%, rgba(6,182,212,0.1) 50%, transparent 100%)",
        }}
        animate={{
          top: ["0%", "100%"],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </div>
  );
}

// Simplified neural pulse waves
function NeuralPulseWaves() {
  return (
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
      {[0, 1].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border"
          style={{
            width: 150,
            height: 150,
            left: -75,
            top: -75,
            borderColor: "rgba(6,182,212,0.12)",
          }}
          animate={{
            scale: [1, 3.5],
            opacity: [0.25, 0],
          }}
          transition={{
            duration: 5,
            delay: i * 2.5,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}

// Neural connection lines from center to nodes
function NeuralConnections({
  projects,
  selectedIndex,
  orbitRadius,
}: {
  projects: Project[];
  selectedIndex: number | null;
  orbitRadius: number;
}) {
  const positions = projects.map((_, index) => {
    const angle = (index / projects.length) * 360 - 90;
    return {
      x: Math.cos((angle * Math.PI) / 180) * orbitRadius,
      y: Math.sin((angle * Math.PI) / 180) * orbitRadius,
    };
  });

  return (
    <svg
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      style={{ width: orbitRadius * 2 + 200, height: orbitRadius * 2 + 200 }}
      viewBox={`${-orbitRadius - 100} ${-orbitRadius - 100} ${orbitRadius * 2 + 200} ${orbitRadius * 2 + 200}`}
    >
      <defs>
        <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(139,92,246,0.1)" />
          <stop offset="50%" stopColor="rgba(6,182,212,0.25)" />
          <stop offset="100%" stopColor="rgba(139,92,246,0.1)" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Connections from center to each node */}
      {positions.map((pos, index) => (
        <g key={index}>
          <motion.line
            x1={0}
            y1={0}
            x2={pos.x}
            y2={pos.y}
            stroke={
              selectedIndex === index
                ? projects[index].accentColor
                : "url(#connectionGradient)"
            }
            strokeWidth={selectedIndex === index ? 2 : 1}
            filter={selectedIndex === index ? "url(#glow)" : undefined}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: 1,
              opacity: selectedIndex === index ? 0.8 : 0.25,
            }}
            transition={{ duration: 1.5, delay: index * 0.1 }}
          />

          {/* Data pulse traveling along the line */}
          <motion.circle
            r={selectedIndex === index ? 3 : 2}
            fill={projects[index].accentColor}
            filter="url(#glow)"
            style={{ opacity: 0.6 }}
            initial={{ cx: 0, cy: 0 }}
            animate={{
              cx: [0, pos.x, 0],
              cy: [0, pos.y, 0],
            }}
            transition={{
              duration: 6,
              delay: index * 0.6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </g>
      ))}

      {/* Central hub glow */}
      <motion.circle
        cx={0}
        cy={0}
        r={15}
        fill="none"
        stroke="rgba(6,182,212,0.2)"
        strokeWidth={2}
        animate={{
          r: [15, 20, 15],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
      />
    </svg>
  );
}

// Neural node component
function NeuralNode({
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
  const angle = (index / total) * 360 - 90;
  const x = Math.cos((angle * Math.PI) / 180) * orbitRadius;
  const y = Math.sin((angle * Math.PI) / 180) * orbitRadius;
  const Icon = project.icon;
  const nodeSize = 100;
  const isCompleted = project.status === "live";
  const isGrayed = !isCompleted;

  // Spotlight effect: dim non-selected nodes when something is selected
  const isDimmed = hasSelection && !isSelected;

  return (
    <motion.div
      className="absolute left-1/2 top-1/2"
      style={{ x: x - nodeSize / 2, y: y - nodeSize / 2 }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: isDimmed ? 0.3 : 1,
        scale: isSelected ? 1.2 : 1,
        filter: isDimmed ? "blur(2px)" : "blur(0px)",
      }}
      transition={{
        delay: index * 0.1,
        type: "spring",
        scale: { type: "spring", stiffness: 300, damping: 20 },
        filter: { duration: 0.4 },
        opacity: { duration: 0.4 },
      }}
    >
      <motion.button
        data-testid={`neural-node-${project.id}`}
        onClick={onClick}
        className={`relative group ${isSelected ? "z-30" : "z-10"}`}
        whileHover={!isDimmed ? { scale: 1.1 } : {}}
        whileTap={!isDimmed ? { scale: 0.95 } : {}}
      >
        {/* Radial glow burst for selected node */}
        <AnimatePresence>
          {isSelected && (
            <motion.div
              className="absolute rounded-full pointer-events-none"
              style={{
                width: nodeSize + 60,
                height: nodeSize + 60,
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

        {/* Outer pulse ring - only for selected or completed */}
        {(isSelected || isCompleted) && !isDimmed && (
          <motion.div
            className="absolute rounded-full"
            style={{
              width: nodeSize + 20,
              height: nodeSize + 20,
              left: -10,
              top: -10,
              border: `2px solid ${project.accentColor}`,
              opacity: 0.2,
            }}
            animate={
              isSelected
                ? {
                    scale: [1, 1.2, 1],
                    opacity: [0.2, 0.5, 0.2],
                  }
                : {}
            }
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}

        {/* Main node - solid background, always on top */}
        <motion.div
          className={`relative flex flex-col items-center justify-center gap-2 rounded-full transition-all duration-300 ${
            isSelected
              ? "border-2"
              : isGrayed
                ? "border border-white/20"
                : "border-2 border-white/15 hover:border-white/25"
          }`}
          style={{
            width: nodeSize,
            height: nodeSize,
            background: isSelected
              ? "linear-gradient(135deg, #0a0a14 0%, #0e0e1c 100%)"
              : isGrayed
                ? "#0a0a12"
                : "linear-gradient(135deg, #0a0a14 0%, #0c0c18 100%)",
            borderColor: isSelected
              ? project.accentColor
              : isGrayed
                ? "rgba(255,255,255,0.05)"
                : undefined,
            boxShadow: isSelected
              ? `0 0 60px ${project.accentColor}60, 0 0 100px ${project.accentColor}30, inset 0 0 30px ${project.accentColor}15`
              : isGrayed
                ? "0 4px 20px rgba(0,0,0,0.5)"
                : "0 0 30px rgba(0,0,0,0.5)",
            filter: isGrayed && !isSelected && !isDimmed ? "grayscale(100%)" : "none",
            opacity: isGrayed && !isSelected && !isDimmed ? 0.5 : 1,
          }}
          animate={isSelected ? {
            boxShadow: [
              `0 0 60px ${project.accentColor}60, 0 0 100px ${project.accentColor}30, inset 0 0 30px ${project.accentColor}15`,
              `0 0 80px ${project.accentColor}70, 0 0 120px ${project.accentColor}40, inset 0 0 40px ${project.accentColor}20`,
              `0 0 60px ${project.accentColor}60, 0 0 100px ${project.accentColor}30, inset 0 0 30px ${project.accentColor}15`,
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
                  : "#fff",
            }}
            className="transition-colors duration-300"
          />

          <span
            className="text-xs font-semibold tracking-wider uppercase transition-colors duration-300"
            style={{
              color: isSelected
                ? project.accentColor
                : isGrayed
                  ? "rgba(255,255,255,0.7)"
                  : "rgba(255,255,255,0.7)",
            }}
          >
            {project.shortName}
          </span>

          {/* Progress arc for dev projects - only show when selected */}
          {project.status === "development" && project.progress && isSelected && (
            <svg
              className="absolute inset-0 -rotate-90"
              viewBox={`0 0 ${nodeSize} ${nodeSize}`}
            >
              <circle
                cx={nodeSize / 2}
                cy={nodeSize / 2}
                r={nodeSize / 2 - 4}
                fill="none"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth={3}
              />
              <motion.circle
                cx={nodeSize / 2}
                cy={nodeSize / 2}
                r={nodeSize / 2 - 4}
                fill="none"
                stroke={project.accentColor}
                strokeWidth={3}
                strokeLinecap="round"
                initial={{ strokeDasharray: "0 1000" }}
                animate={{
                  strokeDasharray: `${(project.progress / 100) * (Math.PI * (nodeSize - 8))} 1000`,
                }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </svg>
          )}

          {/* Live indicator */}
          {project.status === "live" && (
            <motion.div
              className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-green-500 border-2 border-[#0a0a12]"
              animate={{
                boxShadow: [
                  "0 0 0 0 rgba(34,197,94,0.7)",
                  "0 0 0 10px rgba(34,197,94,0)",
                ],
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          )}
        </motion.div>
      </motion.button>
    </motion.div>
  );
}

// Text-based neural node for featured mode - larger, text-only nodes
function TextNeuralNode({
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
  const angle = (index / total) * 360 - 90;
  const x = Math.cos((angle * Math.PI) / 180) * orbitRadius;
  const y = Math.sin((angle * Math.PI) / 180) * orbitRadius;
  const nodeWidth = 160;
  const nodeHeight = 70;
  const isCompleted = project.status === "live";
  const isGrayed = !isCompleted;

  // Spotlight effect: dim non-selected nodes when something is selected
  const isDimmed = hasSelection && !isSelected;

  return (
    <motion.div
      className="absolute left-1/2 top-1/2"
      style={{ x: x - nodeWidth / 2, y: y - nodeHeight / 2 }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: isDimmed ? 0.3 : 1,
        scale: isSelected ? 1.15 : 1,
        filter: isDimmed ? "blur(2px)" : "blur(0px)",
      }}
      transition={{
        delay: index * 0.1,
        type: "spring",
        scale: { type: "spring", stiffness: 300, damping: 20 },
        filter: { duration: 0.4 },
        opacity: { duration: 0.4 },
      }}
    >
      <motion.button
        data-testid={`neural-node-featured-${project.id}`}
        onClick={onClick}
        className={`relative group ${isSelected ? "z-30" : "z-10"}`}
        whileHover={!isDimmed ? { scale: 1.08 } : {}}
        whileTap={!isDimmed ? { scale: 0.95 } : {}}
      >
        {/* Radial glow burst for selected node */}
        <AnimatePresence>
          {isSelected && (
            <motion.div
              className="absolute rounded-2xl pointer-events-none"
              style={{
                width: nodeWidth + 60,
                height: nodeHeight + 60,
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

        {/* Outer pulse ring - only for selected or completed */}
        {(isSelected || isCompleted) && !isDimmed && (
          <motion.div
            className="absolute rounded-2xl"
            style={{
              width: nodeWidth + 16,
              height: nodeHeight + 16,
              left: -8,
              top: -8,
              border: `2px solid ${project.accentColor}`,
              opacity: 0.2,
            }}
            animate={
              isSelected
                ? {
                    scale: [1, 1.15, 1],
                    opacity: [0.2, 0.5, 0.2],
                  }
                : {}
            }
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}

        {/* Main node - solid background */}
        <motion.div
          className={`relative flex items-center justify-center rounded-2xl transition-all duration-300 ${
            isSelected
              ? "border-2"
              : isGrayed
                ? "border border-white/20"
                : "border-2 border-white/15 hover:border-white/25"
          }`}
          style={{
            width: nodeWidth,
            height: nodeHeight,
            background: isSelected
              ? "linear-gradient(135deg, #0a0a14 0%, #0e0e1c 100%)"
              : isGrayed
                ? "#0a0a12"
                : "linear-gradient(135deg, #0a0a14 0%, #0c0c18 100%)",
            borderColor: isSelected
              ? project.accentColor
              : isGrayed
                ? "rgba(255,255,255,0.05)"
                : undefined,
            boxShadow: isSelected
              ? `0 0 60px ${project.accentColor}50, 0 0 100px ${project.accentColor}25, inset 0 0 30px ${project.accentColor}15`
              : isGrayed
                ? "0 4px 20px rgba(0,0,0,0.5)"
                : "0 0 30px rgba(0,0,0,0.5)",
            filter: isGrayed && !isSelected && !isDimmed ? "grayscale(100%)" : "none",
            opacity: isGrayed && !isSelected && !isDimmed ? 0.5 : 1,
          }}
          animate={isSelected ? {
            boxShadow: [
              `0 0 60px ${project.accentColor}50, 0 0 100px ${project.accentColor}25, inset 0 0 30px ${project.accentColor}15`,
              `0 0 80px ${project.accentColor}60, 0 0 120px ${project.accentColor}35, inset 0 0 40px ${project.accentColor}20`,
              `0 0 60px ${project.accentColor}50, 0 0 100px ${project.accentColor}25, inset 0 0 30px ${project.accentColor}15`,
            ]
          } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {/* Project name - styled text */}
          <span
            className="text-lg font-bold tracking-wide transition-colors duration-300"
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

          {/* Live indicator */}
          {project.status === "live" && (
            <motion.div
              className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-green-500 border-2 border-[#0a0a12]"
              animate={{
                boxShadow: [
                  "0 0 0 0 rgba(34,197,94,0.7)",
                  "0 0 0 10px rgba(34,197,94,0)",
                ],
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          )}
        </motion.div>
      </motion.button>
    </motion.div>
  );
}

// Center hub display with staggered animations
function CenterHub({ selectedProject }: { selectedProject: Project | null }) {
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
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
      layout
    >
      <AnimatePresence mode="wait">
        {!selectedProject ? (
          <motion.div
            key="brand"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.3 } }}
            className="relative text-center"
          >
            {/* Central core visualization */}
            <motion.div
              className="relative w-56 h-56 flex items-center justify-center"
              style={{
                background:
                  "radial-gradient(circle, rgba(6,182,212,0.12) 0%, rgba(139,92,246,0.06) 50%, transparent 70%)",
              }}
            >
              {/* Rotating ring segments */}
              <motion.div
                className="absolute inset-0"
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              >
                {[0, 90, 180, 270].map((angle, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-full h-full"
                    style={{
                      transform: `rotate(${angle}deg)`,
                    }}
                  >
                    <div
                      className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-6 rounded-full"
                      style={{
                        background: "linear-gradient(to bottom, rgba(6,182,212,0.4), transparent)",
                      }}
                    />
                  </motion.div>
                ))}
              </motion.div>

              {/* Core content */}
              <div className="relative z-10">
                <motion.h1
                  className="text-5xl font-black tracking-tight text-white"
                  style={{
                    textShadow: "0 0 30px rgba(6,182,212,0.4)",
                  }}
                  animate={{
                    textShadow: [
                      "0 0 30px rgba(6,182,212,0.4)",
                      "0 0 50px rgba(139,92,246,0.5)",
                      "0 0 30px rgba(6,182,212,0.4)",
                    ],
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  DOLLAR
                </motion.h1>
                <motion.h2
                  className="text-3xl font-light tracking-[0.25em] text-cyan-400"
                  style={{
                    textShadow: "0 0 25px rgba(6,182,212,0.5)",
                  }}
                >
                  STORE
                </motion.h2>
              </div>

              {/* Orbiting electrons */}
              {[0, 120, 240].map((startAngle, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 rounded-full"
                  style={{
                    background:
                      i === 0 ? "#8b5cf6" : i === 1 ? "#06b6d4" : "#ec4899",
                    boxShadow: `0 0 12px ${
                      i === 0 ? "#8b5cf6" : i === 1 ? "#06b6d4" : "#ec4899"
                    }`,
                    left: "50%",
                    top: "50%",
                  }}
                  animate={{
                    x: [
                      Math.cos((startAngle * Math.PI) / 180) * 85,
                      Math.cos(((startAngle + 360) * Math.PI) / 180) * 85,
                    ],
                    y: [
                      Math.sin((startAngle * Math.PI) / 180) * 85,
                      Math.sin(((startAngle + 360) * Math.PI) / 180) * 85,
                    ],
                  }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear",
                    delay: i * 0.3,
                  }}
                />
              ))}
            </motion.div>

            <motion.p
              className="text-white/25 text-xs mt-2 tracking-[0.15em] uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Select a project
            </motion.p>
          </motion.div>
        ) : (
          <motion.div
            key={selectedProject.id}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative p-8 rounded-2xl max-w-md text-center"
            style={{
              background:
                "linear-gradient(135deg, rgba(10,10,18,0.95) 0%, rgba(10,10,18,0.85) 100%)",
              border: `1px solid ${selectedProject.accentColor}25`,
              boxShadow: `0 0 60px ${selectedProject.accentColor}10`,
            }}
          >
            {/* Icon pops in */}
            <motion.div variants={iconVariants} className="flex justify-center mb-6">
              <motion.div
                className={`w-16 h-16 rounded-xl bg-gradient-to-br ${selectedProject.gradient} flex items-center justify-center`}
                animate={{
                  boxShadow: [
                    `0 0 30px ${selectedProject.accentColor}40`,
                    `0 0 50px ${selectedProject.accentColor}50`,
                    `0 0 30px ${selectedProject.accentColor}40`,
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <selectedProject.icon size={32} className="text-white" />
              </motion.div>
            </motion.div>

            {/* Title slides up */}
            <motion.h2
              variants={titleVariants}
              className="text-3xl font-bold mb-3"
              style={{ color: selectedProject.accentColor }}
            >
              {selectedProject.name}
            </motion.h2>

            {/* Description fades in */}
            <motion.p
              variants={descriptionVariants}
              className="text-white/45 text-sm leading-relaxed mb-6"
            >
              {selectedProject.description}
            </motion.p>

            {/* Screenshot placeholder */}
            <motion.div
              variants={descriptionVariants}
              className="w-full h-32 rounded-lg mb-6 flex items-center justify-center"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px dashed rgba(255,255,255,0.08)",
              }}
            >
              <span className="text-white/15 text-xs">Screenshot coming soon</span>
            </motion.div>

            {selectedProject.status === "live" && selectedProject.url ? (
              <motion.a
                variants={actionVariants}
                href={selectedProject.url}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="neural-launch-app-btn"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-white font-semibold text-sm"
                style={{
                  background: `linear-gradient(135deg, ${selectedProject.accentColor} 0%, ${selectedProject.accentColor}99 100%)`,
                  boxShadow: `0 0 25px ${selectedProject.accentColor}30`,
                }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: `0 0 40px ${selectedProject.accentColor}50`,
                }}
                whileTap={{ scale: 0.98 }}
              >
                Launch <ExternalLink size={16} />
              </motion.a>
            ) : (
              <motion.div variants={actionVariants} className="space-y-2">
                <div className="flex items-center justify-center gap-3">
                  <div className="flex-1 max-w-[200px] h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: selectedProject.accentColor }}
                      initial={{ width: 0 }}
                      animate={{ width: `${selectedProject.progress}%` }}
                      transition={{ duration: 1.2, delay: 0.4 }}
                    />
                  </div>
                  <span
                    className="text-xs font-mono font-semibold"
                    style={{ color: selectedProject.accentColor }}
                  >
                    {selectedProject.progress}%
                  </span>
                </div>
                <p className="text-white/20 text-xs uppercase tracking-wider">
                  In Development
                </p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function NeuralNetwork({ projects, orbitMode }: NeuralNetworkProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const selectedIndex = selectedProject
    ? projects.findIndex((p) => p.id === selectedProject.id)
    : null;
  // Featured mode uses larger orbit to accommodate bigger text nodes
  const orbitRadius = orbitMode === "featured" ? 450 : 420;

  // Use appropriate node component based on mode
  const NodeComponent = orbitMode === "featured" ? TextNeuralNode : NeuralNode;

  // Track selection state for spotlight effect
  const hasSelection = selectedProject !== null;

  return (
    <div className="relative w-full h-screen bg-[#0a0a12] overflow-hidden">
      {/* Architectural blueprint background */}
      <BlueprintBackground />
      <NeuralPulseWaves />

      {/* Neural connections */}
      <NeuralConnections
        projects={projects}
        selectedIndex={selectedIndex}
        orbitRadius={orbitRadius}
      />

      {/* Neural nodes - z-20 ensures nodes are above background elements */}
      <div className="z-20">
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

      {/* Center hub */}
      <CenterHub selectedProject={selectedProject} />

      {/* Close button */}
      <AnimatePresence>
        {selectedProject && (
          <motion.button
            data-testid="neural-close-project-btn"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => setSelectedProject(null)}
            className="absolute top-8 left-1/2 -translate-x-1/2 z-30 p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all"
          >
            <X size={20} className="text-white/60" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
