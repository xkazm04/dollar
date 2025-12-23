"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Project } from "@/data/projects";
import { ExternalLink } from "lucide-react";

// Center brand display - expanded for future screenshot with staggered animations
export default function BrandCenter({ selectedProject }: { selectedProject: Project | null }) {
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
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
            layout
        >
            <AnimatePresence mode="wait">
                {!selectedProject ? (
                    <motion.div
                        key="brand"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.3 } }}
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
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="text-center max-w-lg px-8"
                    >
                        {/* App icon with glow - pops in */}
                        <motion.div
                            variants={iconVariants}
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

                        {/* Title slides up */}
                        <motion.h2
                            variants={titleVariants}
                            className="text-5xl font-bold mb-4"
                            style={{
                                background: `linear-gradient(135deg, #fff 0%, ${selectedProject.accentColor} 100%)`,
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                            }}
                        >
                            {selectedProject.name}
                        </motion.h2>

                        {/* Description fades in */}
                        <motion.p
                            variants={descriptionVariants}
                            className="text-white/50 text-lg leading-relaxed mb-8"
                        >
                            {selectedProject.description}
                        </motion.p>

                        {/* Screenshot placeholder area */}
                        <motion.div
                            variants={descriptionVariants}
                            className="w-full h-48 rounded-xl mb-8 flex items-center justify-center"
                            style={{
                                background: "rgba(255,255,255,0.03)",
                                border: "1px dashed rgba(255,255,255,0.1)",
                            }}
                        >
                            <span className="text-white/20 text-sm">Screenshot coming soon</span>
                        </motion.div>

                        {selectedProject.status === "live" && selectedProject.url ? (
                            <motion.a
                                variants={actionVariants}
                                href={selectedProject.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-testid="launch-app-btn"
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
                            <motion.div variants={actionVariants} className="space-y-4">
                                <div className="flex items-center justify-center gap-4">
                                    <div className="h-3 w-64 bg-white/10 rounded-full overflow-hidden">
                                        <motion.div
                                            className={`h-full bg-gradient-to-r ${selectedProject.gradient} rounded-full`}
                                            initial={{ width: 0 }}
                                            animate={{ width: `${selectedProject.progress}%` }}
                                            transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 }}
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
                            </motion.div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
