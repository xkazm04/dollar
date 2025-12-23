"use client";

import { memo, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";

interface ScreenshotGridProps {
    accentColor: string;
}

interface ScreenshotQuarterProps {
    imageSrc: string;
    index: number;
    accentColor: string;
    onExpand: (index: number) => void;
}

// Individual quarter screenshot component
const ScreenshotQuarter = memo(function ScreenshotQuarter({
    imageSrc,
    index,
    accentColor,
    onExpand,
}: ScreenshotQuarterProps) {
    return (
        <motion.div
            className="relative cursor-pointer overflow-hidden rounded-md group"
            style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.08)",
                zIndex: 1, // Default z-index
            }}
            whileHover={{
                scale: 1.05,
                zIndex: 10, // Bring to front on hover
                boxShadow: `0 0 30px ${accentColor}40`,
                transition: { duration: 0.2 }
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onExpand(index)}
            layoutId={`screenshot-container-${index}`}
        >
            {/* Screenshot image */}
            <motion.div
                className="relative w-full h-full"
                layoutId={`screenshot-image-${index}`}
            >
                <Image
                    src={imageSrc}
                    alt={`Screenshot ${index + 1}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(min-width: 1536px) 25vw, 50vw"
                />
            </motion.div>

            {/* Hover overlay */}
            <motion.div
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                style={{
                    background: `linear-gradient(135deg, ${accentColor}40, transparent)`,
                }}
            >
                <div
                    className="px-3 py-1.5 rounded-full text-xs font-medium text-white/90"
                    style={{
                        background: "rgba(0,0,0,0.6)",
                        backdropFilter: "blur(4px)",
                        border: "1px solid rgba(255,255,255,0.2)"
                    }}
                >
                    Expand View
                </div>
            </motion.div>

            {/* Corner accent */}
            <div
                className="absolute top-0 left-0 w-8 h-8"
                style={{
                    background: `linear-gradient(135deg, ${accentColor}60 0%, transparent 60%)`,
                }}
            />
        </motion.div>
    );
});

// Projector light wash overlay for fullscreen
const ProjectorLightOverlay = memo(function ProjectorLightOverlay() {
    return (
        <>
            {/* Warm projector light gradient */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: `
            radial-gradient(ellipse 120% 100% at 30% 0%, rgba(255,200,100,0.08) 0%, transparent 50%),
            radial-gradient(ellipse 80% 60% at 70% 100%, rgba(255,180,80,0.05) 0%, transparent 40%)
          `,
                }}
            />

            {/* Edge vignette */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.4) 100%)",
                }}
            />

            {/* Subtle light flicker */}
            <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: "radial-gradient(ellipse at 50% 30%, rgba(255,220,150,0.03) 0%, transparent 60%)",
                }}
                animate={{
                    opacity: [0.5, 0.8, 0.6, 0.9, 0.5],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            {/* Scanlines effect */}
            <div
                className="absolute inset-0 pointer-events-none opacity-[0.03]"
                style={{
                    backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0,0,0,0.5) 2px,
            rgba(0,0,0,0.5) 4px
          )`,
                }}
            />
        </>
    );
});

// Fullscreen expanded view
const ExpandedScreenshot = memo(function ExpandedScreenshot({
    imageSrc,
    index,
    accentColor,
    onClose,
}: {
    imageSrc: string;
    index: number;
    accentColor: string;
    onClose: () => void;
}) {
    // Handle keyboard escape
    const handleKeyDown = useCallback(
        (e: React.KeyboardEvent) => {
            if (e.key === "Escape") {
                onClose();
            }
        },
        [onClose]
    );

    return (
        <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            onKeyDown={handleKeyDown}
            tabIndex={0}
        >
            {/* Backdrop */}
            <motion.div
                className="absolute inset-0"
                style={{ background: "rgba(0,0,0,0.9)" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
            />

            {/* Expanded image container */}
            <motion.div
                className="relative w-full h-full max-w-7xl max-h-[90vh] rounded-xl overflow-hidden cursor-zoom-out"
                style={{
                    boxShadow: `0 0 100px ${accentColor}20, 0 25px 80px rgba(0,0,0,0.8)`,
                    background: "#000"
                }}
                layoutId={`screenshot-container-${index}`}
                onClick={onClose} // Click to close (toggle behavior)
            >
                {/* Image */}
                <motion.div
                    className="relative w-full h-full"
                    layoutId={`screenshot-image-${index}`}
                >
                    <Image
                        src={imageSrc}
                        alt={`Screenshot ${index + 1} expanded`}
                        fill
                        className="object-contain"
                        sizes="90vw"
                        priority
                    />
                </motion.div>

                {/* Projector light overlay */}
                <ProjectorLightOverlay />

                {/* Close button */}
                <motion.button
                    className="absolute top-6 right-6 w-12 h-12 rounded-full flex items-center justify-center z-50"
                    style={{
                        background: "rgba(0,0,0,0.6)",
                        backdropFilter: "blur(8px)",
                        border: "1px solid rgba(255,255,255,0.1)",
                    }}
                    whileHover={{ scale: 1.1, background: "rgba(255,255,255,0.2)" }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => {
                        e.stopPropagation();
                        onClose();
                    }}
                >
                    <X size={24} className="text-white" />
                </motion.button>

                {/* Frame accent corners */}
                <div
                    className="absolute top-0 left-0 w-32 h-32 pointer-events-none"
                    style={{
                        background: `linear-gradient(135deg, ${accentColor}30 0%, transparent 50%)`,
                    }}
                />
                <div
                    className="absolute bottom-0 right-0 w-32 h-32 pointer-events-none"
                    style={{
                        background: `linear-gradient(-45deg, ${accentColor}30 0%, transparent 50%)`,
                    }}
                />
            </motion.div>
        </motion.div>
    );
});

// Main screenshot grid component
export const ScreenshotGrid = memo(function ScreenshotGrid({
    accentColor,
}: ScreenshotGridProps) {
    const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

    // Test images - using grimoire.png for all 4 quarters
    const screenshots = [
        "/grimoire.png",
        "/grimoire.png",
        "/grimoire.png",
        "/grimoire.png",
    ];

    const handleExpand = useCallback((index: number) => {
        setExpandedIndex(prev => prev === index ? null : index);
    }, []);

    const handleClose = useCallback(() => {
        setExpandedIndex(null);
    }, []);

    return (
        <>
            {/* 2x2 Grid - Always visible */}
            <div className="grid grid-cols-2 grid-rows-2 gap-3 w-full h-full p-2">
                {screenshots.map((src, index) => (
                    <ScreenshotQuarter
                        key={index}
                        imageSrc={src}
                        index={index}
                        accentColor={accentColor}
                        onExpand={handleExpand}
                    />
                ))}
            </div>

            {/* Fullscreen expanded view */}
            <AnimatePresence>
                {expandedIndex !== null && (
                    <ExpandedScreenshot
                        imageSrc={screenshots[expandedIndex]}
                        index={expandedIndex}
                        accentColor={accentColor}
                        onClose={handleClose}
                    />
                )}
            </AnimatePresence>
        </>
    );
});
