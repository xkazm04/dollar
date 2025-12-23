"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Project } from "@/data/projects";
import { X } from "lucide-react";
import { NebulaProps } from "./types";
import {
    StarField,
    CosmicDust,
    AuroraEffect,
    DriftingParticles,
    OrbitAura,
    StargateRing,
    OrbitItem,
    TextOrbitItem,
    LightBeam,
    BrandCenter,
} from "./components";

export default function Nebula({ projects, orbitMode }: NebulaProps) {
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

            {/* Orbit visualization - Stargate */}
            <StargateRing radius={orbitRadius} />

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
