"use client";

import { motion } from "framer-motion";
import { Project } from "@/data/projects";

interface LightBeamProps {
    selectedProject: Project | null;
    selectedIndex: number | null;
    total: number;
    orbitRadius: number;
}

// Light beam connecting selected node to center
export default function LightBeam({
    selectedProject,
    selectedIndex,
    total,
    orbitRadius,
}: LightBeamProps) {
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
