"use client";

import { motion } from "framer-motion";

// Stargate Ring Component - High Fidelity
export default function StargateRing({ radius }: { radius: number }) {
    // Chevron logic - 9 chevrons evenly spaced
    const chevrons = Array.from({ length: 9 }).map((_, i) => ({
        angle: (i * 360) / 9,
        id: i
    }));

    return (
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            {/* 
         REMOVED: Event Horizon (Ripple Effect) 
         The center is now empty space as requested.
      */}

            {/* Main Stargate Structure - Outer Ring (Static/Support) */}
            {/* Base Dark Metal Ring */}
            <div
                className="absolute rounded-full"
                style={{
                    width: radius * 2 + 50,
                    height: radius * 2 + 50,
                    left: -radius - 25,
                    top: -radius - 25,
                    background: "linear-gradient(135deg, #1a1a20 0%, #0d0d10 100%)",
                    boxShadow: `
            0 0 60px rgba(0,0,0,0.8), 
            inset 0 0 20px rgba(0,0,0,1),
            inset 2px 2px 5px rgba(255,255,255,0.05),
            inset -2px -2px 5px rgba(0,0,0,0.8)
          `,
                    border: "1px solid rgba(255,255,255,0.05)"
                }}
            >
                {/* Stone/Metal Texture Pattern - Naquadah Simulation */}
                <div
                    className="absolute inset-0 rounded-full opacity-30"
                    style={{
                        background: `
              repeating-radial-gradient(circle at 50% 50%, transparent 0, transparent 10px, rgba(0,0,0,0.2) 11px, transparent 12px),
              repeating-conic-gradient(from 0deg, transparent 0deg, transparent 10deg, rgba(0,0,0,0.4) 10.5deg, transparent 11deg)
            `
                    }}
                />
            </div>

            {/* Beveled Edge / Detail Ring */}
            <div
                className="absolute rounded-full"
                style={{
                    width: radius * 2 + 36,
                    height: radius * 2 + 36,
                    left: -radius - 18,
                    top: -radius - 18,
                    border: "4px solid rgba(40,40,50,0.8)",
                    boxShadow: "0 0 10px rgba(0,0,0,0.5)"
                }}
            />

            {/* Inner Rotating Ring (Glyph Track) */}
            <motion.div
                className="absolute rounded-full"
                style={{
                    width: radius * 2 + 10,
                    height: radius * 2 + 10,
                    left: -radius - 5,
                    top: -radius - 5,
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 180, repeat: Infinity, ease: "linear" }}
            >
                {/* Track Background */}
                <div
                    className="absolute inset-0 rounded-full border-[18px] border-[#121218]"
                    style={{
                        boxShadow: "inset 0 0 10px rgba(0,0,0,0.8)"
                    }}
                />

                {/* Glyphs - Simulated by light blocks */}
                <div
                    className="absolute inset-0 rounded-full opacity-60"
                    style={{
                        background: "repeating-conic-gradient(from 0deg, transparent 0deg, transparent 8deg, rgba(200,200,220,0.1) 9deg, rgba(200,200,220,0.2) 9.5deg, rgba(200,200,220,0.1) 10deg, transparent 10deg, transparent 12deg)"
                    }}
                />
            </motion.div>

            {/* Chevrons - The V-shaped locks - High Detail */}
            {chevrons.map((chevron) => (
                <div
                    key={chevron.id}
                    className="absolute w-14 h-20"
                    style={{
                        left: "50%",
                        top: "50%",
                        transform: `translate(-50%, -50%) rotate(${chevron.angle}deg) translateY(-${radius + 22}px)`,
                    }}
                >
                    {/* Mechanical Housing Container */}
                    <div className="relative w-full h-full drop-shadow-2xl">
                        {/* Main Metal Body */}
                        <div
                            className="absolute inset-0 bg-gradient-to-b from-[#3a3a45] to-[#1a1a20] rounded-t-sm"
                            style={{
                                clipPath: "polygon(0% 0%, 100% 0%, 90% 100%, 50% 90%, 10% 100%)",
                                boxShadow: "inset 1px 1px 2px rgba(255,255,255,0.1), inset -1px -1px 2px rgba(0,0,0,0.8)"
                            }}
                        />

                        {/* Inner Groove / darker recess */}
                        <div
                            className="absolute inset-0 bg-[#0a0a0e]"
                            style={{
                                clipPath: "polygon(15% 10%, 85% 10%, 80% 90%, 50% 80%, 20% 90%)",
                                opacity: 0.8
                            }}
                        />

                        {/* Crystal Housing (The light source) */}
                        <div
                            className="absolute w-6 h-8 left-1/2 -translate-x-1/2 top-4 bg-[#111] rounded-sm flex items-center justify-center overflow-hidden"
                            style={{
                                boxShadow: "inset 0 0 5px #000"
                            }}
                        >
                            {/* Lit Crystal - glowing orange/red in show, cyan here */}
                            <motion.div
                                className="w-full h-full bg-cyan-600 rounded-sm"
                                style={{
                                    boxShadow: "0 0 10px cyan",
                                    opacity: 0.3
                                }}
                                animate={{
                                    opacity: [0.3, 0.7, 0.3],
                                    boxShadow: ["0 0 5px cyan", "0 0 15px cyan", "0 0 5px cyan"]
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    delay: chevron.id * 0.5, // Wave pattern around ring
                                    repeatType: "reverse"
                                }}
                            />

                            {/* Crystal texture overlay */}
                            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMSIvPgo8L3N2Zz4=')] opacity-20" />
                        </div>

                        {/* Mechanical Details */}
                        <div className="absolute bottom-2 left-0 right-0 h-[2px] bg-black/40" />
                        <div className="absolute top-2 left-1 right-1 h-[1px] bg-white/10" />
                    </div>
                </div>
            ))}
        </div>
    );
}
