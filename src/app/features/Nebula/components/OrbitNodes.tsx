"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Project } from "@/data/projects";

interface OrbitItemProps {
    project: Project;
    index: number;
    total: number;
    isSelected: boolean;
    hasSelection: boolean;
    onClick: () => void;
    orbitRadius: number;
}

// Orbit item component - larger for future logos, grayed out if not complete
export function OrbitItem({
    project,
    index,
    total,
    isSelected,
    hasSelection,
    onClick,
    orbitRadius,
}: OrbitItemProps) {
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
                className={`relative flex items-center justify-center cursor-pointer transition-all duration-500 ${isSelected ? "z-30" : "z-10"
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
                    className={`relative w-full h-full rounded-2xl flex flex-col items-center justify-center gap-1 transition-all duration-300 ${isSelected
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
export function TextOrbitItem({
    project,
    index,
    total,
    isSelected,
    hasSelection,
    onClick,
    orbitRadius,
}: OrbitItemProps) {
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
                className={`relative flex items-center justify-center cursor-pointer transition-all duration-500 ${isSelected ? "z-30" : "z-10"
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
                    className={`relative w-full h-full rounded-2xl flex items-center justify-center transition-all duration-300 ${isSelected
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
