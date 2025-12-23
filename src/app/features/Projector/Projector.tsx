"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Project } from "@/data/projects";
import { ProjectorProps, ORBIT_CONFIG } from "./types";
import {
  FilmGrain,
  DustParticles,
  CinemaCurtains,
  AmbientGlow,
  ProjectorBeam,
  FilmReelNode,
  TextFilmNode,
  FilmOrbitRings,
  ProjectedScreen,
  CinemaCenter,
  CinematicEntry,
  ConstellationConnections,
} from "./components";

// Film switching states
type SwitchingState = "idle" | "returning" | "centering" | "projecting";

export default function Projector({ projects, orbitMode }: ProjectorProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const [switchingState, setSwitchingState] = useState<SwitchingState>("idle");
  const [returningProject, setReturningProject] = useState<Project | null>(null);
  const [centeringProject, setCenteringProject] = useState<Project | null>(null);
  const [entryComplete, setEntryComplete] = useState(false);

  // Get orbit configuration
  const orbitRadius = orbitMode === "featured"
    ? ORBIT_CONFIG.featured.radius
    : ORBIT_CONFIG.full.radius;

  const orbitCenterX = selectedProject
    ? ORBIT_CONFIG.centerX.projecting
    : ORBIT_CONFIG.centerX.idle;

  const hasSelection = selectedProject !== null;
  const NodeComponent = orbitMode === "featured" ? TextFilmNode : FilmReelNode;

  // Mouse tracking for parallax and spotlight
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Handle entry sequence completion
  const handleEntryComplete = useCallback(() => {
    setEntryComplete(true);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;

    // Normalize coordinates to -1 to 1 range
    const x = (clientX / innerWidth) * 2 - 1;
    const y = (clientY / innerHeight) * 2 - 1;

    setMousePos({ x, y });
  }, []);

  // Handle film switching animation sequence
  const handleProjectSelect = useCallback((project: Project) => {
    // If clicking the same project, deselect - return film to orbit
    if (selectedProject?.id === project.id) {
      setSwitchingState("returning");
      setReturningProject(project);
      setSelectedProject(null);

      // After return animation completes
      setTimeout(() => {
        setReturningProject(null);
        setSwitchingState("idle");
      }, 500);
      return;
    }

    // If already projecting, switch films
    if (selectedProject) {
      const oldProject = selectedProject;
      setSwitchingState("returning");
      setReturningProject(oldProject);
      setSelectedProject(null);

      // Step 1: Return current film to orbit position
      setTimeout(() => {
        setReturningProject(null);
        setSwitchingState("centering");
        setCenteringProject(project);

        // Step 2: New film moves to center, then starts projecting
        setTimeout(() => {
          setSelectedProject(project);
          setCenteringProject(null);
          setSwitchingState("idle");
        }, 500);
      }, 400);
    } else {
      // No current selection - bring new film to center then project
      setSwitchingState("centering");
      setCenteringProject(project);

      // After centering animation, start projecting
      setTimeout(() => {
        setSelectedProject(project);
        setCenteringProject(null);
        setSwitchingState("idle");
      }, 500);
    }
  }, [selectedProject]);

  return (
    <CinematicEntry onComplete={handleEntryComplete}>
      <div
        className="relative w-full h-screen bg-[#080808] overflow-hidden"
        onMouseMove={handleMouseMove}
      >
        {/* Static background elements */}
        <CinemaCurtains />
        <FilmGrain />

        {/* Animated background */}
        <AmbientGlow orbitCenterX={orbitCenterX} hasSelection={hasSelection} mousePos={mousePos} />

        {/* Dust particles - only when projecting */}
        <DustParticles isProjecting={hasSelection} mousePos={mousePos} />

        {/* Projector light beam */}
        <AnimatePresence>
          {selectedProject && (
            <ProjectorBeam
              isProjecting={hasSelection}
              accentColor={selectedProject.accentColor}
              orbitCenterX={orbitCenterX}
            />
          )}
        </AnimatePresence>

        {/* Orbit container */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2"
          animate={{
            left: `${orbitCenterX}%`,
            x: "-50%",
          }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          style={{ willChange: "transform" }}
        >
          {/* Constellation connections - show relationships */}
          <ConstellationConnections
            displayedProjects={projects}
            selectedProject={selectedProject}
            hoveredProject={hoveredProject}
            orbitRadius={orbitRadius}
            orbitMode={orbitMode}
          />

          {/* Orbit rings */}
          <FilmOrbitRings radius={orbitRadius} mousePos={mousePos} />

          {/* Orbit nodes */}
          <div className="relative z-20">
            {projects.map((project, index) => {
              // Selected project stays locked in center while projecting
              const isSelected = selectedProject?.id === project.id;
              // Centering: new film animating to center before projection
              const isCentering = centeringProject?.id === project.id;
              // Returning: film animating back to orbit position
              const isReturning = returningProject?.id === project.id;
              // In center if selected (projecting) or centering animation
              const isInCenter = isSelected || isCentering;

              return (
                <NodeComponent
                  key={project.id}
                  project={project}
                  index={index}
                  total={projects.length}
                  isSelected={isSelected}
                  isInCenter={isInCenter}
                  hasSelection={hasSelection || switchingState !== "idle"}
                  onClick={() => handleProjectSelect(project)}
                  orbitRadius={orbitRadius}
                  mousePos={mousePos}
                  onHover={(isHovered) =>
                    setHoveredProject(isHovered ? project : null)
                  }
                />
              );
            })}
          </div>

          {/* Center branding - hide when any film is in center */}
          <CinemaCenter selectedProject={selectedProject || centeringProject} />
        </motion.div>

        {/* Projected screen */}
        <AnimatePresence>
          <ProjectedScreen
            selectedProject={selectedProject}
            isVisible={hasSelection}
            mousePos={mousePos}
          />
        </AnimatePresence>
      </div>
    </CinematicEntry>
  );
}
