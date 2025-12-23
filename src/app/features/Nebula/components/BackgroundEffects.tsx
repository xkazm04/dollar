"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

// Check if a point is within the exclusion zone (center area where main content is)
// Returns true if the point should be hidden/dimmed
export function isInCenterZone(x: number, y: number, orbitRadius: number = 380): boolean {
    // x, y are in percentages (0-100)
    // Convert to distance from center (50, 50)
    const dx = x - 50;
    const dy = y - 50;

    // Stargate is larger and more "solid", so clear a bigger area
    // ~45% radius clears the main ring area
    const distFromCenter = Math.sqrt(dx * dx + dy * dy);
    return distFromCenter < 45;
}

// Twinkling stars field - Optimized
export function StarField() {
    const stars = useMemo(() => {
        const allStars = [];
        let attempts = 0;
        // Reduced from 100 to 50 for performance
        while (allStars.length < 50 && attempts < 200) {
            attempts++;
            const x = Math.random() * 100;
            const y = Math.random() * 100;

            // Skip stars in center zone entirely
            if (isInCenterZone(x, y)) continue;

            allStars.push({
                id: allStars.length,
                x,
                y,
                size: Math.random() * 2 + 1, // Slightly larger to compensate for fewer count
                opacity: Math.random() * 0.5 + 0.2,
                twinkleDuration: 3 + Math.random() * 5,
                twinkleDelay: Math.random() * 5,
            });
        }
        return allStars;
    }, []);

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {stars.map((star) => (
                <motion.div
                    key={star.id}
                    className="absolute rounded-full bg-white"
                    style={{
                        left: `${star.x}%`,
                        top: `${star.y}%`,
                        width: star.size,
                        height: star.size,
                        willChange: "opacity, transform",
                    }}
                    animate={{
                        opacity: [star.opacity, star.opacity * 2.5, star.opacity],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: star.twinkleDuration,
                        delay: star.twinkleDelay,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            ))}
        </div>
    );
}

// Cosmic dust clouds - Optimized - very subtle
export function CosmicDust() {
    const clouds = useMemo(() => {
        // Reduced to 3 key areas
        return [
            { id: 0, x: 5, y: 10, size: 250, color: "139,92,246", opacity: 0.04 },
            { id: 1, x: 95, y: 15, size: 200, color: "6,182,212", opacity: 0.035 },
            { id: 2, x: 50, y: 90, size: 220, color: "236,72,153", opacity: 0.03 },
        ];
    }, []);

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {clouds.map((cloud) => (
                <motion.div
                    key={cloud.id}
                    className="absolute rounded-full blur-3xl"
                    style={{
                        left: `${cloud.x}%`,
                        top: `${cloud.y}%`,
                        width: cloud.size,
                        height: cloud.size,
                        background: `radial-gradient(circle, rgba(${cloud.color},${cloud.opacity}) 0%, transparent 70%)`,
                        transform: "translate(-50%, -50%)",
                        willChange: "transform, opacity",
                    }}
                    animate={{
                        x: [0, 20, -20, 0],
                        y: [0, -15, 15, 0],
                        scale: [1, 1.05, 0.95, 1],
                        opacity: [cloud.opacity, cloud.opacity * 1.3, cloud.opacity * 0.9, cloud.opacity],
                    }}
                    transition={{
                        duration: 25 + cloud.id * 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            ))}
        </div>
    );
}

// Aurora borealis effect at edges
export function AuroraEffect() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {/* Top aurora */}
            <motion.div
                className="absolute -top-20 left-0 right-0 h-64"
                style={{
                    background: "linear-gradient(180deg, rgba(139,92,246,0.15) 0%, rgba(6,182,212,0.08) 50%, transparent 100%)",
                    filter: "blur(40px)",
                    willChange: "opacity, transform",
                }}
                animate={{
                    opacity: [0.3, 0.5, 0.3],
                    scaleY: [1, 1.1, 1],
                }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />
            {/* Bottom subtle glow */}
            <motion.div
                className="absolute -bottom-20 left-0 right-0 h-48"
                style={{
                    background: "linear-gradient(0deg, rgba(236,72,153,0.1) 0%, transparent 100%)",
                    filter: "blur(60px)",
                }}
                animate={{
                    opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />
        </div>
    );
}

// Floating particles that drift slowly - Optimized
export function DriftingParticles() {
    const particles = useMemo(() => {
        const allParticles = [];
        let attempts = 0;
        // Reduced to 8 for performance
        while (allParticles.length < 8 && attempts < 50) {
            attempts++;
            const x = Math.random() * 100;
            const y = Math.random() * 100;

            // Skip particles in center zone
            if (isInCenterZone(x, y)) continue;

            allParticles.push({
                id: allParticles.length,
                x,
                y,
                size: 2 + Math.random() * 3,
                color: allParticles.length % 2 === 0 ? "#a78bfa" : "#22d3ee",
                duration: 20 + Math.random() * 20, // Slower for elegance
            });
        }
        return allParticles;
    }, []);

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {particles.map((particle) => (
                <motion.div
                    key={particle.id}
                    className="absolute rounded-full"
                    style={{
                        left: `${particle.x}%`,
                        top: `${particle.y}%`,
                        width: particle.size,
                        height: particle.size,
                        background: particle.color,
                        boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
                        opacity: 0.4,
                        willChange: "transform, opacity",
                    }}
                    animate={{
                        x: [0, 30, -20, 10, 0],
                        y: [0, -30, 15, -40, 0],
                        opacity: [0.2, 0.5, 0.3, 0.5, 0.2],
                    }}
                    transition={{
                        duration: particle.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            ))}
        </div>
    );
}

// Orbit focus aura - subtle lighting effect around the orbit area
export function OrbitAura({ radius }: { radius: number }) {
    return (
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            {/* Outer shadow/vignette - darkens edges beyond orbit */}
            <div
                className="absolute rounded-full"
                style={{
                    width: (radius + 150) * 2,
                    height: (radius + 150) * 2,
                    left: -(radius + 150),
                    top: -(radius + 150),
                    background: `radial-gradient(circle, transparent 0%, transparent ${Math.round((radius / (radius + 150)) * 100)}%, rgba(5,5,8,0.4) ${Math.round((radius / (radius + 150)) * 100) + 15}%, rgba(5,5,8,0.7) 100%)`,
                }}
            />
            {/* Inner glow ring - subtle highlight at orbit boundary */}
            <motion.div
                className="absolute rounded-full"
                style={{
                    width: radius * 2 + 100,
                    height: radius * 2 + 100,
                    left: -radius - 50,
                    top: -radius - 50,
                    background: `radial-gradient(circle, transparent 70%, rgba(139,92,246,0.04) 85%, rgba(6,182,212,0.03) 95%, transparent 100%)`,
                }}
                animate={{
                    opacity: [0.6, 1, 0.6],
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
        </div>
    );
}
