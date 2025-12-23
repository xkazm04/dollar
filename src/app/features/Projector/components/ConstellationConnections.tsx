"use client";

import { memo, useMemo } from "react";
import { motion } from "framer-motion";
import { Project, projects, categoryInfo } from "@/data/projects";
import { ORBIT_CONFIG } from "../types";

interface ConstellationConnectionsProps {
  displayedProjects: Project[];
  selectedProject: Project | null;
  hoveredProject: Project | null;
  orbitRadius: number;
  orbitMode: "full" | "featured";
}

interface ConnectionLine {
  from: { x: number; y: number; project: Project };
  to: { x: number; y: number; project: Project };
  type: "related" | "category" | "shared-tech";
  strength: number; // 0-1, affects opacity/thickness
}

// Calculate node position on orbit
function getNodePosition(
  index: number,
  total: number,
  radius: number,
  orbitMode: "full" | "featured"
): { x: number; y: number } {
  const angle = (index / total) * 360 - 90;
  const nodeSize =
    orbitMode === "featured"
      ? ORBIT_CONFIG.featured.nodeWidth
      : ORBIT_CONFIG.full.nodeSize;
  const x = Math.cos((angle * Math.PI) / 180) * radius;
  const y = Math.sin((angle * Math.PI) / 180) * radius;
  return { x, y };
}

// Traveling pulse along connection
const TravelingPulse = memo(function TravelingPulse({
  pathId,
  color,
  delay = 0,
}: {
  pathId: string;
  color: string;
  delay?: number;
}) {
  return (
    <motion.circle
      r="3"
      fill={color}
      filter="url(#glow)"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0] }}
      transition={{
        duration: 2,
        delay,
        repeat: Infinity,
        repeatDelay: 1,
      }}
    >
      <animateMotion
        dur="2s"
        repeatCount="indefinite"
        begin={`${delay}s`}
      >
        <mpath href={`#${pathId}`} />
      </animateMotion>
    </motion.circle>
  );
});

// Single connection line with animation
const ConnectionLine = memo(function ConnectionLineComponent({
  line,
  index,
  isActive,
}: {
  line: ConnectionLine;
  index: number;
  isActive: boolean;
}) {
  const pathId = `connection-${index}`;
  const color =
    line.type === "related"
      ? line.from.project.accentColor
      : line.type === "category"
        ? categoryInfo[line.from.project.category].color
        : "#666";

  // Create curved path between points
  const midX = (line.from.x + line.to.x) / 2;
  const midY = (line.from.y + line.to.y) / 2;
  // Add curve by offsetting control point perpendicular to the line
  const dx = line.to.x - line.from.x;
  const dy = line.to.y - line.from.y;
  const perpX = -dy * 0.2;
  const perpY = dx * 0.2;
  const ctrlX = midX + perpX;
  const ctrlY = midY + perpY;

  const pathD = `M ${line.from.x} ${line.from.y} Q ${ctrlX} ${ctrlY} ${line.to.x} ${line.to.y}`;

  return (
    <g>
      {/* Main connection line */}
      <motion.path
        id={pathId}
        d={pathD}
        fill="none"
        stroke={color}
        strokeWidth={isActive ? 2 : 1}
        strokeDasharray={line.type === "related" ? "none" : "4 4"}
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: isActive ? 1 : 0,
          opacity: isActive ? line.strength * 0.6 : 0,
        }}
        transition={{
          pathLength: { duration: 0.6, delay: index * 0.1 },
          opacity: { duration: 0.3 },
        }}
        style={{
          filter: isActive ? `drop-shadow(0 0 4px ${color})` : "none",
        }}
      />

      {/* Traveling pulse */}
      {isActive && line.type === "related" && (
        <TravelingPulse pathId={pathId} color={color} delay={index * 0.3} />
      )}

      {/* Connection endpoint markers */}
      {isActive && (
        <>
          <motion.circle
            cx={line.from.x}
            cy={line.from.y}
            r="4"
            fill={color}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.8 }}
            transition={{ delay: 0.3 + index * 0.1 }}
          />
          <motion.circle
            cx={line.to.x}
            cy={line.to.y}
            r="4"
            fill={line.to.project.accentColor}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.8 }}
            transition={{ delay: 0.4 + index * 0.1 }}
          />
        </>
      )}
    </g>
  );
});

// Category highlight ring
const CategoryRing = memo(function CategoryRing({
  projects: categoryProjects,
  allProjects,
  orbitRadius,
  orbitMode,
  color,
  isActive,
}: {
  projects: Project[];
  allProjects: Project[];
  orbitRadius: number;
  orbitMode: "full" | "featured";
  color: string;
  isActive: boolean;
}) {
  if (!isActive || categoryProjects.length < 2) return null;

  // Get positions of all projects in this category
  const positions = categoryProjects.map((project) => {
    const index = allProjects.findIndex((p) => p.id === project.id);
    return getNodePosition(index, allProjects.length, orbitRadius, orbitMode);
  });

  // Create a path connecting all category projects
  if (positions.length < 2) return null;

  // Sort positions by angle for proper polygon drawing
  const sortedPositions = [...positions].sort((a, b) => {
    const angleA = Math.atan2(a.y, a.x);
    const angleB = Math.atan2(b.y, b.x);
    return angleA - angleB;
  });

  const pathD =
    sortedPositions.reduce((acc, pos, i) => {
      return acc + (i === 0 ? `M ${pos.x} ${pos.y}` : ` L ${pos.x} ${pos.y}`);
    }, "") + " Z";

  return (
    <motion.path
      d={pathD}
      fill={`${color}08`}
      stroke={color}
      strokeWidth={1}
      strokeDasharray="8 4"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 0.5, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      style={{
        transformOrigin: "center",
      }}
    />
  );
});

export const ConstellationConnections = memo(function ConstellationConnections({
  displayedProjects,
  selectedProject,
  hoveredProject,
  orbitRadius,
  orbitMode,
}: ConstellationConnectionsProps) {
  const activeProject = selectedProject || hoveredProject;

  // Calculate connection lines
  const connections = useMemo(() => {
    if (!activeProject) return [];

    const lines: ConnectionLine[] = [];
    const activeIndex = displayedProjects.findIndex(
      (p) => p.id === activeProject.id
    );
    if (activeIndex === -1) return [];

    const activePos = getNodePosition(
      activeIndex,
      displayedProjects.length,
      orbitRadius,
      orbitMode
    );

    // Add connections to related projects
    activeProject.relatedProjects.forEach((relatedId) => {
      const relatedIndex = displayedProjects.findIndex(
        (p) => p.id === relatedId
      );
      if (relatedIndex === -1) return;

      const relatedProject = displayedProjects[relatedIndex];
      const relatedPos = getNodePosition(
        relatedIndex,
        displayedProjects.length,
        orbitRadius,
        orbitMode
      );

      lines.push({
        from: { ...activePos, project: activeProject },
        to: { ...relatedPos, project: relatedProject },
        type: "related",
        strength: 1,
      });
    });

    // Add connections to same-category projects (weaker)
    displayedProjects.forEach((project, index) => {
      if (
        project.id === activeProject.id ||
        activeProject.relatedProjects.includes(project.id)
      )
        return;
      if (project.category !== activeProject.category) return;

      const pos = getNodePosition(
        index,
        displayedProjects.length,
        orbitRadius,
        orbitMode
      );

      lines.push({
        from: { ...activePos, project: activeProject },
        to: { ...pos, project },
        type: "category",
        strength: 0.4,
      });
    });

    return lines;
  }, [activeProject, displayedProjects, orbitRadius, orbitMode]);

  // Get category projects for highlighting
  const categoryProjects = useMemo(() => {
    if (!activeProject) return [];
    return displayedProjects.filter(
      (p) => p.category === activeProject.category
    );
  }, [activeProject, displayedProjects]);

  const isActive = activeProject !== null;

  return (
    <svg
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      style={{
        width: orbitRadius * 2 + 100,
        height: orbitRadius * 2 + 100,
        overflow: "visible",
      }}
      viewBox={`${-orbitRadius - 50} ${-orbitRadius - 50} ${orbitRadius * 2 + 100} ${orbitRadius * 2 + 100}`}
    >
      {/* Glow filter */}
      <defs>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Category highlight area */}
      {activeProject && (
        <CategoryRing
          projects={categoryProjects}
          allProjects={displayedProjects}
          orbitRadius={orbitRadius}
          orbitMode={orbitMode}
          color={categoryInfo[activeProject.category].color}
          isActive={isActive && categoryProjects.length > 1}
        />
      )}

      {/* Connection lines */}
      {connections.map((line, index) => (
        <ConnectionLine
          key={`${line.from.project.id}-${line.to.project.id}`}
          line={line}
          index={index}
          isActive={isActive}
        />
      ))}
    </svg>
  );
});
